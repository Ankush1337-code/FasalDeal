import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  MapPin,
  MessageSquare,
  Mic,
  Plus,
  Search,
  Sprout,
  TrendingUp,
  Upload,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { ConnectActionButton } from '../components/common/ConnectActionButton';
import { CropVisual } from '../components/common/CropVisual';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { StatusLabel } from '../components/common/StatusLabel';
import { resolveDirectoryProfile } from '../utils/profileLookup';
import { CropCategory, CropGrade, CropListing, LocalizedText } from '../types';

type QuantityUnit = 'kg' | 'quintal' | 'tonne';

type PopularCropId =
  | 'wheat'
  | 'rice'
  | 'potato'
  | 'onion'
  | 'maize'
  | 'tomato'
  | 'mustard'
  | 'chickpea'
  | 'soybean'
  | 'cotton';

interface PopularCropOption {
  id: PopularCropId;
  name: LocalizedText;
  searchKeywords: string;
  category: CropCategory;
  illustrationKey: CropListing['illustrationKey'];
  defaultVariety: string;
}

const POPULAR_CROPS: PopularCropOption[] = [
  {
    id: 'wheat',
    name: { en: 'Wheat', hi: 'गेहूं', hinglish: 'Gehun (Wheat)' },
    searchKeywords: 'wheat gehun gehu kanak sharbati lokwan',
    category: 'grains',
    illustrationKey: 'wheat',
    defaultVariety: 'Sharbati / Standard',
  },
  {
    id: 'rice',
    name: { en: 'Rice (Paddy)', hi: 'धान / चावल', hinglish: 'Dhan / Chawal' },
    searchKeywords: 'rice paddy dhan chawal basmati parmal',
    category: 'grains',
    illustrationKey: 'rice',
    defaultVariety: 'Basmati / Paddy',
  },
  {
    id: 'potato',
    name: { en: 'Potato', hi: 'आलू', hinglish: 'Aalu (Potato)' },
    searchKeywords: 'potato potatoes aalu alu jyoti',
    category: 'vegetables',
    illustrationKey: 'onion',
    defaultVariety: 'Fresh Harvest',
  },
  {
    id: 'onion',
    name: { en: 'Onion', hi: 'प्याज', hinglish: 'Pyaaz (Onion)' },
    searchKeywords: 'onion onions pyaaz pyaz kanda nashik',
    category: 'vegetables',
    illustrationKey: 'onion',
    defaultVariety: 'Red / Cured',
  },
  {
    id: 'maize',
    name: { en: 'Maize (Corn)', hi: 'मक्का', hinglish: 'Makka (Maize)' },
    searchKeywords: 'maize corn makka bhutta yellow corn',
    category: 'grains',
    illustrationKey: 'wheat',
    defaultVariety: 'Yellow Maize',
  },
  {
    id: 'tomato',
    name: { en: 'Tomato', hi: 'टमाटर', hinglish: 'Tamatar (Tomato)' },
    searchKeywords: 'tomato tomatoes tamatar hybrid',
    category: 'vegetables',
    illustrationKey: 'onion',
    defaultVariety: 'Fresh Crate',
  },
  {
    id: 'mustard',
    name: { en: 'Mustard', hi: 'सरसों', hinglish: 'Sarson (Mustard)' },
    searchKeywords: 'mustard sarson sarso tilhan oilseed',
    category: 'oilseeds',
    illustrationKey: 'mustard',
    defaultVariety: 'Yellow / Black Mustard',
  },
  {
    id: 'chickpea',
    name: { en: 'Chickpea', hi: 'चना', hinglish: 'Chana (Chickpea)' },
    searchKeywords: 'chickpea chana gram kabuli desi dal',
    category: 'pulses',
    illustrationKey: 'chickpea',
    defaultVariety: 'Desi / Kabuli',
  },
  {
    id: 'soybean',
    name: { en: 'Soybean', hi: 'सोयाबीन', hinglish: 'Soybean' },
    searchKeywords: 'soybean soyabean soya oilseed',
    category: 'oilseeds',
    illustrationKey: 'soybean',
    defaultVariety: 'Yellow Soybean',
  },
  {
    id: 'cotton',
    name: { en: 'Cotton', hi: 'कपास', hinglish: 'Kapas (Cotton)' },
    searchKeywords: 'cotton kapas narma',
    category: 'grains',
    illustrationKey: 'wheat',
    defaultVariety: 'Raw Seed Cotton',
  },
];

const CropBadgeIcon: React.FC<{ cropId: PopularCropId | 'other' }> = ({ cropId }) => {
  switch (cropId) {
    case 'wheat':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 21V4" />
          <path d="M12 8c-3-1-5-3-5-5 3 0 5 2 5 5Z" />
          <path d="M12 11c3-1 5-3 5-5-3 0-5 2-5 5Z" />
          <path d="M12 14c-3-1-5-3-5-5 3 0 5 2 5 5Z" />
          <path d="M12 17c3-1 5-3 5-5-3 0-5 2-5 5Z" />
        </svg>
      );
    case 'rice':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 21c0-6-2-11-6-15" />
          <path d="M12 21c0-6 2-11 6-15" />
          <ellipse cx="7" cy="9" rx="1.6" ry="2.4" transform="rotate(-25 7 9)" />
          <ellipse cx="17" cy="9" rx="1.6" ry="2.4" transform="rotate(25 17 9)" />
          <ellipse cx="12" cy="7" rx="1.6" ry="2.5" />
        </svg>
      );
    case 'potato':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6.5 9.5C5 13 6.5 18 11 19c4.8 1 8.5-2.5 8-7-.4-3.7-3.5-7-7.5-7-2.6 0-4.2 1.8-5 4.5Z" />
          <circle cx="10.5" cy="11" r="0.6" fill="currentColor" />
          <circle cx="14.5" cy="14" r="0.6" fill="currentColor" />
          <circle cx="13.5" cy="9.5" r="0.6" fill="currentColor" />
        </svg>
      );
    case 'onion':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v3" />
          <path d="M12 6c-4 2-6.5 5.3-6.5 9a6.5 6.5 0 0 0 13 0c0-3.7-2.5-7-6.5-9Z" />
          <path d="M12 6c-1.8 2.5-2.5 5.8-2.5 9s.7 4 2.5 5" />
          <path d="M12 6c1.8 2.5 2.5 5.8 2.5 9s-.7 4-2.5 5" />
        </svg>
      );
    case 'maize':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14.5 4.5c2 2 1.8 6.5-1.2 9.5s-6.5 3.2-8.5 1.2 1.2-6.5 4.2-9.5 3.5-3.2 5.5-1.2Z" />
          <path d="M6 19c2-2 6-1 8 1" />
          <path d="M19 6c-2 2-1 6 1 8" />
          <path d="M9 11l4-4" />
        </svg>
      );
    case 'tomato':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="13.5" r="6.5" />
          <path d="M12 7V4" />
          <path d="M9 7.5c1.5-1 4.5-1 6 0" />
          <path d="M12 7l-2.5 2" />
          <path d="M12 7l2.5 2" />
        </svg>
      );
    case 'mustard':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20v-9" />
          <circle cx="12" cy="6.5" r="2" />
          <circle cx="8" cy="9.5" r="1.7" />
          <circle cx="16" cy="9.5" r="1.7" />
          <path d="M12 16l-4-2.5" />
          <path d="M12 14l4-2.5" />
        </svg>
      );
    case 'chickpea':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="8.5" cy="14" r="3.5" />
          <circle cx="15.5" cy="13" r="3.5" />
          <circle cx="12" cy="8.5" r="3" />
        </svg>
      );
    case 'soybean':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 17c2-6 8-11 14-11-1 6-6 12-14 11Z" />
          <circle cx="9.5" cy="14" r="1.2" fill="currentColor" />
          <circle cx="13" cy="11.5" r="1.2" fill="currentColor" />
          <circle cx="16" cy="9.2" r="1" fill="currentColor" />
        </svg>
      );
    case 'cotton':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20v-4" />
          <circle cx="12" cy="8.5" r="3.2" />
          <circle cx="8.5" cy="11.5" r="3" />
          <circle cx="15.5" cy="11.5" r="3" />
          <path d="M8 15.5c2 1 6 1 8 0" />
        </svg>
      );
    default:
      return <Sprout className="h-6 w-6" aria-hidden="true" />;
  }
};

export const FarmerDashboard: React.FC = () => {
  const {
    t,
    language,
    crops,
    offers,
    addCropListing,
    updateOfferStatus,
    navigate,
    openOrder,
    user,
    firebaseUser,
    draftCropPrefill,
    setDraftCropPrefill,
    chatRequests,
    respondToChatRequest,
    openPrivateChat,
    setActiveChatId,
    setIsChatsModalOpen,
    pendingFarmerRequestsCount,
    directoryProfiles,
  } = useApp();

  const sellSectionRef = useRef<HTMLElement | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  // Split-Screen Left (40%): Crop Selection State
  const [cropSearch, setCropSearch] = useState('');
  const [selectedCropId, setSelectedCropId] = useState<PopularCropId | 'other'>('wheat');
  const [customCropName, setCustomCropName] = useState('');

  // Split-Screen Right (60%): Crop Details State
  const [quantity, setQuantity] = useState('25');
  const [unit, setUnit] = useState<QuantityUnit>('quintal');
  const [expectedPrice, setExpectedPrice] = useState('');
  const [grade, setGrade] = useState<CropGrade>('Grade A');
  const [village, setVillage] = useState('Taraori');
  const [district, setDistrict] = useState(() => user?.location?.split(',')[0]?.trim() || 'Karnal');
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | undefined>(undefined);
  const [photoFileName, setPhotoFileName] = useState('');
  const [photoError, setPhotoError] = useState('');

  const [formError, setFormError] = useState('');
  const [prefillNotice, setPrefillNotice] = useState(false);
  const [feedback, setFeedback] = useState<{
    message: string;
    actionLabel?: string;
    onAction?: () => void;
  } | null>(null);

  // Sync user district if user signs in after mount
  useEffect(() => {
    if (user?.location && !district.trim()) {
      setDistrict(user.location);
    }
  }, [user?.location, district]);

  // Consume optional chatbot draft prefill cleanly (still requires farmer confirmation via Submit Listing)
  useEffect(() => {
    if (!draftCropPrefill) return;

    if (draftCropPrefill.cropName) {
      const needle = draftCropPrefill.cropName.toLowerCase();
      const matched = POPULAR_CROPS.find(
        (c) =>
          c.name.en.toLowerCase().includes(needle) ||
          c.name.hi.toLowerCase().includes(needle) ||
          c.searchKeywords.includes(needle)
      );
      if (matched) {
        setSelectedCropId(matched.id);
        setCustomCropName('');
      } else {
        setSelectedCropId('other');
        setCustomCropName(draftCropPrefill.cropName);
      }
    }

    if (
      typeof draftCropPrefill.quantityQuintals === 'number' &&
      draftCropPrefill.quantityQuintals > 0
    ) {
      setQuantity(String(draftCropPrefill.quantityQuintals));
      setUnit('quintal');
    }

    if (
      typeof draftCropPrefill.askingPricePerQuintal === 'number' &&
      draftCropPrefill.askingPricePerQuintal >= 100
    ) {
      setExpectedPrice(String(draftCropPrefill.askingPricePerQuintal));
    }

    if (draftCropPrefill.grade) {
      setGrade(draftCropPrefill.grade);
    }

    setPrefillNotice(true);
    setFormError('');
    setDraftCropPrefill(null);
    sellSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [draftCropPrefill, setDraftCropPrefill]);

  const filteredPopularCrops = useMemo(() => {
    const q = cropSearch.trim().toLowerCase();
    if (!q) return POPULAR_CROPS;
    return POPULAR_CROPS.filter(
      (crop) =>
        crop.name.en.toLowerCase().includes(q) ||
        crop.name.hi.toLowerCase().includes(q) ||
        crop.name.hinglish.toLowerCase().includes(q) ||
        crop.searchKeywords.toLowerCase().includes(q)
    );
  }, [cropSearch]);

  const selectedPopularCrop = useMemo(
    () =>
      selectedCropId === 'other'
        ? null
        : POPULAR_CROPS.find((c) => c.id === selectedCropId) || POPULAR_CROPS[0],
    [selectedCropId]
  );

  const resolvedCropName: LocalizedText = useMemo(() => {
    if (selectedCropId === 'other') {
      const clean = customCropName.trim();
      return {
        en: clean || t.farmerDash.otherCropLabel,
        hi: clean || t.farmerDash.otherCropLabel,
        hinglish: clean || t.farmerDash.otherCropLabel,
      };
    }
    return selectedPopularCrop ? selectedPopularCrop.name : POPULAR_CROPS[0].name;
  }, [selectedCropId, customCropName, selectedPopularCrop, t.farmerDash.otherCropLabel]);

  const hasValidCropSelection =
    selectedCropId !== 'other' || customCropName.trim().length > 0;

  const parsedQty = Number(quantity);
  const safePositiveQty = Number.isFinite(parsedQty) && parsedQty > 0 ? parsedQty : 0;

  const quantityInQuintals = useMemo(() => {
    if (safePositiveQty <= 0) return 0;
    if (unit === 'kg') return Math.max(1, Math.round(safePositiveQty / 100));
    if (unit === 'tonne') return Math.round(safePositiveQty * 10);
    return Math.round(safePositiveQty);
  }, [safePositiveQty, unit]);

  const unitLabelText =
    unit === 'kg'
      ? t.farmerDash.unitKg
      : unit === 'tonne'
      ? t.farmerDash.unitTonne
      : t.farmerDash.unitQuintal;

  const parsedOptionalPrice = expectedPrice.trim() ? Number(expectedPrice) : 0;
  const safePricePerQuintal =
    Number.isFinite(parsedOptionalPrice) && parsedOptionalPrice > 0
      ? Math.round(parsedOptionalPrice)
      : 0;

  const farmerListings = crops;
  const totalQuintals = farmerListings.reduce(
    (acc, item) => acc + item.quantityQuintals,
    0
  );
  const pendingCount = offers.filter((o) => o.status === 'pending').length;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!allowedTypes.includes(file.type) || file.size > 5 * 1024 * 1024) {
      setPhotoError(t.farmerDash.photoTypeError);
      e.target.value = '';
      return;
    }

    setPhotoError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreviewUrl(reader.result);
        setPhotoFileName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearPhoto = () => {
    setPhotoPreviewUrl(undefined);
    setPhotoFileName('');
    setPhotoError('');
    if (photoInputRef.current) {
      photoInputRef.current.value = '';
    }
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !hasValidCropSelection ||
      safePositiveQty <= 0 ||
      (!village.trim() && !district.trim())
    ) {
      setFormError(t.farmerDash.sellValidationError);
      return;
    }

    setFormError('');
    const chosenCategory: CropCategory = selectedPopularCrop?.category || 'grains';
    const chosenIllustration: CropListing['illustrationKey'] =
      selectedPopularCrop?.illustrationKey || 'wheat';
    const quantityNote =
      unit === 'quintal'
        ? ''
        : ` (${safePositiveQty} ${unitLabelText})`;

    addCropListing({
      name: resolvedCropName,
      variety: `${selectedPopularCrop?.defaultVariety || 'Farm Lot'}${quantityNote}`,
      category: chosenCategory,
      grade,
      quantityQuintals: Math.max(1, quantityInQuintals),
      askingPricePerQuintal: safePricePerQuintal,
      farmerName: user?.name || 'Harpreet Singh',
      village: village.trim() || 'Local Village',
      district: district.trim() || 'Local District',
      state: 'India',
      imageUrl: photoPreviewUrl,
      harvestPeriod: {
        en:
          safePricePerQuintal > 0
            ? `Listed ${safePositiveQty} ${unitLabelText} · Manual Location`
            : `Listed ${safePositiveQty} ${unitLabelText} · Open to Offers`,
        hi:
          safePricePerQuintal > 0
            ? `${safePositiveQty} ${unitLabelText} · दर्ज स्थान`
            : `${safePositiveQty} ${unitLabelText} · ऑफर के लिए खुला`,
        hinglish:
          safePricePerQuintal > 0
            ? `${safePositiveQty} ${unitLabelText} · Manual Location`
            : `${safePositiveQty} ${unitLabelText} · Open to Offers`,
      },
      illustrationKey: chosenIllustration,
    });

    if (selectedCropId === 'other') {
      setCustomCropName('');
    }
    setExpectedPrice('');
    clearPhoto();
    setPrefillNotice(false);
    setFeedback({
      message: t.uxStates.cropAddedMsg,
      actionLabel: t.uxStates.viewMarketBtn,
      onAction: () => navigate('marketplace'),
    });
  };

  const handleOfferDecision = (offerId: string, decision: 'accepted' | 'declined') => {
    const createdOrderId = updateOfferStatus(offerId, decision);
    if (decision === 'accepted') {
      setFeedback({
        message: t.uxStates.offerAcceptedMsg,
        actionLabel: t.uxStates.viewOrderBtn,
        onAction: () =>
          createdOrderId ? openOrder(createdOrderId) : navigate('orders'),
      });
    } else {
      setFeedback({
        message: t.uxStates.offerDeclinedMsg,
      });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 pb-20">
      {/* Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F7F5]">
            {t.farmerDash.title}
          </h1>
          <p className="text-sm sm:text-base text-[#A8B6AD]">
            {t.farmerDash.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            variant="secondary"
            size="lg"
            onClick={() => {
              setActiveChatId(null);
              setIsChatsModalOpen(true);
            }}
            className="w-full sm:w-auto"
          >
            <MessageSquare className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.buyerFarmerChat.chatsBtn}</span>
            {pendingFarmerRequestsCount > 0 && (
              <span className="ml-1 inline-flex min-w-[22px] items-center justify-center rounded-md bg-[#22C55E] px-1.5 py-0.5 text-xs font-bold text-[#05130A] tabular-nums">
                {pendingFarmerRequestsCount}
              </span>
            )}
          </Button>
          <Button
            size="lg"
            onClick={() =>
              sellSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
            className="w-full sm:w-auto"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
            <span>{t.farmerDash.addCropBtn}</span>
          </Button>
        </div>
      </div>

      {feedback && (
        <FeedbackBanner
          tone="success"
          message={feedback.message}
          actionLabel={feedback.actionLabel}
          onAction={feedback.onAction}
          onDismiss={() => setFeedback(null)}
        />
      )}

      {/* 3 Clean Summary Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#111513] p-5">
          <p className="text-sm text-[#95A39B]">{t.farmerDash.activeListingsLabel}</p>
          <p className="mt-2 font-mono text-3xl font-bold text-[#F4F7F5] tabular-nums">
            {farmerListings.length}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#111513] p-5">
          <p className="text-sm text-[#95A39B]">{t.farmerDash.totalQtyLabel}</p>
          <p className="mt-2 font-mono text-3xl font-bold text-[#22C55E] tabular-nums">
            {totalQuintals}{' '}
            <span className="text-base font-normal text-[#A8B6AD]">{t.common.quintal}</span>
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#111513] p-5">
          <p className="text-sm text-[#95A39B]">{t.farmerDash.pendingOffersLabel}</p>
          <p className="mt-2 font-mono text-3xl font-bold text-[#FBBF24] tabular-nums">
            {pendingCount}
          </p>
        </div>
      </div>

      {/* SPLIT-SCREEN: SELL MY CROPS (40% Left / 60% Right on Desktop, Vertical Stack on Mobile) */}
      <section ref={sellSectionRef} className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F4F7F5]">
            {t.farmerDash.sellSectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#A8B6AD]">
            {t.farmerDash.sellSectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start">
          {/* LEFT SECTION (40% Width) — CROP SELECTION */}
          <div className="min-w-0 rounded-2xl border border-white/10 bg-[#111513] p-5 sm:p-6 space-y-5">
            <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
              {t.farmerDash.leftPanelTitle}
            </h3>

            {/* Crop Search Box */}
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#7F8D84]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={cropSearch}
                onChange={(e) => setCropSearch(e.target.value)}
                placeholder={t.farmerDash.cropSearchPlaceholder}
                aria-label={t.farmerDash.cropSearchPlaceholder}
                className="h-12 w-full rounded-xl border border-white/15 bg-[#080A09] pl-11 pr-10 text-sm sm:text-base text-[#F4F7F5] placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none"
              />
              {cropSearch && (
                <button
                  type="button"
                  onClick={() => setCropSearch('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg text-[#95A39B] hover:text-[#F4F7F5] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Popular Crop Grid */}
            {filteredPopularCrops.length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-[#0B0F0D] p-5 text-center space-y-3">
                <p className="text-sm text-[#A8B6AD]">{t.farmerDash.noCropMatchText}</p>
                <Button
                  type="button"
                  variant="secondary"
                  fullWidth
                  onClick={() => {
                    setSelectedCropId('other');
                    setCustomCropName(cropSearch.trim());
                    setFormError('');
                  }}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {t.farmerDash.useCustomCropBtn}: “{cropSearch.trim()}”
                  </span>
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {filteredPopularCrops.map((crop) => {
                  const isSelected = selectedCropId === crop.id;
                  return (
                    <button
                      key={crop.id}
                      type="button"
                      onClick={() => {
                        setSelectedCropId(crop.id);
                        setFormError('');
                      }}
                      aria-pressed={isSelected}
                      className={`group relative flex min-h-[68px] w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#22C55E] bg-[#16281D] text-[#F4F7F5]'
                          : 'border-white/12 bg-[#0A0E0C] text-[#D1DBD4] hover:border-[#22C55E]/45 hover:bg-[#101813]'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                          isSelected
                            ? 'bg-[#22C55E] text-[#050A06]'
                            : 'bg-[#152019] text-[#22C55E]'
                        }`}
                      >
                        <CropBadgeIcon cropId={crop.id} />
                      </span>
                      <span className="min-w-0 flex-1 text-sm sm:text-base font-semibold leading-snug break-words">
                        {crop.name[language]}
                      </span>
                      {isSelected && (
                        <Check
                          className="h-4 w-4 shrink-0 text-[#4ADE80]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Other Crop Option */}
            <div className="space-y-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  setSelectedCropId('other');
                  setFormError('');
                }}
                aria-pressed={selectedCropId === 'other'}
                className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                  selectedCropId === 'other'
                    ? 'border-[#22C55E] bg-[#16281D] text-[#F4F7F5]'
                    : 'border-white/12 bg-[#0A0E0C] text-[#D1DBD4] hover:border-[#22C55E]/45'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                      selectedCropId === 'other'
                        ? 'bg-[#22C55E] text-[#050A06]'
                        : 'bg-[#152019] text-[#22C55E]'
                    }`}
                  >
                    <Plus className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-semibold">
                      {t.farmerDash.otherCropLabel}
                    </p>
                    <p className="text-xs text-[#95A39B] truncate">
                      {t.farmerDash.otherCropDesc}
                    </p>
                  </div>
                </div>
                {selectedCropId === 'other' && (
                  <Check className="h-5 w-5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                )}
              </button>

              {selectedCropId === 'other' && (
                <div className="space-y-2">
                  <label
                    htmlFor="custom-crop-name"
                    className="block text-sm font-semibold text-[#D1DBD4]"
                  >
                    {t.farmerDash.otherCropInputLabel}
                  </label>
                  <input
                    id="custom-crop-name"
                    type="text"
                    value={customCropName}
                    onChange={(e) => {
                      setCustomCropName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder={t.farmerDash.otherCropPlaceholder}
                    className="h-12 w-full rounded-xl border border-[#22C55E]/60 bg-[#080A09] px-4 text-base text-[#F4F7F5] placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none"
                  />
                </div>
              )}
            </div>
          </div>

          {/* RIGHT SECTION (60% Width) — CROP DETAILS & PREVIEW */}
          <form
            onSubmit={handlePublish}
            noValidate
            className="min-w-0 rounded-2xl border border-white/10 bg-[#111513] p-5 sm:p-6 space-y-6"
          >
            <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
              {t.farmerDash.rightPanelTitle}
            </h3>

            {prefillNotice && (
              <FeedbackBanner
                tone="success"
                message={t.uxStates.prefillDraftBanner}
                onDismiss={() => setPrefillNotice(false)}
              />
            )}

            {formError && (
              <FeedbackBanner
                tone="error"
                message={formError}
                onDismiss={() => setFormError('')}
              />
            )}

            {/* Selected Crop Auto-Sync Banner + Grade Picker */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-[#22C55E]/35 bg-[#121D16] p-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#22C55E] text-[#050A06]">
                  <CropBadgeIcon cropId={selectedCropId} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#95A39B]">
                    {t.farmerDash.selectedCropLabel}
                  </p>
                  <p className="truncate font-display text-xl font-bold text-[#F4F7F5]">
                    {resolvedCropName[language]}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {(['Grade A', 'Grade B', 'FAQ'] as CropGrade[]).map((g) => {
                  const active = grade === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGrade(g)}
                      className={`min-h-[42px] rounded-lg border px-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'border-[#22C55E] bg-[#1B3324] text-[#4ADE80]'
                          : 'border-white/12 bg-[#080A09] text-[#A8B6AD] hover:text-[#F4F7F5]'
                      }`}
                    >
                      {g}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Unit Selector */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="sm:col-span-5 space-y-2">
                <label
                  htmlFor="sell-qty"
                  className="block text-sm font-semibold text-[#D1DBD4]"
                >
                  {t.farmerDash.quantityInputLabel}
                </label>
                <input
                  id="sell-qty"
                  type="number"
                  min={1}
                  step="any"
                  value={quantity}
                  onChange={(e) => {
                    setQuantity(e.target.value);
                    if (formError) setFormError('');
                  }}
                  className="h-12 w-full rounded-xl border border-white/15 bg-[#080A09] px-4 font-mono text-lg text-[#F4F7F5] focus:border-[#22C55E] focus:outline-none tabular-nums"
                />
              </div>

              <div className="sm:col-span-7 space-y-2">
                <span className="block text-sm font-semibold text-[#D1DBD4]">
                  {t.farmerDash.unitLabel}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'kg', label: t.farmerDash.unitKg },
                      { id: 'quintal', label: t.farmerDash.unitQuintal },
                      { id: 'tonne', label: t.farmerDash.unitTonne },
                    ] as Array<{ id: QuantityUnit; label: string }>
                  ).map((u) => {
                    const active = unit === u.id;
                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => setUnit(u.id)}
                        className={`min-h-[48px] rounded-xl border px-2 text-sm font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-[#22C55E] bg-[#16281D] text-[#4ADE80]'
                            : 'border-white/15 bg-[#080A09] text-[#B8C4BC] hover:border-white/30'
                        }`}
                      >
                        {u.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Expected Selling Price (Optional) */}
            <div className="space-y-2">
              <label
                htmlFor="sell-price"
                className="block text-sm font-semibold text-[#D1DBD4]"
              >
                {t.farmerDash.optionalPriceLabel}
              </label>
              <input
                id="sell-price"
                type="number"
                min={0}
                value={expectedPrice}
                onChange={(e) => setExpectedPrice(e.target.value)}
                placeholder={t.farmerDash.optionalPricePlaceholder}
                className="h-12 w-full rounded-xl border border-white/15 bg-[#080A09] px-4 font-mono text-base text-[#F4F7F5] placeholder:font-sans placeholder:text-sm placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none tabular-nums"
              />
            </div>

            {/* Manual Village & District (No GPS) */}
            <div className="space-y-2">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="sell-village"
                    className="block text-sm font-semibold text-[#D1DBD4]"
                  >
                    {t.farmerDash.villageLabel}
                  </label>
                  <input
                    id="sell-village"
                    type="text"
                    value={village}
                    onChange={(e) => {
                      setVillage(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder={t.farmerDash.villagePlaceholder}
                    className="h-12 w-full rounded-xl border border-white/15 bg-[#080A09] px-4 text-base text-[#F4F7F5] placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="sell-district"
                    className="block text-sm font-semibold text-[#D1DBD4]"
                  >
                    {t.farmerDash.districtLabel}
                  </label>
                  <input
                    id="sell-district"
                    type="text"
                    value={district}
                    onChange={(e) => {
                      setDistrict(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder={t.farmerDash.districtPlaceholder}
                    className="h-12 w-full rounded-xl border border-white/15 bg-[#080A09] px-4 text-base text-[#F4F7F5] placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none"
                  />
                </div>
              </div>
              <p className="flex items-center gap-1.5 text-xs text-[#95A39B]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#22C55E]" aria-hidden="true" />
                <span>{t.farmerDash.manualLocationNote}</span>
              </p>
            </div>

            {/* Optional Crop Photo Upload */}
            <div className="space-y-2">
              <span className="block text-sm font-semibold text-[#D1DBD4]">
                {t.farmerDash.photoUploadLabel}
              </span>

              <input
                ref={photoInputRef}
                id="sell-photo-upload"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoUpload}
                className="sr-only"
              />

              {photoPreviewUrl ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#22C55E]/35 bg-[#0B110D] p-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={photoPreviewUrl}
                      alt={resolvedCropName[language]}
                      className="h-16 w-20 shrink-0 rounded-lg object-cover border border-white/10"
                    />
                    <p className="truncate text-sm font-medium text-[#D1DBD4] max-w-[200px]">
                      {photoFileName || resolvedCropName[language]}
                    </p>
                  </div>
                  <Button type="button" variant="outline" onClick={clearPhoto}>
                    <X className="h-4 w-4" aria-hidden="true" />
                    <span>{t.farmerDash.photoRemoveBtn}</span>
                  </Button>
                </div>
              ) : (
                <label
                  htmlFor="sell-photo-upload"
                  className="flex min-h-[60px] w-full items-center justify-between gap-3 rounded-xl border border-dashed border-white/20 bg-[#0A0E0C] px-4 py-3 hover:border-[#22C55E]/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#152019] text-[#22C55E]">
                      <Upload className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F4F7F5]">
                        {t.farmerDash.photoUploadBtn}
                      </p>
                      <p className="text-xs text-[#95A39B]">
                        {t.farmerDash.photoUploadHint}
                      </p>
                    </div>
                  </div>
                </label>
              )}

              {photoError && <p className="text-xs text-[#FCA5A5]">{photoError}</p>}
            </div>

            {/* Simple Preview Before Publishing */}
            <div className="rounded-xl border border-[#22C55E]/30 bg-[#0B110D] p-4 space-y-3">
              <p className="text-xs font-semibold text-[#95A39B]">
                {t.farmerDash.previewTitle}
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <CropVisual
                    imageUrl={photoPreviewUrl}
                    illustrationKey={selectedPopularCrop?.illustrationKey || 'wheat'}
                    alt={resolvedCropName[language]}
                    className="h-16 w-20 shrink-0 rounded-xl"
                  />
                  <div className="min-w-0 space-y-1">
                    <p className="text-xs text-[#95A39B] truncate">
                      {grade} · {[village.trim(), district.trim()].filter(Boolean).join(', ') || '—'}
                    </p>
                    <h4 className="truncate font-display text-base sm:text-lg font-bold text-[#F4F7F5]">
                      {resolvedCropName[language]}
                    </h4>
                    <p className="font-mono text-sm text-[#A8B6AD] tabular-nums">
                      {safePositiveQty > 0 ? `${safePositiveQty} ${unitLabelText}` : `— ${unitLabelText}`}
                    </p>
                  </div>
                </div>

                <div className="sm:text-right shrink-0">
                  {safePricePerQuintal > 0 ? (
                    <>
                      <p className="font-mono text-lg font-bold text-[#22C55E] tabular-nums">
                        ₹{safePricePerQuintal.toLocaleString('en-IN')}
                      </p>
                      <p className="text-xs text-[#95A39B]">{t.common.perQuintal}</p>
                    </>
                  ) : (
                    <p className="text-sm font-semibold text-[#4ADE80]">
                      {t.farmerDash.openForOffersLabel}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Large, Clear Submit Listing Button */}
            <Button type="submit" size="lg" fullWidth className="min-h-[56px] text-base sm:text-lg">
              <Sprout className="h-5 w-5" aria-hidden="true" />
              <span>{t.farmerDash.submitListingBtn}</span>
            </Button>
          </form>
        </div>
      </section>

      {/* Main Split Below: My Harvest Listings + Buyer Offers & Quick Tools */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* My Harvest Listings */}
        <section className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-[#F4F7F5]">
              {t.farmerDash.myListingsTitle}
            </h2>
            <button
              type="button"
              onClick={() => navigate('marketplace')}
              className="text-sm font-semibold text-[#22C55E] hover:underline cursor-pointer"
            >
              {t.uxStates.viewMarketBtn}
            </button>
          </div>

          {farmerListings.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#111513] p-8 text-center space-y-3">
              <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
                {t.uxStates.noListingsTitle}
              </h3>
              <p className="text-sm text-[#A8B6AD]">{t.uxStates.noListingsDesc}</p>
            </div>
          ) : (
            <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#111513]">
              {farmerListings.map((crop) => (
                <div
                  key={crop.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5"
                >
                  <div className="flex items-center gap-4">
                    <CropVisual
                      imageUrl={crop.imageUrl}
                      illustrationKey={crop.illustrationKey}
                      alt={crop.name[language]}
                      className="h-18 w-22 shrink-0 rounded-xl"
                    />
                    <div className="space-y-1">
                      <p className="text-xs text-[#95A39B]">
                        {crop.variety} · {crop.grade} · {crop.village}, {crop.district}
                      </p>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#F4F7F5]">
                        {crop.name[language]}
                      </h3>
                      <p className="text-sm text-[#A8B6AD] font-mono tabular-nums">
                        {crop.quantityQuintals} {t.common.quintal}
                      </p>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    {crop.askingPricePerQuintal > 0 ? (
                      <>
                        <p className="font-mono text-lg font-bold text-[#22C55E] tabular-nums">
                          ₹{crop.askingPricePerQuintal.toLocaleString('en-IN')}
                        </p>
                        <p className="text-xs text-[#95A39B]">{t.common.perQuintal}</p>
                      </>
                    ) : (
                      <p className="text-sm font-semibold text-[#4ADE80]">
                        {t.farmerDash.openForOffersLabel}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Offers + Quick Guidance */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#F4F7F5]">
              {t.farmerDash.offersTitle}
            </h2>

            {offers.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#111513] p-8 text-center space-y-2">
                <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
                  {t.uxStates.noOffersTitle}
                </h3>
                <p className="text-sm text-[#A8B6AD]">{t.uxStates.noOffersDesc}</p>
              </div>
            ) : (
              <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#111513]">
                {offers.map((offer) => (
                  <div key={offer.id} className="p-5 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <p className="text-xs text-[#95A39B]">
                          {offer.buyerCompany} · {offer.requestedDate}
                        </p>
                        <h3 className="font-display text-base font-bold text-[#F4F7F5]">
                          {offer.cropTitle[language]}
                        </h3>
                        <p className="text-sm text-[#D1DBD4] font-mono tabular-nums">
                          {offer.quantityQuintals} {t.common.quintal} · ₹
                          {offer.offerPerQuintal.toLocaleString('en-IN')} {t.common.perQuintal}
                        </p>
                      </div>
                      <ConnectActionButton
                        compact
                        profile={resolveDirectoryProfile({
                          directoryProfiles,
                          name: offer.buyerName,
                          role: 'buyer',
                          location: offer.buyerCompany,
                        })}
                        onFeedback={(message, _tone, actionLabel, onAction) =>
                          setFeedback({ message, actionLabel, onAction })
                        }
                      />
                    </div>

                    {offer.status === 'pending' ? (
                      <div className="grid grid-cols-2 gap-3">
                        <Button
                          variant="primary"
                          onClick={() => handleOfferDecision(offer.id, 'accepted')}
                        >
                          {t.farmerDash.acceptBtn}
                        </Button>
                        <Button
                          variant="danger"
                          onClick={() => handleOfferDecision(offer.id, 'declined')}
                        >
                          {t.farmerDash.declineBtn}
                        </Button>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <StatusLabel
                          tone={offer.status === 'accepted' ? 'success' : 'danger'}
                          label={
                            offer.status === 'accepted'
                              ? t.farmerDash.acceptedStatus
                              : t.farmerDash.declinedStatus
                          }
                        />
                        {offer.status === 'accepted' && (
                          <button
                            type="button"
                            onClick={() => navigate('orders')}
                            className="text-sm font-semibold text-[#22C55E] hover:underline cursor-pointer"
                          >
                            {t.uxStates.viewOrderBtn}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111513] p-5 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
              {t.farmerDash.quickToolsTitle}
            </h3>
            <div className="grid grid-cols-1 gap-3">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => navigate('price-agent')}
              >
                <TrendingUp className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
                <span>{t.farmerDash.checkPriceBtn}</span>
              </Button>
              <Button
                variant="outline"
                fullWidth
                onClick={() => navigate('voice')}
              >
                <Mic className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
                <span>{t.farmerDash.openVoiceBtn}</span>
              </Button>
              <Button
                variant="outline"
                fullWidth
                onClick={() => navigate('connections')}
              >
                <Users className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
                <span>{t.connections.viewConnectionsBtn}</span>
              </Button>
            </div>
          </div>
        </aside>
      </div>

      {/* Buyer-Farmer Chat Requests & Chats Section */}
      {(() => {
        const farmerVisibleRequests = chatRequests.filter((req) =>
          req.isFirestore
            ? Boolean(firebaseUser && req.farmerUid === firebaseUser.uid)
            : true
        );
        const incomingPending = farmerVisibleRequests.filter(
          (r) => r.status === 'pending'
        );
        const otherChats = farmerVisibleRequests.filter(
          (r) => r.status !== 'pending'
        );

        return (
          <section className="rounded-2xl border border-white/10 bg-[#111513] p-5 sm:p-6 space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-bold text-[#F4F7F5]">
                  {t.buyerFarmerChat.farmerSectionTitle}
                </h2>
                <p className="text-sm text-[#A8B6AD]">
                  {t.buyerFarmerChat.farmerSectionSubtitle}
                </p>
              </div>
              <Button
                variant="secondary"
                onClick={() => {
                  setActiveChatId(null);
                  setIsChatsModalOpen(true);
                }}
              >
                <MessageSquare className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                <span>{t.buyerFarmerChat.chatsBtn}</span>
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Incoming Pending Chat Requests */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-[#D1DBD4]">
                  {t.buyerFarmerChat.incomingRequestsTitle}
                </h3>
                {incomingPending.length === 0 ? (
                  <div className="rounded-xl border border-white/10 bg-[#0A0E0C] p-5 text-sm text-[#95A39B]">
                    {t.buyerFarmerChat.noIncomingRequests}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {incomingPending.map((req) => (
                      <div
                        key={req.id}
                        className="rounded-xl border border-[#22C55E]/30 bg-[#0A0E0C] p-4 space-y-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="space-y-1 min-w-0">
                            <p className="text-xs font-semibold text-[#22C55E]">
                              {req.isFirestore
                                ? t.buyerFarmerChat.liveModeBadge
                                : t.buyerFarmerChat.demoModeBadge}
                            </p>
                            <h4 className="font-display text-base font-bold text-[#F4F7F5]">
                              {req.buyerName}
                            </h4>
                            <p className="text-sm text-[#D1DBD4]">
                              {req.cropName} · {req.quantityQuintals} {t.common.quintal}
                            </p>
                          </div>
                          <StatusLabel
                            tone="warning"
                            label={t.buyerFarmerChat.statusPendingLabel}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <Button
                            onClick={() => void respondToChatRequest(req.id, 'accepted')}
                          >
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>{t.buyerFarmerChat.acceptChatBtn}</span>
                          </Button>
                          <Button
                            variant="danger"
                            onClick={() => void respondToChatRequest(req.id, 'rejected')}
                          >
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            <span>{t.buyerFarmerChat.rejectChatBtn}</span>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Active & Previous Conversations */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-[#D1DBD4]">
                  {t.buyerFarmerChat.conversationsTitle}
                </h3>
                {otherChats.length === 0 ? (
                  <div className="rounded-xl border border-white/10 bg-[#0A0E0C] p-5 text-sm text-[#95A39B]">
                    {t.buyerFarmerChat.noConversations}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {otherChats.map((req) => (
                      <div
                        key={req.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0A0E0C] p-4"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-display text-base font-bold text-[#F4F7F5] truncate">
                              {req.buyerName}
                            </h4>
                            {req.farmerUnreadCount > 0 && req.status === 'accepted' && (
                              <span className="inline-flex min-h-[24px] items-center rounded-md bg-[#22C55E] px-2 text-xs font-bold text-[#05130A] tabular-nums">
                                {req.farmerUnreadCount} {t.buyerFarmerChat.unreadLabel}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#A8B6AD] truncate">
                            {req.cropName} · {req.quantityQuintals} {t.common.quintal}
                          </p>
                          {req.lastMessagePreview && (
                            <p className="text-xs text-[#95A39B] truncate">
                              “{req.lastMessagePreview}”
                            </p>
                          )}
                        </div>

                        {req.status === 'accepted' ? (
                          <Button
                            variant="secondary"
                            onClick={() => void openPrivateChat(req.id, 'farmer')}
                            className="shrink-0"
                          >
                            <MessageSquare className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                            <span>{t.buyerFarmerChat.openChatBtn}</span>
                          </Button>
                        ) : (
                          <StatusLabel
                            tone="danger"
                            label={t.buyerFarmerChat.statusRejectedLabel}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })()}
    </div>
  );
};
