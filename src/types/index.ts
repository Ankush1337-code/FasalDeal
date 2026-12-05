export type Language = 'en' | 'hi' | 'hinglish';

export type UserRole = 'farmer' | 'buyer' | 'transport';

export type PageRoute =
  | 'landing'
  | 'login'
  | 'register'
  | 'farmer'
  | 'buyer'
  | 'transport'
  | 'marketplace'
  | 'price-agent'
  | 'voice'
  | 'orders'
  | 'connections'
  | 'connection-requests';

export type CropCategory = 'grains' | 'pulses' | 'oilseeds' | 'vegetables';

export type CropGrade = 'Grade A' | 'Grade B' | 'FAQ';

export interface LocalizedText {
  en: string;
  hi: string;
  hinglish: string;
}

export interface CropListing {
  id: string;
  name: LocalizedText;
  variety: string;
  category: CropCategory;
  grade: CropGrade;
  quantityQuintals: number;
  askingPricePerQuintal: number; // Illustrative demo asking price in INR
  farmerName: string;
  village: string;
  district: string;
  state: string;
  harvestPeriod: LocalizedText;
  imageUrl?: string;
  illustrationKey: 'wheat' | 'rice' | 'mustard' | 'onion' | 'soybean' | 'chickpea';
  status: 'available' | 'reserved';
  farmerUid?: string;
  isFirestore?: boolean;
}

export interface BuyerOffer {
  id: string;
  cropId: string;
  cropTitle: LocalizedText;
  buyerName: string;
  buyerCompany: string;
  quantityQuintals: number;
  offerPerQuintal: number;
  status: 'pending' | 'accepted' | 'declined';
  requestedDate: string;
}

export type OrderStage =
  | 'placed'
  | 'farmer_confirmed'
  | 'pickup_scheduled'
  | 'in_transit'
  | 'delivered';

export interface OrderMilestone {
  stage: OrderStage;
  label: LocalizedText;
  note: LocalizedText;
  completed: boolean;
  updatedLabel: string;
}

export interface DemoOrder {
  id: string;
  cropTitle: LocalizedText;
  variety: string;
  quantityQuintals: number;
  agreedRatePerQuintal: number;
  farmerName: string;
  originLocation: string;
  buyerName: string;
  destinationLocation: string;
  transportPartner: string;
  vehicleLabel: string;
  currentStage: OrderStage;
  milestones: OrderMilestone[];
  settlementNote: LocalizedText;
}

export interface TransportJob {
  id: string;
  orderId: string;
  cropTitle: LocalizedText;
  weightQuintals: number;
  pickupLocation: string;
  dropLocation: string;
  distanceKm: number;
  estimatedFareInr: number;
  vehicleRequired: string;
  status: 'open' | 'accepted' | 'picked_up' | 'delivered';
  scheduledWindow: LocalizedText;
}

export interface PriceReferenceSample {
  id: string;
  cropKey: 'wheat' | 'basmati' | 'mustard' | 'onion' | 'soybean' | 'chickpea';
  cropName: LocalizedText;
  region: string;
  grade: CropGrade;
  sampleRangeMin: number;
  sampleRangeMax: number;
  seasonalNote: LocalizedText;
  qualityTip: LocalizedText;
}

export interface DemoUser {
  name: string;
  phone: string;
  role: UserRole;
  location: string;
  vehicleNumber?: string;
}

export interface DraftCropPrefill {
  cropName?: string;
  variety?: string;
  category?: CropCategory;
  quantityQuintals?: number;
  askingPricePerQuintal?: number;
  grade?: CropGrade;
}

export interface ChatActionProposal {
  suggestedRoute?: PageRoute;
  suggestedActionLabel?: string;
  requiresConfirmation?: boolean;
  prefillCrop?: DraftCropPrefill;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  createdAt: string;
  action?: ChatActionProposal;
  isOfflineFallback?: boolean;
  isError?: boolean;
}

export type ChatRequestStatus = 'pending' | 'accepted' | 'rejected';

export type DealDiscussionTopic =
  | 'general'
  | 'price'
  | 'quantity'
  | 'quality'
  | 'transport'
  | 'delivery_date'
  | 'payment_terms';

export interface DealTermsProposal {
  pricePerQuintal: number;
  quantityQuintals: number;
  qualityGrade: CropGrade;
  transportMode: string;
  deliveryDate: string;
  paymentTerms: string;
  buyerConfirmed: boolean;
  farmerConfirmed: boolean;
  proposedByUid: string;
  orderCreatedId?: string;
}

export interface BuyerFarmerChatRequest {
  id: string;
  chatType?: 'listing' | 'connection';
  connectionId?: string;
  listingId: string;
  cropName: string;
  variety?: string;
  grade: CropGrade;
  quantityQuintals: number;
  askingPricePerQuintal: number;
  locationLabel: string;
  buyerUid: string;
  buyerName: string;
  buyerRole?: UserRole;
  farmerUid: string;
  farmerName: string;
  farmerRole?: UserRole;
  status: ChatRequestStatus;
  buyerUnreadCount: number;
  farmerUnreadCount: number;
  lastMessagePreview?: string;
  dealTerms?: DealTermsProposal;
  createdAtLabel: string;
  updatedAtLabel: string;
  updatedAtMs: number;
  isFirestore: boolean;
}

export interface BuyerFarmerChatMessage {
  id: string;
  requestId: string;
  senderUid: string;
  senderName: string;
  senderRole: UserRole;
  text: string;
  topic?: DealDiscussionTopic;
  timeLabel: string;
}

export interface DirectoryUserProfile {
  uid: string;
  displayName: string;
  role: UserRole;
  location: string;
  vehicleLabel?: string;
  specialty?: string;
  isFirestore: boolean;
}

export type ConnectionRequestStatus = 'pending' | 'accepted' | 'rejected';

export interface ConnectionRequest {
  id: string;
  senderUid: string;
  senderName: string;
  senderRole: UserRole;
  senderLocation: string;
  receiverUid: string;
  receiverName: string;
  receiverRole: UserRole;
  receiverLocation: string;
  status: ConnectionRequestStatus;
  createdAtLabel: string;
  updatedAtLabel: string;
  updatedAtMs: number;
  isFirestore: boolean;
}

export interface AcceptedConnection {
  id: string;
  user1Uid: string;
  user1Name: string;
  user1Role: UserRole;
  user1Location: string;
  user2Uid: string;
  user2Name: string;
  user2Role: UserRole;
  user2Location: string;
  chatId: string;
  connectedSinceLabel: string;
  isFirestore: boolean;
}

export interface AppNotification {
  id: string;
  recipientUid: string;
  senderUid: string;
  senderName: string;
  senderRole: UserRole;
  type: 'connection_request' | 'connection_accepted';
  relatedRequestId: string;
  message: string;
  read: boolean;
  createdAtLabel: string;
  createdAtMs: number;
  isFirestore: boolean;
}


