import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  increment,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import {
  demoDirectoryProfiles,
  initialBuyerOffers,
  initialCrops,
  initialOrders,
  initialTransportJobs,
} from '../data/demoData';
import { translations, TranslationDictionary } from '../i18n/translations';
import {
  AcceptedConnection,
  AppNotification,
  BuyerFarmerChatMessage,
  BuyerFarmerChatRequest,
  BuyerOffer,
  ConnectionRequest,
  CropCategory,
  CropGrade,
  CropListing,
  DealDiscussionTopic,
  DealTermsProposal,
  DemoOrder,
  DemoUser,
  DirectoryUserProfile,
  DraftCropPrefill,
  Language,
  OrderStage,
  PageRoute,
  TransportJob,
  UserRole,
} from '../types';

export interface RequestChatResult {
  outcome: 'created' | 'duplicate' | 'own_listing' | 'auth_required';
  requestId?: string;
}

export interface SendConnectionResult {
  outcome: 'created' | 'duplicate' | 'self' | 'auth_required' | 'rejected_exists' | 'error';
  requestId?: string;
}

export interface ConnectionRelationshipState {
  status: 'self' | 'none' | 'sent' | 'incoming' | 'connected' | 'rejected';
  request?: ConnectionRequest;
  connection?: AcceptedConnection;
}

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
  route: PageRoute;
  navigate: (route: PageRoute) => void;
  user: DemoUser | null;
  signInDemo: (role: UserRole, customUser?: Partial<DemoUser>) => void;
  signOut: () => void;
  firebaseUser: FirebaseUser | null;
  authReady: boolean;
  firebaseAuthError: string;
  clearFirebaseAuthError: () => void;
  signInWithGoogle: () => Promise<boolean>;
  signOutGoogle: () => Promise<void>;
  crops: CropListing[];
  addCropListing: (listing: Omit<CropListing, 'id' | 'status'>) => Promise<void>;
  preselectedCropId: string | null;
  setPreselectedCropId: (id: string | null) => void;
  openMarketplaceForCrop: (cropId: string) => void;
  offers: BuyerOffer[];
  submitBuyerOffer: (offer: Omit<BuyerOffer, 'id' | 'status' | 'requestedDate'>) => void;
  updateOfferStatus: (offerId: string, status: 'accepted' | 'declined') => string | null;
  transportJobs: TransportJob[];
  updateTransportJobStatus: (
    jobId: string,
    status: TransportJob['status']
  ) => void;
  orders: DemoOrder[];
  selectedOrderId: string;
  setSelectedOrderId: (id: string) => void;
  openOrder: (orderId: string) => void;
  advanceOrderMilestone: (orderId: string) => void;
  draftCropPrefill: DraftCropPrefill | null;
  setDraftCropPrefill: (draft: DraftCropPrefill | null) => void;
  openFarmerFormWithPrefill: (draft: DraftCropPrefill) => void;
  // Buyer-Farmer Chat Request System
  chatRequests: BuyerFarmerChatRequest[];
  activeChatId: string | null;
  setActiveChatId: (id: string | null) => void;
  activeChatMessages: BuyerFarmerChatMessage[];
  isChatsModalOpen: boolean;
  setIsChatsModalOpen: (open: boolean) => void;
  demoChatActor: 'buyer' | 'farmer';
  setDemoChatActor: (actor: 'buyer' | 'farmer') => void;
  totalUnreadChatCount: number;
  pendingFarmerRequestsCount: number;
  getRequestForListing: (listingId: string) => BuyerFarmerChatRequest | undefined;
  requestBuyerChat: (
    crop: CropListing,
    customBuyerName?: string
  ) => Promise<RequestChatResult>;
  respondToChatRequest: (
    requestId: string,
    decision: 'accepted' | 'rejected'
  ) => Promise<void>;
  openPrivateChat: (
    requestId: string,
    demoActor?: 'buyer' | 'farmer'
  ) => Promise<void>;
  sendChatMessage: (
    requestId: string,
    text: string,
    topic?: DealDiscussionTopic
  ) => Promise<void>;
  proposeDealTerms: (
    requestId: string,
    terms: Omit<
      DealTermsProposal,
      'buyerConfirmed' | 'farmerConfirmed' | 'proposedByUid' | 'orderCreatedId'
    >
  ) => Promise<void>;
  confirmDealTerms: (requestId: string) => Promise<void>;
  createConfirmedOrderFromChat: (requestId: string) => Promise<string | null>;
  // LinkedIn-Style Connection Request System & Notifications
  currentActorUid: string;
  directoryProfiles: DirectoryUserProfile[];
  connectionRequests: ConnectionRequest[];
  connections: AcceptedConnection[];
  notifications: AppNotification[];
  unreadNotificationsCount: number;
  pendingIncomingConnectionsCount: number;
  getConnectionState: (targetUid: string) => ConnectionRelationshipState;
  sendConnectionRequest: (target: DirectoryUserProfile) => Promise<SendConnectionResult>;
  respondToConnectionRequest: (
    requestId: string,
    decision: 'accepted' | 'rejected'
  ) => Promise<boolean>;
  removeConnection: (connectionId: string) => Promise<boolean>;
  openConnectionChat: (connection: AcceptedConnection) => Promise<void>;
  markNotificationRead: (notificationId: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  simulateDemoIncomingRequest: () => boolean;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const ROUTE_HASH_MAP: Record<PageRoute, string> = {
  landing: '#/',
  login: '#/login',
  register: '#/register',
  farmer: '#/farmer',
  buyer: '#/buyer',
  transport: '#/transport',
  marketplace: '#/marketplace',
  'price-agent': '#/price-agent',
  voice: '#/voice',
  orders: '#/orders',
  connections: '#/connections',
  'connection-requests': '#/connection-requests',
};

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  const routes: PageRoute[] = [
    'landing',
    'login',
    'register',
    'farmer',
    'buyer',
    'transport',
    'marketplace',
    'price-agent',
    'voice',
    'orders',
    'connections',
    'connection-requests',
  ];
  if (routes.includes(hash as PageRoute)) {
    return hash as PageRoute;
  }
  return 'landing';
}

export function getSortedPairId(uidA: string, uidB: string): string {
  return uidA < uidB ? `${uidA}__${uidB}` : `${uidB}__${uidA}`;
}

const DEFAULT_USERS: Record<UserRole, DemoUser> = {
  farmer: {
    name: 'Harpreet Singh',
    phone: '98765 43210',
    role: 'farmer',
    location: 'Taraori, Karnal (Haryana)',
  },
  buyer: {
    name: 'Vikram Bansal',
    phone: '98112 77420',
    role: 'buyer',
    location: 'Narela Mandi Hub, Delhi',
  },
  transport: {
    name: 'Baljeet Logistics',
    phone: '94162 50819',
    role: 'transport',
    location: 'Karnal – Delhi Corridor',
    vehicleNumber: 'Eicher 14ft · 50 Quintal',
  },
};

function formatTimeLabel(ts: unknown): string {
  if (ts instanceof Timestamp) {
    return ts.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  if (ts && typeof ts === 'object' && 'toDate' in ts && typeof (ts as { toDate: () => Date }).toDate === 'function') {
    return (ts as { toDate: () => Date })
      .toDate()
      .toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  return 'Just now';
}

function getTimestampMs(ts: unknown): number {
  if (ts instanceof Timestamp) return ts.toMillis();
  if (ts && typeof ts === 'object' && 'toMillis' in ts && typeof (ts as { toMillis: () => number }).toMillis === 'function') {
    return (ts as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

function inferIllustrationKey(cropName: string, category: CropCategory): CropListing['illustrationKey'] {
  const lower = cropName.toLowerCase();
  if (lower.includes('rice') || lower.includes('paddy') || lower.includes('basmati')) return 'rice';
  if (lower.includes('mustard') || lower.includes('sarson')) return 'mustard';
  if (lower.includes('soybean') || lower.includes('soya')) return 'soybean';
  if (lower.includes('chickpea') || lower.includes('chana')) return 'chickpea';
  if (category === 'vegetables') return 'onion';
  if (category === 'pulses') return 'chickpea';
  if (category === 'oilseeds') return 'mustard';
  return 'wheat';
}

function buildOrderFromFields(params: {
  id: string;
  cropName: string;
  variety: string;
  quantityQuintals: number;
  agreedRatePerQuintal: number;
  farmerName: string;
  originLocation: string;
  buyerName: string;
  transportMode: string;
  deliveryDate: string;
  paymentTerms: string;
  currentStage: OrderStage;
}): DemoOrder {
  const stages: OrderStage[] = [
    'placed',
    'farmer_confirmed',
    'pickup_scheduled',
    'in_transit',
    'delivered',
  ];
  const currentIdx = Math.max(0, stages.indexOf(params.currentStage));

  return {
    id: params.id,
    cropTitle: {
      en: params.cropName,
      hi: params.cropName,
      hinglish: params.cropName,
    },
    variety: params.variety,
    quantityQuintals: params.quantityQuintals,
    agreedRatePerQuintal: params.agreedRatePerQuintal,
    farmerName: params.farmerName,
    originLocation: params.originLocation,
    buyerName: params.buyerName,
    destinationLocation: `Delivery: ${params.deliveryDate}`,
    transportPartner: params.transportMode,
    vehicleLabel: params.paymentTerms,
    currentStage: params.currentStage,
    settlementNote: {
      en: `Confirmed via Buyer-Farmer Chat · Payment terms: ${params.paymentTerms}`,
      hi: `खरीदार-किसान चैट से पक्का सौदा · भुगतान शर्त: ${params.paymentTerms}`,
      hinglish: `Buyer-Farmer chat se confirmed deal · Payment terms: ${params.paymentTerms}`,
    },
    milestones: [
      {
        stage: 'placed',
        label: { en: 'Deal Terms Shared', hi: 'सौदा शर्तें भेजी गईं', hinglish: 'Deal Terms Shared' },
        note: {
          en: `${params.buyerName} & ${params.farmerName} discussed ${params.quantityQuintals} quintals.`,
          hi: `${params.buyerName} और ${params.farmerName} ने ${params.quantityQuintals} क्विंटल पर सहमति बनाई।`,
          hinglish: `${params.buyerName} aur ${params.farmerName} ne ${params.quantityQuintals} quintal par baat ki.`,
        },
        completed: currentIdx >= 0,
        updatedLabel: currentIdx > 0 ? 'Step 1 Complete' : 'Current Stage',
      },
      {
        stage: 'farmer_confirmed',
        label: {
          en: 'Buyer & Farmer Confirmed',
          hi: 'खरीदार व किसान दोनों की पुष्टि',
          hinglish: 'Buyer & Farmer Confirmed',
        },
        note: {
          en: `Agreed at ₹${params.agreedRatePerQuintal.toLocaleString('en-IN')}/qtl · ${params.transportMode}`,
          hi: `₹${params.agreedRatePerQuintal.toLocaleString('en-IN')}/क्विंटल पर तय · ${params.transportMode}`,
          hinglish: `₹${params.agreedRatePerQuintal.toLocaleString('en-IN')}/qtl par tay · ${params.transportMode}`,
        },
        completed: currentIdx >= 1,
        updatedLabel: currentIdx === 1 ? 'Current Stage' : currentIdx > 1 ? 'Step 2 Complete' : 'Pending',
      },
      {
        stage: 'pickup_scheduled',
        label: { en: 'Transport Pickup Scheduled', hi: 'पिकअप गाड़ी तय', hinglish: 'Pickup Gaadi Scheduled' },
        note: {
          en: `Target delivery date: ${params.deliveryDate}`,
          hi: `डिलीवरी लक्ष्य तारीख: ${params.deliveryDate}`,
          hinglish: `Target delivery date: ${params.deliveryDate}`,
        },
        completed: currentIdx >= 2,
        updatedLabel: currentIdx === 2 ? 'Current Stage' : currentIdx > 2 ? 'Step 3 Complete' : 'Pending',
      },
      {
        stage: 'in_transit',
        label: { en: 'In Transit to Buyer', hi: 'खरीदार के लिए रवाना', hinglish: 'Buyer ke liye Raste Mein' },
        note: {
          en: 'Dispatch confirmed after farm loading.',
          hi: 'लोडिंग के बाद रवानगी दर्ज।',
          hinglish: 'Loading ke baad dispatch confirm.',
        },
        completed: currentIdx >= 3,
        updatedLabel: currentIdx === 3 ? 'Current Stage' : currentIdx > 3 ? 'Step 4 Complete' : 'Pending',
      },
      {
        stage: 'delivered',
        label: { en: 'Delivered & Weighed', hi: 'डिलीवरी और तौल पूर्ण', hinglish: 'Delivery aur Weighment Poora' },
        note: {
          en: 'Buyer confirms receipt and final weighbridge slip.',
          hi: 'खरीदार प्राप्ति और तौल पर्ची की पुष्टि करेगा।',
          hinglish: 'Buyer receipt aur weighbridge slip confirm karega.',
        },
        completed: currentIdx >= 4,
        updatedLabel: currentIdx >= 4 ? 'Completed' : 'Pending',
      },
    ],
  };
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguage] = useState<Language>('en');
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromHash());
  const [user, setUser] = useState<DemoUser | null>(null);

  // Firebase Auth State
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [firebaseAuthError, setFirebaseAuthError] = useState('');

  // Local Demo + Firestore Listings
  const [localCrops, setLocalCrops] = useState<CropListing[]>([]);
  const [firestoreCrops, setFirestoreCrops] = useState<CropListing[]>([]);
  const [localImageMap, setLocalImageMap] = useState<Record<string, string>>({});

  const [preselectedCropId, setPreselectedCropId] = useState<string | null>(null);
  const [offers, setOffers] = useState<BuyerOffer[]>(initialBuyerOffers);
  const [transportJobs, setTransportJobs] =
    useState<TransportJob[]>(initialTransportJobs);

  // Orders (Firestore + Demo)
  const [localOrders, setLocalOrders] = useState<DemoOrder[]>(initialOrders);
  const [firestoreOrdersAsBuyer, setFirestoreOrdersAsBuyer] = useState<DemoOrder[]>([]);
  const [firestoreOrdersAsFarmer, setFirestoreOrdersAsFarmer] = useState<DemoOrder[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState<string>(initialOrders[0].id);
  const [draftCropPrefill, setDraftCropPrefill] = useState<DraftCropPrefill | null>(null);

  // Buyer-Farmer Chat Request System State
  const [localChatRequests, setLocalChatRequests] = useState<BuyerFarmerChatRequest[]>([]);
  const [localChatMessages, setLocalChatMessages] = useState<
    Record<string, BuyerFarmerChatMessage[]>
  >({});
  const [fsBuyerRequests, setFsBuyerRequests] = useState<BuyerFarmerChatRequest[]>([]);
  const [fsFarmerRequests, setFsFarmerRequests] = useState<BuyerFarmerChatRequest[]>([]);
  const [fsActiveMessages, setFsActiveMessages] = useState<BuyerFarmerChatMessage[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [isChatsModalOpen, setIsChatsModalOpen] = useState(false);
  const [demoChatActor, setDemoChatActor] = useState<'buyer' | 'farmer'>('buyer');

  // LinkedIn-style Connection Request System State
  const [fsDirectoryUsers, setFsDirectoryUsers] = useState<DirectoryUserProfile[]>([]);
  const [fsSentConnRequests, setFsSentConnRequests] = useState<ConnectionRequest[]>([]);
  const [fsReceivedConnRequests, setFsReceivedConnRequests] = useState<ConnectionRequest[]>([]);
  const [fsConnectionsAs1, setFsConnectionsAs1] = useState<AcceptedConnection[]>([]);
  const [fsConnectionsAs2, setFsConnectionsAs2] = useState<AcceptedConnection[]>([]);
  const [fsNotifications, setFsNotifications] = useState<AppNotification[]>([]);

  const [localConnRequests, setLocalConnRequests] = useState<ConnectionRequest[]>([]);
  const [localConnections, setLocalConnections] = useState<AcceptedConnection[]>([]);
  const [localNotifications, setLocalNotifications] = useState<AppNotification[]>([]);

  const currentActorProfile: DirectoryUserProfile = useMemo(() => {
    if (firebaseUser) {
      return {
        uid: firebaseUser.uid,
        displayName: (user?.name || firebaseUser.displayName || 'FasalDeal User').slice(0, 80),
        role: user?.role || 'buyer',
        location: (user?.location || 'India').slice(0, 100),
        ...(user?.vehicleNumber ? { vehicleLabel: user.vehicleNumber.slice(0, 80) } : {}),
        isFirestore: true,
      };
    }

    const demoMatch = user
      ? demoDirectoryProfiles.find(
          (p) =>
            p.role === user.role &&
            p.displayName.toLowerCase() === user.name.toLowerCase()
        )
      : undefined;

    if (demoMatch) {
      return demoMatch;
    }

    return {
      uid: 'demo-session-user',
      displayName: user?.name || 'FasalDeal Visitor',
      role: user?.role || 'buyer',
      location: user?.location || 'India',
      ...(user?.vehicleNumber ? { vehicleLabel: user.vehicleNumber } : {}),
      isFirestore: false,
    };
  }, [firebaseUser, user]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Sync Firebase Auth & Private/Public Profile
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      setAuthReady(true);

      if (!fbUser) {
        setFsBuyerRequests([]);
        setFsFarmerRequests([]);
        setFirestoreOrdersAsBuyer([]);
        setFirestoreOrdersAsFarmer([]);
        setFsActiveMessages([]);
        setFsDirectoryUsers([]);
        setFsSentConnRequests([]);
        setFsReceivedConnRequests([]);
        setFsConnectionsAs1([]);
        setFsConnectionsAs2([]);
        setFsNotifications([]);
        return;
      }

      if (fbUser.emailVerified) {
        try {
          const userRef = doc(db, 'users', fbUser.uid);
          const snap = await getDoc(userRef);
          const displayName = (fbUser.displayName || user?.name || 'FasalDeal User').slice(0, 80);
          const role: UserRole = user?.role || 'buyer';
          const location = (user?.location || 'India').slice(0, 100);
          const vehicleLabel = user?.vehicleNumber?.trim().slice(0, 80);

          if (!snap.exists()) {
            await setDoc(userRef, {
              uid: fbUser.uid,
              displayName,
              role,
              location,
              ...(vehicleLabel ? { vehicleLabel } : {}),
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          } else {
            await updateDoc(userRef, {
              displayName,
              role,
              location,
              ...(vehicleLabel ? { vehicleLabel } : {}),
              updatedAt: serverTimestamp(),
            });
          }

          if (fbUser.email || user?.phone) {
            const contactRef = doc(db, 'users', fbUser.uid, 'private', 'contact');
            await setDoc(contactRef, {
              ...(fbUser.email ? { email: fbUser.email.slice(0, 120) } : {}),
              ...(user?.phone ? { phone: user.phone.slice(0, 30) } : {}),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          console.warn('User profile sync skipped:', err);
        }
      }
    });

    return () => unsubscribe();
  }, [user?.name, user?.role, user?.location, user?.phone, user?.vehicleNumber]);

  // Listen to public Firestore cropListings
  useEffect(() => {
    const q = query(
      collection(db, 'cropListings'),
      where('status', 'in', ['available', 'reserved']),
      limit(40)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: Array<{ listing: CropListing; updatedMs: number }> = [];
        snapshot.forEach((docSnap) => {
          const d = docSnap.data();
          const category = (d.category as CropCategory) || 'grains';
          const cropNameStr = String(d.cropName || 'Crop');
          const unitDisplay = d.unitDisplay ? ` · ${String(d.unitDisplay)}` : '';
          items.push({
            updatedMs: getTimestampMs(d.updatedAt),
            listing: {
              id: docSnap.id,
              name: {
                en: cropNameStr,
                hi: cropNameStr,
                hinglish: cropNameStr,
              },
              variety: String(d.variety || 'Standard Lot'),
              category,
              grade: (d.grade as CropGrade) || 'Grade A',
              quantityQuintals: Number(d.quantityQuintals || 1),
              askingPricePerQuintal: Number(d.askingPricePerQuintal || 0),
              farmerName: String(d.farmerName || 'Farmer'),
              village: String(d.village || 'Village'),
              district: String(d.district || 'District'),
              state: String(d.state || 'India'),
              harvestPeriod: {
                en: `Live Listing${unitDisplay}`,
                hi: `लाइव सूची${unitDisplay}`,
                hinglish: `Live Listing${unitDisplay}`,
              },
              illustrationKey: inferIllustrationKey(cropNameStr, category),
              status: d.status === 'reserved' ? 'reserved' : 'available',
              farmerUid: String(d.farmerUid || ''),
              isFirestore: true,
            },
          });
        });

        items.sort((a, b) => b.updatedMs - a.updatedMs);
        setFirestoreCrops(items.map((x) => x.listing));
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'cropListings');
      }
    );

    return () => unsubscribe();
  }, []);

  // Listen to Buyer & Farmer chatRequests for the signed-in Google user
  useEffect(() => {
    if (!authReady || !firebaseUser) return;

    const mapDocToRequest = (docSnap: { id: string; data: () => Record<string, unknown> }): BuyerFarmerChatRequest => {
      const d = docSnap.data();
      const rawTerms = d.dealTerms as Record<string, unknown> | undefined;
      return {
        id: docSnap.id,
        chatType: d.chatType === 'connection' ? 'connection' : 'listing',
        connectionId: d.connectionId ? String(d.connectionId) : undefined,
        listingId: String(d.listingId || ''),
        cropName: String(d.cropName || 'Crop'),
        variety: d.variety ? String(d.variety) : undefined,
        grade: (d.grade as CropGrade) || 'Grade A',
        quantityQuintals: Number(d.quantityQuintals || 1),
        askingPricePerQuintal: Number(d.askingPricePerQuintal || 0),
        locationLabel: String(d.locationLabel || 'India'),
        buyerUid: String(d.buyerUid || ''),
        buyerName: String(d.buyerName || 'Buyer'),
        farmerUid: String(d.farmerUid || ''),
        farmerName: String(d.farmerName || 'Farmer'),
        status: (d.status as BuyerFarmerChatRequest['status']) || 'pending',
        buyerUnreadCount: Number(d.buyerUnreadCount || 0),
        farmerUnreadCount: Number(d.farmerUnreadCount || 0),
        lastMessagePreview: d.lastMessagePreview ? String(d.lastMessagePreview) : undefined,
        dealTerms: rawTerms
          ? {
              pricePerQuintal: Number(rawTerms.pricePerQuintal || 0),
              quantityQuintals: Number(rawTerms.quantityQuintals || 1),
              qualityGrade: (rawTerms.qualityGrade as CropGrade) || 'Grade A',
              transportMode: String(rawTerms.transportMode || ''),
              deliveryDate: String(rawTerms.deliveryDate || ''),
              paymentTerms: String(rawTerms.paymentTerms || ''),
              buyerConfirmed: Boolean(rawTerms.buyerConfirmed),
              farmerConfirmed: Boolean(rawTerms.farmerConfirmed),
              proposedByUid: String(rawTerms.proposedByUid || ''),
              orderCreatedId: rawTerms.orderCreatedId ? String(rawTerms.orderCreatedId) : undefined,
            }
          : undefined,
        createdAtLabel: formatTimeLabel(d.createdAt),
        updatedAtLabel: formatTimeLabel(d.updatedAt),
        updatedAtMs: getTimestampMs(d.updatedAt),
        isFirestore: true,
      };
    };

    const buyerQ = query(
      collection(db, 'chatRequests'),
      where('buyerUid', '==', firebaseUser.uid),
      limit(30)
    );
    const farmerQ = query(
      collection(db, 'chatRequests'),
      where('farmerUid', '==', firebaseUser.uid),
      limit(30)
    );

    const unsubBuyer = onSnapshot(
      buyerQ,
      (snap) => {
        setFsBuyerRequests(snap.docs.map(mapDocToRequest));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'chatRequests')
    );

    const unsubFarmer = onSnapshot(
      farmerQ,
      (snap) => {
        setFsFarmerRequests(snap.docs.map(mapDocToRequest));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'chatRequests')
    );

    return () => {
      unsubBuyer();
      unsubFarmer();
    };
  }, [authReady, firebaseUser]);

  // Listen to Firestore Public Directory, Connection Requests, Accepted Connections, and Notifications
  useEffect(() => {
    if (!authReady || !firebaseUser) return;

    const usersQ = query(
      collection(db, 'users'),
      where('role', 'in', ['farmer', 'buyer', 'transport']),
      limit(40)
    );
    const unsubUsers = onSnapshot(
      usersQ,
      (snap) => {
        const profiles: DirectoryUserProfile[] = snap.docs.map((docSnap) => {
          const d = docSnap.data();
          const role = (d.role as UserRole) || 'buyer';
          return {
            uid: docSnap.id,
            displayName: String(d.displayName || 'FasalDeal User'),
            role,
            location: String(d.location || 'India'),
            ...(d.vehicleLabel ? { vehicleLabel: String(d.vehicleLabel) } : {}),
            isFirestore: true,
          };
        });
        setFsDirectoryUsers(profiles);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'users')
    );

    const mapConnReq = (docSnap: { id: string; data: () => Record<string, unknown> }): ConnectionRequest => {
      const d = docSnap.data();
      return {
        id: docSnap.id,
        senderUid: String(d.senderUid || ''),
        senderName: String(d.senderName || 'User'),
        senderRole: (d.senderRole as UserRole) || 'buyer',
        senderLocation: String(d.senderLocation || 'India'),
        receiverUid: String(d.receiverUid || ''),
        receiverName: String(d.receiverName || 'User'),
        receiverRole: (d.receiverRole as UserRole) || 'farmer',
        receiverLocation: String(d.receiverLocation || 'India'),
        status: (d.status as ConnectionRequest['status']) || 'pending',
        createdAtLabel: formatTimeLabel(d.createdAt),
        updatedAtLabel: formatTimeLabel(d.updatedAt),
        updatedAtMs: getTimestampMs(d.updatedAt),
        isFirestore: true,
      };
    };

    const unsubSentReq = onSnapshot(
      query(collection(db, 'connectionRequests'), where('senderUid', '==', firebaseUser.uid), limit(30)),
      (snap) => setFsSentConnRequests(snap.docs.map(mapConnReq)),
      (err) => handleFirestoreError(err, OperationType.LIST, 'connectionRequests')
    );

    const unsubRecvReq = onSnapshot(
      query(collection(db, 'connectionRequests'), where('receiverUid', '==', firebaseUser.uid), limit(30)),
      (snap) => setFsReceivedConnRequests(snap.docs.map(mapConnReq)),
      (err) => handleFirestoreError(err, OperationType.LIST, 'connectionRequests')
    );

    const mapConn = (docSnap: { id: string; data: () => Record<string, unknown> }): AcceptedConnection => {
      const d = docSnap.data();
      return {
        id: docSnap.id,
        user1Uid: String(d.user1Uid || ''),
        user1Name: String(d.user1Name || 'User'),
        user1Role: (d.user1Role as UserRole) || 'buyer',
        user1Location: String(d.user1Location || 'India'),
        user2Uid: String(d.user2Uid || ''),
        user2Name: String(d.user2Name || 'User'),
        user2Role: (d.user2Role as UserRole) || 'farmer',
        user2Location: String(d.user2Location || 'India'),
        chatId: String(d.chatId || `conn_${docSnap.id}`),
        connectedSinceLabel: formatTimeLabel(d.createdAt),
        isFirestore: true,
      };
    };

    const unsubConn1 = onSnapshot(
      query(collection(db, 'connections'), where('user1Uid', '==', firebaseUser.uid), limit(30)),
      (snap) => setFsConnectionsAs1(snap.docs.map(mapConn)),
      (err) => handleFirestoreError(err, OperationType.LIST, 'connections')
    );

    const unsubConn2 = onSnapshot(
      query(collection(db, 'connections'), where('user2Uid', '==', firebaseUser.uid), limit(30)),
      (snap) => setFsConnectionsAs2(snap.docs.map(mapConn)),
      (err) => handleFirestoreError(err, OperationType.LIST, 'connections')
    );

    const unsubNotifs = onSnapshot(
      query(collection(db, 'notifications'), where('recipientUid', '==', firebaseUser.uid), limit(30)),
      (snap) => {
        const items: AppNotification[] = snap.docs.map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            recipientUid: String(d.recipientUid || ''),
            senderUid: String(d.senderUid || ''),
            senderName: String(d.senderName || 'User'),
            senderRole: (d.senderRole as UserRole) || 'buyer',
            type: d.type === 'connection_accepted' ? 'connection_accepted' : 'connection_request',
            relatedRequestId: String(d.relatedRequestId || ''),
            message: String(d.message || ''),
            read: Boolean(d.read),
            createdAtLabel: formatTimeLabel(d.createdAt),
            createdAtMs: getTimestampMs(d.createdAt),
            isFirestore: true,
          };
        });
        items.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setFsNotifications(items);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'notifications')
    );

    return () => {
      unsubUsers();
      unsubSentReq();
      unsubRecvReq();
      unsubConn1();
      unsubConn2();
      unsubNotifs();
    };
  }, [authReady, firebaseUser]);

  // Listen to Orders created via chatRequests in Firestore
  useEffect(() => {
    if (!authReady || !firebaseUser) return;

    const mapOrder = (docSnap: { id: string; data: () => Record<string, unknown> }): DemoOrder => {
      const d = docSnap.data();
      return buildOrderFromFields({
        id: docSnap.id,
        cropName: String(d.cropName || 'Crop'),
        variety: String(d.qualityGrade || 'Grade A'),
        quantityQuintals: Number(d.quantityQuintals || 1),
        agreedRatePerQuintal: Number(d.agreedRatePerQuintal || 0),
        farmerName: String(d.farmerName || 'Farmer'),
        originLocation: String(d.originLocation || 'Farm Location'),
        buyerName: String(d.buyerName || 'Buyer'),
        transportMode: String(d.transportMode || 'Pickup'),
        deliveryDate: String(d.deliveryDate || 'Scheduled'),
        paymentTerms: String(d.paymentTerms || 'Agreed'),
        currentStage: (d.currentStage as OrderStage) || 'farmer_confirmed',
      });
    };

    const unsubBuyer = onSnapshot(
      query(collection(db, 'orders'), where('buyerUid', '==', firebaseUser.uid), limit(25)),
      (snap) => setFirestoreOrdersAsBuyer(snap.docs.map(mapOrder)),
      (err) => handleFirestoreError(err, OperationType.LIST, 'orders')
    );

    const unsubFarmer = onSnapshot(
      query(collection(db, 'orders'), where('farmerUid', '==', firebaseUser.uid), limit(25)),
      (snap) => setFirestoreOrdersAsFarmer(snap.docs.map(mapOrder)),
      (err) => handleFirestoreError(err, OperationType.LIST, 'orders')
    );

    return () => {
      unsubBuyer();
      unsubFarmer();
    };
  }, [authReady, firebaseUser]);

  // Merge crops (Firestore + Local + Demo)
  const crops = useMemo(() => {
    const withLocalPhotos = firestoreCrops.map((c) =>
      localImageMap[c.id] ? { ...c, imageUrl: localImageMap[c.id] } : c
    );
    return [...withLocalPhotos, ...localCrops, ...initialCrops];
  }, [firestoreCrops, localImageMap, localCrops]);

  // Merge Accepted Connections (Firestore + Local)
  const connections = useMemo(() => {
    const byId = new Map<string, AcceptedConnection>();
    [...fsConnectionsAs1, ...fsConnectionsAs2, ...localConnections].forEach((c) => {
      byId.set(c.id, c);
    });
    return Array.from(byId.values());
  }, [fsConnectionsAs1, fsConnectionsAs2, localConnections]);

  // Merge Connection Requests (Firestore + Local)
  const connectionRequests = useMemo(() => {
    const byId = new Map<string, ConnectionRequest>();
    [...fsSentConnRequests, ...fsReceivedConnRequests, ...localConnRequests].forEach((req) => {
      byId.set(req.id, req);
    });
    return Array.from(byId.values()).sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  }, [fsSentConnRequests, fsReceivedConnRequests, localConnRequests]);

  // Merge Notifications (Firestore + Local)
  const notifications = useMemo(() => {
    const byId = new Map<string, AppNotification>();
    [...fsNotifications, ...localNotifications].forEach((n) => {
      byId.set(n.id, n);
    });
    return Array.from(byId.values()).sort((a, b) => b.createdAtMs - a.createdAtMs);
  }, [fsNotifications, localNotifications]);

  // Directory Profiles (Live Firestore Users + Demo Network Profiles)
  const directoryProfiles = useMemo(() => {
    const byUid = new Map<string, DirectoryUserProfile>();
    fsDirectoryUsers.forEach((p) => byUid.set(p.uid, p));
    demoDirectoryProfiles.forEach((p) => {
      if (!byUid.has(p.uid)) byUid.set(p.uid, p);
    });
    return Array.from(byUid.values());
  }, [fsDirectoryUsers]);

  // Merge chat requests (Firestore + Local Demo), hiding connection chats whose connection was removed
  const chatRequests = useMemo(() => {
    const activeConnIds = new Set(connections.map((c) => c.id));
    const connRoleLookup = new Map<string, AcceptedConnection>();
    connections.forEach((c) => connRoleLookup.set(c.id, c));

    const byId = new Map<string, BuyerFarmerChatRequest>();
    [...fsBuyerRequests, ...fsFarmerRequests, ...localChatRequests].forEach((req) => {
      if (req.chatType === 'connection' && req.connectionId) {
        if (!activeConnIds.has(req.connectionId)) {
          return; // Connection removed -> hide & revoke access
        }
        const matchedConn = connRoleLookup.get(req.connectionId);
        byId.set(req.id, {
          ...req,
          buyerRole: matchedConn?.user1Role || req.buyerRole,
          farmerRole: matchedConn?.user2Role || req.farmerRole,
        });
      } else {
        byId.set(req.id, req);
      }
    });
    return Array.from(byId.values()).sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  }, [fsBuyerRequests, fsFarmerRequests, localChatRequests, connections]);

  // Listen to messages of activeChatId when it is an accepted Firestore chat
  const activeRequest = useMemo(
    () => chatRequests.find((r) => r.id === activeChatId) || null,
    [chatRequests, activeChatId]
  );

  useEffect(() => {
    if (
      !activeChatId ||
      !activeRequest ||
      !activeRequest.isFirestore ||
      activeRequest.status !== 'accepted' ||
      !firebaseUser
    ) {
      setFsActiveMessages([]);
      return;
    }

    const msgQ = query(
      collection(db, 'chatRequests', activeChatId, 'messages'),
      orderBy('createdAt', 'asc'),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      msgQ,
      (snap) => {
        const msgs: BuyerFarmerChatMessage[] = snap.docs.map((docSnap) => {
          const d = docSnap.data();
          const roleVal: UserRole =
            d.senderRole === 'farmer' || d.senderRole === 'transport' ? d.senderRole : 'buyer';
          return {
            id: docSnap.id,
            requestId: activeChatId,
            senderUid: String(d.senderUid || ''),
            senderName: String(d.senderName || 'User'),
            senderRole: roleVal,
            text: String(d.text || ''),
            topic: d.topic as DealDiscussionTopic | undefined,
            timeLabel: formatTimeLabel(d.createdAt),
          };
        });
        setFsActiveMessages(msgs);
      },
      (err) =>
        handleFirestoreError(
          err,
          OperationType.LIST,
          `chatRequests/${activeChatId}/messages`
        )
    );

    return () => unsubscribe();
  }, [activeChatId, activeRequest?.id, activeRequest?.isFirestore, activeRequest?.status, firebaseUser]);

  const activeChatMessages = useMemo(() => {
    if (!activeChatId || !activeRequest) return [];
    return activeRequest.isFirestore
      ? fsActiveMessages
      : localChatMessages[activeChatId] || [];
  }, [activeChatId, activeRequest, fsActiveMessages, localChatMessages]);

  // Merge orders (Firestore + Local/Demo)
  const orders = useMemo(() => {
    const byId = new Map<string, DemoOrder>();
    [...firestoreOrdersAsBuyer, ...firestoreOrdersAsFarmer].forEach((o) => {
      byId.set(o.id, o);
    });
    const combinedFs = Array.from(byId.values());
    const fsIds = new Set(combinedFs.map((o) => o.id));
    return [...combinedFs, ...localOrders.filter((o) => !fsIds.has(o.id))];
  }, [firestoreOrdersAsBuyer, firestoreOrdersAsFarmer, localOrders]);

  const totalUnreadChatCount = useMemo(() => {
    return chatRequests.reduce((sum, req) => {
      if (req.isFirestore && firebaseUser) {
        if (req.farmerUid === firebaseUser.uid) return sum + req.farmerUnreadCount;
        if (req.buyerUid === firebaseUser.uid) return sum + req.buyerUnreadCount;
        return sum;
      }
      // Local demo unread sum for the active demo role
      if (route === 'farmer' || user?.role === 'farmer') {
        return sum + req.farmerUnreadCount;
      }
      return sum + req.buyerUnreadCount;
    }, 0);
  }, [chatRequests, firebaseUser, route, user?.role]);

  const pendingFarmerRequestsCount = useMemo(() => {
    return chatRequests.filter((req) => {
      if (req.status !== 'pending') return false;
      if (req.isFirestore && firebaseUser) {
        return req.farmerUid === firebaseUser.uid;
      }
      return !req.isFirestore;
    }).length;
  }, [chatRequests, firebaseUser]);

  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const pendingIncomingConnectionsCount = useMemo(
    () =>
      connectionRequests.filter(
        (req) => req.status === 'pending' && req.receiverUid === currentActorProfile.uid
      ).length,
    [connectionRequests, currentActorProfile.uid]
  );

  const navigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    const targetHash = ROUTE_HASH_MAP[nextRoute] || '#/';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openMarketplaceForCrop = (cropId: string) => {
    setPreselectedCropId(cropId);
    navigate('marketplace');
  };

  const openOrder = (orderId: string) => {
    const exists = orders.some((o) => o.id === orderId);
    if (exists) {
      setSelectedOrderId(orderId);
    }
    navigate('orders');
  };

  const openFarmerFormWithPrefill = (draft: DraftCropPrefill) => {
    setDraftCropPrefill(draft);
    navigate('farmer');
  };

  const signInDemo = (role: UserRole, customUser?: Partial<DemoUser>) => {
    const base = DEFAULT_USERS[role];
    setUser({
      ...base,
      ...customUser,
      role,
    });
    setDemoChatActor(role === 'farmer' ? 'farmer' : 'buyer');
    navigate(role);
  };

  const signOut = () => {
    setUser(null);
    navigate('landing');
  };

  const signInWithGoogle = async (): Promise<boolean> => {
    setFirebaseAuthError('');
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user && !user) {
        setUser({
          name: result.user.displayName || 'FasalDeal User',
          phone: '',
          role: route === 'farmer' ? 'farmer' : route === 'transport' ? 'transport' : 'buyer',
          location: 'India',
        });
      }
      return true;
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Google sign-in could not be completed.';
      setFirebaseAuthError(msg);
      return false;
    }
  };

  const signOutGoogle = async () => {
    setFirebaseAuthError('');
    try {
      await firebaseSignOut(auth);
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };

  const addCropListing = async (listing: Omit<CropListing, 'id' | 'status'>) => {
    const newId = `crop_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

    if (firebaseUser && firebaseUser.emailVerified) {
      if (listing.imageUrl) {
        setLocalImageMap((prev) => ({ ...prev, [newId]: listing.imageUrl as string }));
      }
      const payload = {
        farmerUid: firebaseUser.uid,
        farmerName: (listing.farmerName || firebaseUser.displayName || 'Farmer').trim().slice(0, 80),
        cropName: (listing.name.en || 'Crop').trim().slice(0, 80),
        variety: (listing.variety || 'Standard').trim().slice(0, 80),
        category: listing.category,
        grade: listing.grade,
        quantityQuintals: Math.max(1, Number(listing.quantityQuintals) || 1),
        unitDisplay: `${listing.quantityQuintals} Quintal`.slice(0, 40),
        askingPricePerQuintal: Math.max(0, Number(listing.askingPricePerQuintal) || 0),
        village: (listing.village || 'Local Village').trim().slice(0, 80),
        district: (listing.district || 'Local District').trim().slice(0, 80),
        state: (listing.state || 'India').trim().slice(0, 60),
        status: 'available',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      try {
        await setDoc(doc(db, 'cropListings', newId), payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `cropListings/${newId}`);
      }
      return;
    }

    // Fallback to local session demo listing when Google Auth is not active
    const newListing: CropListing = {
      ...listing,
      id: newId,
      status: 'available',
      isFirestore: false,
    };
    setLocalCrops((prev) => [newListing, ...prev]);
  };

  const submitBuyerOffer = (
    offer: Omit<BuyerOffer, 'id' | 'status' | 'requestedDate'>
  ) => {
    const newOffer: BuyerOffer = {
      ...offer,
      id: `offer-${Date.now()}`,
      status: 'pending',
      requestedDate: 'Demo Entry · Just Now',
    };
    setOffers((prev) => [newOffer, ...prev]);
  };

  const updateOfferStatus = (
    offerId: string,
    status: 'accepted' | 'declined'
  ): string | null => {
    const targetOffer = offers.find((o) => o.id === offerId);
    setOffers((prev) =>
      prev.map((o) => (o.id === offerId ? { ...o, status } : o))
    );

    if (status === 'accepted' && targetOffer) {
      const matchedCrop = crops.find((c) => c.id === targetOffer.cropId);
      const newOrderId = `FD-2026-${String(Math.floor(100 + Math.random() * 899))}`;
      const newOrder = buildOrderFromFields({
        id: newOrderId,
        cropName: targetOffer.cropTitle.en,
        variety: matchedCrop ? `${matchedCrop.variety} · ${matchedCrop.grade}` : 'Standard Lot',
        quantityQuintals: targetOffer.quantityQuintals,
        agreedRatePerQuintal: targetOffer.offerPerQuintal,
        farmerName: matchedCrop?.farmerName || user?.name || 'Harpreet Singh',
        originLocation: matchedCrop
          ? `${matchedCrop.district}, ${matchedCrop.state}`
          : 'Farm Pickup Location',
        buyerName: targetOffer.buyerCompany,
        transportMode: 'Pending Transport Assignment',
        deliveryDate: 'To be scheduled',
        paymentTerms: 'Demonstration reference only',
        currentStage: 'farmer_confirmed',
      });
      setLocalOrders((prev) => [newOrder, ...prev]);
      setSelectedOrderId(newOrderId);
      return newOrderId;
    }
    return null;
  };

  const updateTransportJobStatus = (
    jobId: string,
    status: TransportJob['status']
  ) => {
    setTransportJobs((prev) =>
      prev.map((job) => (job.id === jobId ? { ...job, status } : job))
    );
  };

  const advanceOrderMilestone = (orderId: string) => {
    const stageOrder: OrderStage[] = [
      'placed',
      'farmer_confirmed',
      'pickup_scheduled',
      'in_transit',
      'delivered',
    ];

    const isFsOrder = [...firestoreOrdersAsBuyer, ...firestoreOrdersAsFarmer].some(
      (o) => o.id === orderId
    );
    if (isFsOrder && firebaseUser?.emailVerified) {
      const target = [...firestoreOrdersAsBuyer, ...firestoreOrdersAsFarmer].find(
        (o) => o.id === orderId
      );
      if (!target) return;
      const currentIndex = stageOrder.indexOf(target.currentStage);
      if (currentIndex >= stageOrder.length - 1) return;
      const nextStage = stageOrder[currentIndex + 1];
      void updateDoc(doc(db, 'orders', orderId), {
        currentStage: nextStage,
        updatedAt: serverTimestamp(),
      }).catch((err) =>
        handleFirestoreError(err, OperationType.UPDATE, `orders/${orderId}`)
      );
      return;
    }

    setLocalOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const currentIndex = stageOrder.indexOf(order.currentStage);
        if (currentIndex >= stageOrder.length - 1) return order;
        const nextStage = stageOrder[currentIndex + 1];
        const nextMilestones = order.milestones.map((m, idx) => {
          if (idx <= currentIndex + 1) {
            return {
              ...m,
              completed: true,
              updatedLabel:
                idx === currentIndex + 1 ? 'Current Stage' : `Step ${idx + 1} Complete`,
            };
          }
          return m;
        });
        return {
          ...order,
          currentStage: nextStage,
          milestones: nextMilestones,
        };
      })
    );
  };

  const getRequestForListing = (
    listingId: string
  ): BuyerFarmerChatRequest | undefined => {
    if (firebaseUser) {
      const deterministicId = `${listingId}__${firebaseUser.uid}`;
      const fsMatch = chatRequests.find((r) => r.id === deterministicId);
      if (fsMatch) return fsMatch;
    }
    return chatRequests.find(
      (r) => !r.isFirestore && r.listingId === listingId
    );
  };

  const requestBuyerChat = async (
    crop: CropListing,
    customBuyerName?: string
  ): Promise<RequestChatResult> => {
    const existing = getRequestForListing(crop.id);
    if (existing) {
      return { outcome: 'duplicate', requestId: existing.id };
    }

    // Real Firestore listing requires authenticated Google user (buyerUid != farmerUid)
    if (crop.isFirestore) {
      if (!firebaseUser || !firebaseUser.emailVerified) {
        return { outcome: 'auth_required' };
      }
      if (crop.farmerUid === firebaseUser.uid) {
        return { outcome: 'own_listing' };
      }

      const requestId = `${crop.id}__${firebaseUser.uid}`;
      const buyerName = (
        customBuyerName?.trim() ||
        firebaseUser.displayName ||
        user?.name ||
        'Buyer'
      ).slice(0, 80);

      try {
        await setDoc(doc(db, 'chatRequests', requestId), {
          listingId: crop.id,
          cropName: crop.name.en.slice(0, 80),
          variety: (crop.variety || 'Standard').slice(0, 80),
          grade: crop.grade,
          quantityQuintals: crop.quantityQuintals,
          askingPricePerQuintal: crop.askingPricePerQuintal,
          locationLabel: `${crop.district}, ${crop.state}`.slice(0, 120),
          buyerUid: firebaseUser.uid,
          buyerName,
          farmerUid: crop.farmerUid || '',
          farmerName: crop.farmerName.slice(0, 80),
          status: 'pending',
          buyerUnreadCount: 0,
          farmerUnreadCount: 1,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `chatRequests/${requestId}`);
      }

      return { outcome: 'created', requestId };
    }

    // Local Session Demo Preview for static demoData.ts crops
    const localId = `demo_req_${crop.id}`;
    const buyerName = (
      customBuyerName?.trim() ||
      (user?.role === 'buyer' ? user.name : '') ||
      firebaseUser?.displayName ||
      'Vikram Bansal'
    ).slice(0, 80);

    const demoReq: BuyerFarmerChatRequest = {
      id: localId,
      listingId: crop.id,
      cropName: crop.name[language],
      variety: crop.variety,
      grade: crop.grade,
      quantityQuintals: crop.quantityQuintals,
      askingPricePerQuintal: crop.askingPricePerQuintal,
      locationLabel: `${crop.district}, ${crop.state}`,
      buyerUid: 'demo-buyer',
      buyerName,
      farmerUid: 'demo-farmer',
      farmerName: crop.farmerName,
      status: 'pending',
      buyerUnreadCount: 0,
      farmerUnreadCount: 1,
      createdAtLabel: 'Just now',
      updatedAtLabel: 'Just now',
      updatedAtMs: Date.now(),
      isFirestore: false,
    };
    setLocalChatRequests((prev) => [demoReq, ...prev]);
    return { outcome: 'created', requestId: localId };
  };

  const respondToChatRequest = async (
    requestId: string,
    decision: 'accepted' | 'rejected'
  ) => {
    const target = chatRequests.find((r) => r.id === requestId);
    if (!target || target.status !== 'pending') return;

    if (target.isFirestore) {
      if (!firebaseUser || firebaseUser.uid !== target.farmerUid) return;
      try {
        await updateDoc(doc(db, 'chatRequests', requestId), {
          status: decision,
          farmerUnreadCount: 0,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `chatRequests/${requestId}`);
      }
      if (decision === 'accepted') {
        setActiveChatId(requestId);
        setIsChatsModalOpen(true);
      }
      return;
    }

    setLocalChatRequests((prev) =>
      prev.map((req) =>
        req.id === requestId
          ? {
              ...req,
              status: decision,
              farmerUnreadCount: 0,
              updatedAtLabel: 'Just now',
              updatedAtMs: Date.now(),
            }
          : req
      )
    );
    if (decision === 'accepted') {
      setDemoChatActor('farmer');
      setActiveChatId(requestId);
      setIsChatsModalOpen(true);
    }
  };

  const openPrivateChat = async (
    requestId: string,
    actorOverride?: 'buyer' | 'farmer'
  ) => {
    const target = chatRequests.find((r) => r.id === requestId);
    if (!target) return;

    if (!target.isFirestore && actorOverride) {
      setDemoChatActor(actorOverride);
    }
    setActiveChatId(requestId);
    setIsChatsModalOpen(true);

    if (target.status !== 'accepted') return;

    if (target.isFirestore && firebaseUser) {
      const isBuyer = firebaseUser.uid === target.buyerUid;
      const isFarmer = firebaseUser.uid === target.farmerUid;
      if (isBuyer && target.buyerUnreadCount > 0) {
        try {
          await updateDoc(doc(db, 'chatRequests', requestId), {
            buyerUnreadCount: 0,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `chatRequests/${requestId}`);
        }
      } else if (isFarmer && target.farmerUnreadCount > 0) {
        try {
          await updateDoc(doc(db, 'chatRequests', requestId), {
            farmerUnreadCount: 0,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `chatRequests/${requestId}`);
        }
      }
      return;
    }

    const activeActor = actorOverride || demoChatActor;
    setLocalChatRequests((prev) =>
      prev.map((req) =>
        req.id === requestId
          ? {
              ...req,
              buyerUnreadCount: activeActor === 'buyer' ? 0 : req.buyerUnreadCount,
              farmerUnreadCount: activeActor === 'farmer' ? 0 : req.farmerUnreadCount,
            }
          : req
      )
    );
  };

  const sendChatMessage = async (
    requestId: string,
    text: string,
    topic?: DealDiscussionTopic
  ) => {
    const target = chatRequests.find((r) => r.id === requestId);
    const trimmed = text.trim().slice(0, 1000);
    if (!target || target.status !== 'accepted' || !trimmed) return;

    if (target.isFirestore) {
      if (!firebaseUser) return;
      const isBuyer = firebaseUser.uid === target.buyerUid;
      const isFarmer = firebaseUser.uid === target.farmerUid;
      if (!isBuyer && !isFarmer) return;

      const isConnectionChat = target.chatType === 'connection' && Boolean(target.connectionId);
      const fsSenderRole: UserRole = isConnectionChat
        ? isBuyer
          ? target.buyerRole || 'buyer'
          : target.farmerRole || 'farmer'
        : isBuyer
        ? 'buyer'
        : 'farmer';

      const batch = writeBatch(db);
      const msgRef = doc(collection(db, 'chatRequests', requestId, 'messages'));
      batch.set(msgRef, {
        senderUid: firebaseUser.uid,
        senderName: (isBuyer ? target.buyerName : target.farmerName).slice(0, 80),
        senderRole: fsSenderRole,
        text: trimmed,
        ...(topic ? { topic } : {}),
        createdAt: serverTimestamp(),
      });
      batch.update(doc(db, 'chatRequests', requestId), {
        lastMessagePreview: trimmed.slice(0, 160),
        farmerUnreadCount: isBuyer ? increment(1) : 0,
        buyerUnreadCount: isBuyer ? 0 : increment(1),
        updatedAt: serverTimestamp(),
      });

      try {
        await batch.commit();
      } catch (err) {
        handleFirestoreError(
          err,
          OperationType.WRITE,
          `chatRequests/${requestId}/messages`
        );
      }
      return;
    }

    // Local Demo Message
    const isBuyer = demoChatActor === 'buyer';
    const localSenderRole: UserRole =
      target.chatType === 'connection'
        ? isBuyer
          ? target.buyerRole || 'buyer'
          : target.farmerRole || 'farmer'
        : isBuyer
        ? 'buyer'
        : 'farmer';
    const newMsg: BuyerFarmerChatMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      requestId,
      senderUid: isBuyer ? target.buyerUid : target.farmerUid,
      senderName: isBuyer ? target.buyerName : target.farmerName,
      senderRole: localSenderRole,
      text: trimmed,
      topic,
      timeLabel: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setLocalChatMessages((prev) => ({
      ...prev,
      [requestId]: [...(prev[requestId] || []), newMsg],
    }));

    setLocalChatRequests((prev) =>
      prev.map((req) =>
        req.id === requestId
          ? {
              ...req,
              lastMessagePreview: trimmed.slice(0, 160),
              farmerUnreadCount: isBuyer ? req.farmerUnreadCount + 1 : 0,
              buyerUnreadCount: isBuyer ? 0 : req.buyerUnreadCount + 1,
              updatedAtLabel: 'Just now',
              updatedAtMs: Date.now(),
            }
          : req
      )
    );
  };

  const proposeDealTerms = async (
    requestId: string,
    terms: Omit<
      DealTermsProposal,
      'buyerConfirmed' | 'farmerConfirmed' | 'proposedByUid' | 'orderCreatedId'
    >
  ) => {
    const target = chatRequests.find((r) => r.id === requestId);
    if (!target || target.status !== 'accepted' || target.dealTerms?.orderCreatedId) {
      return;
    }

    if (target.isFirestore) {
      if (!firebaseUser) return;
      const isBuyer = firebaseUser.uid === target.buyerUid;
      const isFarmer = firebaseUser.uid === target.farmerUid;
      if (!isBuyer && !isFarmer) return;

      const dealTermsPayload: DealTermsProposal = {
        pricePerQuintal: Math.max(1, Number(terms.pricePerQuintal)),
        quantityQuintals: Math.max(1, Number(terms.quantityQuintals)),
        qualityGrade: terms.qualityGrade,
        transportMode: terms.transportMode.trim().slice(0, 80),
        deliveryDate: terms.deliveryDate.trim().slice(0, 40),
        paymentTerms: terms.paymentTerms.trim().slice(0, 120),
        buyerConfirmed: isBuyer,
        farmerConfirmed: isFarmer,
        proposedByUid: firebaseUser.uid,
      };

      try {
        await updateDoc(doc(db, 'chatRequests', requestId), {
          dealTerms: dealTermsPayload,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `chatRequests/${requestId}`);
      }
      return;
    }

    const isBuyer = demoChatActor === 'buyer';
    const localTerms: DealTermsProposal = {
      pricePerQuintal: Math.max(1, Number(terms.pricePerQuintal)),
      quantityQuintals: Math.max(1, Number(terms.quantityQuintals)),
      qualityGrade: terms.qualityGrade,
      transportMode: terms.transportMode.trim().slice(0, 80),
      deliveryDate: terms.deliveryDate.trim().slice(0, 40),
      paymentTerms: terms.paymentTerms.trim().slice(0, 120),
      buyerConfirmed: isBuyer,
      farmerConfirmed: !isBuyer,
      proposedByUid: isBuyer ? target.buyerUid : target.farmerUid,
    };

    setLocalChatRequests((prev) =>
      prev.map((req) =>
        req.id === requestId
          ? {
              ...req,
              dealTerms: localTerms,
              updatedAtLabel: 'Just now',
              updatedAtMs: Date.now(),
            }
          : req
      )
    );
  };

  const confirmDealTerms = async (requestId: string) => {
    const target = chatRequests.find((r) => r.id === requestId);
    if (!target || target.status !== 'accepted' || !target.dealTerms || target.dealTerms.orderCreatedId) {
      return;
    }

    const { orderCreatedId: _ignored, ...cleanTerms } = target.dealTerms;

    if (target.isFirestore) {
      if (!firebaseUser) return;
      const isBuyer = firebaseUser.uid === target.buyerUid;
      const isFarmer = firebaseUser.uid === target.farmerUid;
      if (!isBuyer && !isFarmer) return;
      if (isBuyer && !cleanTerms.farmerConfirmed) return;
      if (isFarmer && !cleanTerms.buyerConfirmed) return;

      try {
        await updateDoc(doc(db, 'chatRequests', requestId), {
          dealTerms: {
            ...cleanTerms,
            buyerConfirmed: true,
            farmerConfirmed: true,
          },
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `chatRequests/${requestId}`);
      }
      return;
    }

    setLocalChatRequests((prev) =>
      prev.map((req) =>
        req.id === requestId && req.dealTerms
          ? {
              ...req,
              dealTerms: {
                ...req.dealTerms,
                buyerConfirmed: demoChatActor === 'buyer' ? true : req.dealTerms.buyerConfirmed,
                farmerConfirmed: demoChatActor === 'farmer' ? true : req.dealTerms.farmerConfirmed,
              },
              updatedAtLabel: 'Just now',
              updatedAtMs: Date.now(),
            }
          : req
      )
    );
  };

  const createConfirmedOrderFromChat = async (
    requestId: string
  ): Promise<string | null> => {
    const target = chatRequests.find((r) => r.id === requestId);
    if (
      !target ||
      !target.dealTerms ||
      !target.dealTerms.buyerConfirmed ||
      !target.dealTerms.farmerConfirmed ||
      target.dealTerms.orderCreatedId
    ) {
      return null;
    }

    const orderId = `FD_${Date.now()}`;
    const { orderCreatedId: _ignored, ...cleanTerms } = target.dealTerms;

    if (target.isFirestore) {
      if (!firebaseUser) return null;
      const isParticipant =
        firebaseUser.uid === target.buyerUid || firebaseUser.uid === target.farmerUid;
      if (!isParticipant) return null;

      const batch = writeBatch(db);
      batch.set(doc(db, 'orders', orderId), {
        chatRequestId: target.id,
        listingId: target.listingId,
        buyerUid: target.buyerUid,
        buyerName: target.buyerName.slice(0, 80),
        farmerUid: target.farmerUid,
        farmerName: target.farmerName.slice(0, 80),
        cropName: target.cropName.slice(0, 80),
        quantityQuintals: cleanTerms.quantityQuintals,
        agreedRatePerQuintal: cleanTerms.pricePerQuintal,
        qualityGrade: cleanTerms.qualityGrade,
        transportMode: cleanTerms.transportMode.slice(0, 80),
        deliveryDate: cleanTerms.deliveryDate.slice(0, 40),
        paymentTerms: cleanTerms.paymentTerms.slice(0, 120),
        originLocation: target.locationLabel.slice(0, 120),
        currentStage: 'farmer_confirmed',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      batch.update(doc(db, 'chatRequests', target.id), {
        dealTerms: {
          ...cleanTerms,
          orderCreatedId: orderId,
        },
        updatedAt: serverTimestamp(),
      });

      try {
        await batch.commit();
        setSelectedOrderId(orderId);
        return orderId;
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `orders/${orderId}`);
      }
    }

    const newDemoOrder = buildOrderFromFields({
      id: orderId,
      cropName: target.cropName,
      variety: cleanTerms.qualityGrade,
      quantityQuintals: cleanTerms.quantityQuintals,
      agreedRatePerQuintal: cleanTerms.pricePerQuintal,
      farmerName: target.farmerName,
      originLocation: target.locationLabel,
      buyerName: target.buyerName,
      transportMode: cleanTerms.transportMode,
      deliveryDate: cleanTerms.deliveryDate,
      paymentTerms: cleanTerms.paymentTerms,
      currentStage: 'farmer_confirmed',
    });

    setLocalOrders((prev) => [newDemoOrder, ...prev]);
    setLocalChatRequests((prev) =>
      prev.map((req) =>
        req.id === requestId && req.dealTerms
          ? {
              ...req,
              dealTerms: {
                ...req.dealTerms,
                orderCreatedId: orderId,
              },
              updatedAtLabel: 'Just now',
              updatedAtMs: Date.now(),
            }
          : req
      )
    );
    setSelectedOrderId(orderId);
    return orderId;
  };

  // --- LINKEDIN-STYLE CONNECTION REQUEST SYSTEM ACTIONS ---
  const getConnectionState = (targetUid: string): ConnectionRelationshipState => {
    if (!targetUid || targetUid === currentActorProfile.uid) {
      return { status: 'self' };
    }

    const activeConn = connections.find(
      (c) =>
        (c.user1Uid === currentActorProfile.uid && c.user2Uid === targetUid) ||
        (c.user2Uid === currentActorProfile.uid && c.user1Uid === targetUid) ||
        (!c.isFirestore && (c.user1Uid === targetUid || c.user2Uid === targetUid))
    );
    if (activeConn) {
      return { status: 'connected', connection: activeConn };
    }

    const req = connectionRequests.find(
      (r) =>
        (r.senderUid === currentActorProfile.uid && r.receiverUid === targetUid) ||
        (r.receiverUid === currentActorProfile.uid && r.senderUid === targetUid) ||
        (!r.isFirestore && (r.senderUid === targetUid || r.receiverUid === targetUid))
    );
    if (req) {
      if (req.status === 'pending') {
        if (req.receiverUid === currentActorProfile.uid) {
          return { status: 'incoming', request: req };
        }
        return { status: 'sent', request: req };
      }
      if (req.status === 'rejected') {
        return { status: 'rejected', request: req };
      }
    }

    return { status: 'none' };
  };

  const sendConnectionRequest = async (
    target: DirectoryUserProfile
  ): Promise<SendConnectionResult> => {
    if (!target.uid || target.uid === currentActorProfile.uid) {
      return { outcome: 'self' };
    }

    const existingState = getConnectionState(target.uid);
    if (
      existingState.status === 'connected' ||
      existingState.status === 'sent' ||
      existingState.status === 'incoming'
    ) {
      return { outcome: 'duplicate', requestId: existingState.request?.id || existingState.connection?.id };
    }
    if (existingState.status === 'rejected') {
      return { outcome: 'rejected_exists', requestId: existingState.request?.id };
    }

    if (target.isFirestore) {
      if (!firebaseUser || !firebaseUser.emailVerified) {
        return { outcome: 'auth_required' };
      }

      const pairId = getSortedPairId(firebaseUser.uid, target.uid);
      const senderName = currentActorProfile.displayName.slice(0, 80);
      const senderLocation = (currentActorProfile.location || 'India').slice(0, 100);
      const receiverName = target.displayName.slice(0, 80);
      const receiverLocation = (target.location || 'India').slice(0, 100);

      const batch = writeBatch(db);
      batch.set(doc(db, 'connectionRequests', pairId), {
        senderUid: firebaseUser.uid,
        senderName,
        senderRole: currentActorProfile.role,
        senderLocation,
        receiverUid: target.uid,
        receiverName,
        receiverRole: target.role,
        receiverLocation,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      batch.set(doc(db, 'notifications', `connreq_${pairId}`), {
        recipientUid: target.uid,
        senderUid: firebaseUser.uid,
        senderName,
        senderRole: currentActorProfile.role,
        type: 'connection_request',
        relatedRequestId: pairId,
        message: `${senderName} sent you a connection request.`.slice(0, 200),
        read: false,
        createdAt: serverTimestamp(),
      });

      try {
        await batch.commit();
        return { outcome: 'created', requestId: pairId };
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `connectionRequests/${pairId}`);
        return { outcome: 'error' };
      }
    }

    // Local Demo Session Preview (for static demo profiles)
    const pairId = getSortedPairId(currentActorProfile.uid, target.uid);
    const localReq: ConnectionRequest = {
      id: pairId,
      senderUid: currentActorProfile.uid,
      senderName: currentActorProfile.displayName,
      senderRole: currentActorProfile.role,
      senderLocation: currentActorProfile.location || 'India',
      receiverUid: target.uid,
      receiverName: target.displayName,
      receiverRole: target.role,
      receiverLocation: target.location || 'India',
      status: 'pending',
      createdAtLabel: 'Just now',
      updatedAtLabel: 'Just now',
      updatedAtMs: Date.now(),
      isFirestore: false,
    };
    setLocalConnRequests((prev) => [localReq, ...prev.filter((r) => r.id !== pairId)]);
    return { outcome: 'created', requestId: pairId };
  };

  const respondToConnectionRequest = async (
    requestId: string,
    decision: 'accepted' | 'rejected'
  ): Promise<boolean> => {
    const target = connectionRequests.find((r) => r.id === requestId);
    if (!target || target.status !== 'pending') return false;

    // Backend & UI Security Guard: ONLY intended receiver can accept or reject
    if (target.receiverUid !== currentActorProfile.uid) {
      return false;
    }

    if (target.isFirestore) {
      if (!firebaseUser || !firebaseUser.emailVerified || firebaseUser.uid !== target.receiverUid) {
        return false;
      }

      if (decision === 'rejected') {
        try {
          await updateDoc(doc(db, 'connectionRequests', requestId), {
            status: 'rejected',
            updatedAt: serverTimestamp(),
          });
          const reqNotif = notifications.find(
            (n) => n.id === `connreq_${requestId}` && !n.read && n.isFirestore
          );
          if (reqNotif) {
            await updateDoc(doc(db, 'notifications', reqNotif.id), {
              read: true,
              readAt: serverTimestamp(),
            });
          }
          return true;
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `connectionRequests/${requestId}`);
          return false;
        }
      }

      const firstIsSender = target.senderUid < target.receiverUid;
      const batch = writeBatch(db);
      batch.update(doc(db, 'connectionRequests', requestId), {
        status: 'accepted',
        updatedAt: serverTimestamp(),
      });
      batch.set(doc(db, 'connections', requestId), {
        user1Uid: firstIsSender ? target.senderUid : target.receiverUid,
        user1Name: (firstIsSender ? target.senderName : target.receiverName).slice(0, 80),
        user1Role: firstIsSender ? target.senderRole : target.receiverRole,
        user1Location: (firstIsSender ? target.senderLocation : target.receiverLocation).slice(0, 100),
        user2Uid: firstIsSender ? target.receiverUid : target.senderUid,
        user2Name: (firstIsSender ? target.receiverName : target.senderName).slice(0, 80),
        user2Role: firstIsSender ? target.receiverRole : target.senderRole,
        user2Location: (firstIsSender ? target.receiverLocation : target.senderLocation).slice(0, 100),
        chatId: `conn_${requestId}`,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      batch.set(doc(db, 'notifications', `connacc_${requestId}`), {
        recipientUid: target.senderUid,
        senderUid: firebaseUser.uid,
        senderName: target.receiverName.slice(0, 80),
        senderRole: target.receiverRole,
        type: 'connection_accepted',
        relatedRequestId: requestId,
        message: `${target.receiverName} accepted your connection request.`.slice(0, 200),
        read: false,
        createdAt: serverTimestamp(),
      });
      const reqNotif = notifications.find(
        (n) => n.id === `connreq_${requestId}` && !n.read && n.isFirestore
      );
      if (reqNotif) {
        batch.update(doc(db, 'notifications', reqNotif.id), {
          read: true,
          readAt: serverTimestamp(),
        });
      }

      try {
        await batch.commit();
        return true;
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `connections/${requestId}`);
        return false;
      }
    }

    // Local Demo Accept / Reject
    setLocalConnRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? { ...r, status: decision, updatedAtLabel: 'Just now', updatedAtMs: Date.now() }
          : r
      )
    );
    setLocalNotifications((prev) =>
      prev.map((n) => (n.relatedRequestId === requestId ? { ...n, read: true } : n))
    );

    if (decision === 'accepted') {
      const firstIsSender = target.senderUid < target.receiverUid;
      const newConn: AcceptedConnection = {
        id: requestId,
        user1Uid: firstIsSender ? target.senderUid : target.receiverUid,
        user1Name: firstIsSender ? target.senderName : target.receiverName,
        user1Role: firstIsSender ? target.senderRole : target.receiverRole,
        user1Location: firstIsSender ? target.senderLocation : target.receiverLocation,
        user2Uid: firstIsSender ? target.receiverUid : target.senderUid,
        user2Name: firstIsSender ? target.receiverName : target.senderName,
        user2Role: firstIsSender ? target.receiverRole : target.senderRole,
        user2Location: firstIsSender ? target.receiverLocation : target.senderLocation,
        chatId: `conn_${requestId}`,
        connectedSinceLabel: 'Just now',
        isFirestore: false,
      };
      setLocalConnections((prev) => [newConn, ...prev.filter((c) => c.id !== requestId)]);
    }
    return true;
  };

  const removeConnection = async (connectionId: string): Promise<boolean> => {
    const conn = connections.find((c) => c.id === connectionId);
    if (!conn) return false;

    if (activeChatId === `conn_${connectionId}`) {
      setActiveChatId(null);
    }

    if (conn.isFirestore) {
      if (!firebaseUser || !firebaseUser.emailVerified) return false;
      const batch = writeBatch(db);
      batch.delete(doc(db, 'connections', connectionId));
      batch.delete(doc(db, 'connectionRequests', connectionId));
      try {
        await batch.commit();
        return true;
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `connections/${connectionId}`);
        return false;
      }
    }

    setLocalConnections((prev) => prev.filter((c) => c.id !== connectionId));
    setLocalConnRequests((prev) => prev.filter((r) => r.id !== connectionId));
    setLocalChatRequests((prev) => prev.filter((c) => c.connectionId !== connectionId));
    return true;
  };

  const openConnectionChat = async (connection: AcceptedConnection) => {
    const chatDocId = `conn_${connection.id}`;
    const existing = chatRequests.find((r) => r.id === chatDocId);
    if (existing) {
      await openPrivateChat(existing.id, existing.isFirestore ? undefined : 'buyer');
      return;
    }

    if (connection.isFirestore) {
      if (!firebaseUser || !firebaseUser.emailVerified) return;
      try {
        const chatRef = doc(db, 'chatRequests', chatDocId);
        const existingSnap = await getDoc(chatRef);
        if (!existingSnap.exists()) {
          await setDoc(chatRef, {
            chatType: 'connection',
            connectionId: connection.id,
            listingId: 'connection',
            cropName: 'Connected Network Chat',
            grade: 'Grade A',
            quantityQuintals: 1,
            askingPricePerQuintal: 0,
            locationLabel: `${connection.user1Location} ↔ ${connection.user2Location}`.slice(0, 120),
            buyerUid: connection.user1Uid,
            buyerName: connection.user1Name.slice(0, 80),
            farmerUid: connection.user2Uid,
            farmerName: connection.user2Name.slice(0, 80),
            status: 'accepted',
            buyerUnreadCount: 0,
            farmerUnreadCount: 0,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        setActiveChatId(chatDocId);
        setIsChatsModalOpen(true);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `chatRequests/${chatDocId}`);
      }
      return;
    }

    // Local Demo Session Chat linked to this connection
    const isCurrentUserSlot1 = connection.user1Uid === currentActorProfile.uid;
    const localConnChat: BuyerFarmerChatRequest = {
      id: chatDocId,
      chatType: 'connection',
      connectionId: connection.id,
      listingId: 'connection',
      cropName: 'Connected Network Chat',
      grade: 'Grade A',
      quantityQuintals: 1,
      askingPricePerQuintal: 0,
      locationLabel: `${connection.user1Location} ↔ ${connection.user2Location}`,
      buyerUid: connection.user1Uid,
      buyerName: connection.user1Name,
      buyerRole: connection.user1Role,
      farmerUid: connection.user2Uid,
      farmerName: connection.user2Name,
      farmerRole: connection.user2Role,
      status: 'accepted',
      buyerUnreadCount: 0,
      farmerUnreadCount: 0,
      createdAtLabel: 'Just now',
      updatedAtLabel: 'Just now',
      updatedAtMs: Date.now(),
      isFirestore: false,
    };
    setLocalChatRequests((prev) => [localConnChat, ...prev.filter((r) => r.id !== chatDocId)]);
    setDemoChatActor(isCurrentUserSlot1 ? 'buyer' : 'farmer');
    setActiveChatId(chatDocId);
    setIsChatsModalOpen(true);
  };

  const markNotificationRead = async (notificationId: string) => {
    const target = notifications.find((n) => n.id === notificationId);
    if (!target || target.read) return;

    if (target.isFirestore) {
      if (!firebaseUser || !firebaseUser.emailVerified) return;
      try {
        await updateDoc(doc(db, 'notifications', notificationId), {
          read: true,
          readAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `notifications/${notificationId}`);
      }
      return;
    }

    setLocalNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = async () => {
    const unread = notifications.filter((n) => !n.read);
    if (unread.length === 0) return;

    const fsUnread = unread.filter((n) => n.isFirestore);
    if (fsUnread.length > 0 && firebaseUser?.emailVerified) {
      const batch = writeBatch(db);
      fsUnread.forEach((n) => {
        batch.update(doc(db, 'notifications', n.id), {
          read: true,
          readAt: serverTimestamp(),
        });
      });
      try {
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, 'notifications');
      }
    }

    setLocalNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const simulateDemoIncomingRequest = (): boolean => {
    const candidate = demoDirectoryProfiles.find((p) => {
      if (p.uid === currentActorProfile.uid) return false;
      const state = getConnectionState(p.uid);
      return state.status === 'none';
    });
    if (!candidate) return false;

    const pairId = getSortedPairId(candidate.uid, currentActorProfile.uid);
    const incomingReq: ConnectionRequest = {
      id: pairId,
      senderUid: candidate.uid,
      senderName: candidate.displayName,
      senderRole: candidate.role,
      senderLocation: candidate.location,
      receiverUid: currentActorProfile.uid,
      receiverName: currentActorProfile.displayName,
      receiverRole: currentActorProfile.role,
      receiverLocation: currentActorProfile.location,
      status: 'pending',
      createdAtLabel: 'Just now',
      updatedAtLabel: 'Just now',
      updatedAtMs: Date.now(),
      isFirestore: false,
    };

    const incomingNotif: AppNotification = {
      id: `demo_notif_${pairId}_${Date.now()}`,
      recipientUid: currentActorProfile.uid,
      senderUid: candidate.uid,
      senderName: candidate.displayName,
      senderRole: candidate.role,
      type: 'connection_request',
      relatedRequestId: pairId,
      message: `${candidate.displayName} sent you a connection request.`,
      read: false,
      createdAtLabel: 'Just now',
      createdAtMs: Date.now(),
      isFirestore: false,
    };

    setLocalConnRequests((prev) => [incomingReq, ...prev.filter((r) => r.id !== pairId)]);
    setLocalNotifications((prev) => [incomingNotif, ...prev]);
    return true;
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language],
        route,
        navigate,
        user,
        signInDemo,
        signOut,
        firebaseUser,
        authReady,
        firebaseAuthError,
        clearFirebaseAuthError: () => setFirebaseAuthError(''),
        signInWithGoogle,
        signOutGoogle,
        crops,
        addCropListing,
        preselectedCropId,
        setPreselectedCropId,
        openMarketplaceForCrop,
        offers,
        submitBuyerOffer,
        updateOfferStatus,
        transportJobs,
        updateTransportJobStatus,
        orders,
        selectedOrderId,
        setSelectedOrderId,
        openOrder,
        advanceOrderMilestone,
        draftCropPrefill,
        setDraftCropPrefill,
        openFarmerFormWithPrefill,
        chatRequests,
        activeChatId,
        setActiveChatId,
        activeChatMessages,
        isChatsModalOpen,
        setIsChatsModalOpen,
        demoChatActor,
        setDemoChatActor,
        totalUnreadChatCount,
        pendingFarmerRequestsCount,
        getRequestForListing,
        requestBuyerChat,
        respondToChatRequest,
        openPrivateChat,
        sendChatMessage,
        proposeDealTerms,
        confirmDealTerms,
        createConfirmedOrderFromChat,
        currentActorUid: currentActorProfile.uid,
        directoryProfiles,
        connectionRequests,
        connections,
        notifications,
        unreadNotificationsCount,
        pendingIncomingConnectionsCount,
        getConnectionState,
        sendConnectionRequest,
        respondToConnectionRequest,
        removeConnection,
        openConnectionChat,
        markNotificationRead,
        markAllNotificationsRead,
        simulateDemoIncomingRequest,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
