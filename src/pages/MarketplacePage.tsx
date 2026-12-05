import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, MessageSquare, Mic, Search, TrendingUp, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { CropVisual } from '../components/common/CropVisual';
import { ConnectActionButton } from '../components/common/ConnectActionButton';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { resolveDirectoryProfile } from '../utils/profileLookup';
import { CropCategory, CropListing } from '../types';

export const MarketplacePage: React.FC = () => {
  const {
    t,
    language,
    crops,
    submitBuyerOffer,
    user,
    firebaseUser,
    signInWithGoogle,
    preselectedCropId,
    setPreselectedCropId,
    navigate,
    getRequestForListing,
    requestBuyerChat,
    openPrivateChat,
    setActiveChatId,
    setIsChatsModalOpen,
    totalUnreadChatCount,
    directoryProfiles,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CropCategory>('all');
  const [isFiltering, setIsFiltering] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState<CropListing | null>(null);

  const [offerQty, setOfferQty] = useState('20');
  const [offerPrice, setOfferPrice] = useState('2400');
  const [buyerName, setBuyerName] = useState(user?.name || 'Vikram Bansal');
  const [offerError, setOfferError] = useState('');
  const [offerSubmitted, setOfferSubmitted] = useState(false);
  const [chatBanner, setChatBanner] = useState<{
    tone: 'success' | 'error';
    message: string;
    actionLabel?: string;
    onAction?: () => void;
  } | null>(null);
  const [requestingCropId, setRequestingCropId] = useState<string | null>(null);

  const openOfferModal = (crop: CropListing) => {
    setSelectedCrop(crop);
    setOfferQty(String(Math.min(20, crop.quantityQuintals)));
    setOfferPrice(String(crop.askingPricePerQuintal));
    setOfferError('');
    setOfferSubmitted(false);
  };

  useEffect(() => {
    if (preselectedCropId) {
      const target = crops.find((c) => c.id === preselectedCropId);
      if (target) {
        openOfferModal(target);
      }
      setPreselectedCropId(null);
    }
  }, [preselectedCropId, crops, setPreselectedCropId]);

  const categories: { id: 'all' | CropCategory; label: string }[] = [
    { id: 'all', label: t.marketplace.allCategories },
    { id: 'grains', label: t.marketplace.grains },
    { id: 'pulses', label: t.marketplace.pulses },
    { id: 'oilseeds', label: t.marketplace.oilseeds },
    { id: 'vegetables', label: t.marketplace.vegetables },
  ];

  const handleCategoryChange = (cat: 'all' | CropCategory) => {
    setCategoryFilter(cat);
    setIsFiltering(true);
    window.setTimeout(() => setIsFiltering(false), 160);
  };

  const filteredCrops = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return crops.filter((crop) => {
      const matchesCat =
        categoryFilter === 'all' || crop.category === categoryFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        crop.name.en.toLowerCase().includes(q) ||
        crop.name.hi.toLowerCase().includes(q) ||
        crop.name.hinglish.toLowerCase().includes(q) ||
        crop.district.toLowerCase().includes(q) ||
        crop.state.toLowerCase().includes(q) ||
        crop.farmerName.toLowerCase().includes(q) ||
        crop.variety.toLowerCase().includes(q)
      );
    });
  }, [crops, categoryFilter, searchQuery]);

  const handleSubmitOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCrop) return;
    const parsedQty = Number(offerQty);
    const parsedPrice = Number(offerPrice);

    if (!Number.isFinite(parsedQty) || parsedQty < 1 || parsedQty > selectedCrop.quantityQuintals) {
      setOfferError(t.uxStates.offerQtyError);
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice < 100) {
      setOfferError(t.uxStates.offerPriceError);
      return;
    }

    setOfferError('');
    submitBuyerOffer({
      cropId: selectedCrop.id,
      cropTitle: selectedCrop.name,
      buyerName: buyerName.trim() || 'Demo Buyer',
      buyerCompany: `${buyerName.trim() || 'Demo Buyer'} · Direct`,
      quantityQuintals: parsedQty,
      offerPerQuintal: parsedPrice,
    });
    setOfferSubmitted(true);
  };

  const handleRequestChat = async (crop: CropListing) => {
    if (requestingCropId) return;
    setRequestingCropId(crop.id);
    try {
      const result = await requestBuyerChat(crop, buyerName);
      if (result.outcome === 'auth_required') {
        setChatBanner({
          tone: 'success',
          message: t.buyerFarmerChat.googleSignInBtn,
          actionLabel: t.buyerFarmerChat.googleSignInBtn,
          onAction: () => void signInWithGoogle(),
        });
      } else if (result.outcome === 'created') {
        setChatBanner({
          tone: 'success',
          message: t.buyerFarmerChat.requestSentBanner,
          actionLabel: t.buyerFarmerChat.chatsBtn,
          onAction: () => {
            if (result.requestId) setActiveChatId(result.requestId);
            setIsChatsModalOpen(true);
          },
        });
      } else if (result.outcome === 'duplicate' && result.requestId) {
        await openPrivateChat(result.requestId, 'buyer');
      }
    } finally {
      setRequestingCropId(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 pb-20">
      {/* Header + Easy Guidance Shortcuts */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F7F5]">
            {t.marketplace.title}
          </h1>
          <p className="text-sm sm:text-base text-[#A8B6AD]">
            {t.marketplace.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            variant="secondary"
            onClick={() => {
              setActiveChatId(null);
              setIsChatsModalOpen(true);
            }}
          >
            <MessageSquare className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.buyerFarmerChat.chatsBtn}</span>
            {totalUnreadChatCount > 0 && (
              <span className="ml-1 inline-flex min-w-[22px] items-center justify-center rounded-md bg-[#22C55E] px-1.5 py-0.5 text-xs font-bold text-[#05130A] tabular-nums">
                {totalUnreadChatCount}
              </span>
            )}
          </Button>
          <Button variant="secondary" onClick={() => navigate('price-agent')}>
            <TrendingUp className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.nav.priceAgent}</span>
          </Button>
          <Button variant="outline" onClick={() => navigate('voice')}>
            <Mic className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.nav.voice}</span>
          </Button>
        </div>
      </div>

      {chatBanner && (
        <FeedbackBanner
          tone={chatBanner.tone}
          message={chatBanner.message}
          actionLabel={chatBanner.actionLabel}
          onAction={chatBanner.onAction}
          onDismiss={() => setChatBanner(null)}
        />
      )}

      {/* Search & Segmented Category Filters */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#7F8D84]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.marketplace.searchPlaceholder}
            aria-label={t.marketplace.searchPlaceholder}
            className="h-12 w-full rounded-xl border border-white/15 bg-[#111513] pl-12 pr-4 text-base text-[#F4F7F5] placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none"
          />
        </div>

        <div
          role="tablist"
          aria-label="Crop Categories"
          className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-white/10 bg-[#111513] p-1"
        >
          {categories.map((cat) => {
            const active = categoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(cat.id)}
                className={`min-h-[42px] rounded-lg px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#22C55E] text-[#05130A] font-semibold'
                    : 'text-[#B8C4BC] hover:text-[#F4F7F5]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Crop Grid with Loading & Empty States */}
      {isFiltering ? (
        <LoadingSkeleton variant="cards" rows={3} />
      ) : filteredCrops.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#111513] p-10 text-center space-y-4">
          <h2 className="font-display text-xl font-bold text-[#F4F7F5]">
            {t.marketplace.emptyTitle}
          </h2>
          <p className="text-sm text-[#A8B6AD]">{t.marketplace.emptyDesc}</p>
          <Button
            variant="secondary"
            onClick={() => {
              setSearchQuery('');
              setCategoryFilter('all');
            }}
          >
            {t.marketplace.clearFiltersBtn}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCrops.map((crop) => (
            <article
              key={crop.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111513] transition-colors hover:border-[#22C55E]/40"
            >
              <CropVisual
                imageUrl={crop.imageUrl}
                illustrationKey={crop.illustrationKey}
                alt={crop.name[language]}
                className="aspect-[4/3] w-full"
              />

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-5">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-[#95A39B]">
                    {crop.variety} · {crop.grade} · {crop.district}, {crop.state}
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#F4F7F5]">
                    {crop.name[language]}
                  </h2>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                    <p className="text-sm text-[#A8B6AD] min-w-0">
                      {crop.farmerName} · {crop.harvestPeriod[language]}
                    </p>
                    <ConnectActionButton
                      compact
                      profile={resolveDirectoryProfile({
                        directoryProfiles,
                        uid: crop.farmerUid,
                        name: crop.farmerName,
                        role: 'farmer',
                        location: `${crop.district}, ${crop.state}`,
                      })}
                      onFeedback={(message, tone, actionLabel, onAction) =>
                        setChatBanner({ message, tone, actionLabel, onAction })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-4 border-t border-white/8 pt-4">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <p className="font-mono text-xl font-bold text-[#22C55E] tabular-nums">
                        ₹{crop.askingPricePerQuintal.toLocaleString('en-IN')}
                        <span className="ml-1 font-sans text-xs font-normal text-[#95A39B]">
                          {t.common.perQuintal}
                        </span>
                      </p>
                      <p className="text-xs text-[#7F8D84]">
                        {t.marketplace.askingRateNote}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#D1DBD4] tabular-nums">
                      {crop.quantityQuintals} {t.common.quintal}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <Button
                      fullWidth
                      onClick={() => openOfferModal(crop)}
                      className="flex-1 min-w-[130px]"
                    >
                      {t.marketplace.makeOfferBtn}
                    </Button>

                    {(() => {
                      const isOwnListing = Boolean(
                        crop.isFirestore &&
                          firebaseUser &&
                          crop.farmerUid === firebaseUser.uid
                      );
                      const existingReq = getRequestForListing(crop.id);

                      if (isOwnListing) {
                        return (
                          <Button
                            variant="outline"
                            disabled
                            className="flex-1 min-w-[140px]"
                          >
                            {t.buyerFarmerChat.ownListingBtn}
                          </Button>
                        );
                      }

                      if (existingReq?.status === 'accepted') {
                        return (
                          <Button
                            variant="secondary"
                            onClick={() => void openPrivateChat(existingReq.id, 'buyer')}
                            className="flex-1 min-w-[140px]"
                          >
                            <MessageSquare className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                            <span>{t.buyerFarmerChat.statusAcceptedBtn}</span>
                          </Button>
                        );
                      }

                      if (existingReq?.status === 'pending') {
                        return (
                          <Button
                            variant="outline"
                            onClick={() => void openPrivateChat(existingReq.id, 'buyer')}
                            className="flex-1 min-w-[140px] border-[#FBBF24]/40 text-[#FDE68A]"
                          >
                            {t.buyerFarmerChat.statusPendingBtn}
                          </Button>
                        );
                      }

                      if (existingReq?.status === 'rejected') {
                        return (
                          <Button
                            variant="outline"
                            onClick={() => void openPrivateChat(existingReq.id, 'buyer')}
                            className="flex-1 min-w-[140px] border-[#EF4444]/40 text-[#FCA5A5]"
                          >
                            {t.buyerFarmerChat.statusRejectedBtn}
                          </Button>
                        );
                      }

                      return (
                        <Button
                          variant="secondary"
                          disabled={requestingCropId === crop.id}
                          onClick={() => void handleRequestChat(crop)}
                          className="flex-1 min-w-[140px]"
                        >
                          <MessageSquare className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                          <span>{t.buyerFarmerChat.requestChatBtn}</span>
                        </Button>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Offer Submission Modal */}
      {selectedCrop && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="offer-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-4 backdrop-blur-sm"
        >
          <div className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl border border-white/15 bg-[#111513] p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <h2
                  id="offer-modal-title"
                  className="font-display text-xl font-bold text-[#F4F7F5]"
                >
                  {t.marketplace.modalTitle}
                </h2>
                <p className="text-sm text-[#22C55E]">
                  {selectedCrop.name[language]} · {selectedCrop.farmerName}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setSelectedCrop(null)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/10 text-[#B8C4BC] hover:text-[#F4F7F5] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {offerSubmitted ? (
              <div className="space-y-5 py-2">
                <div className="flex items-start gap-3 rounded-xl border border-[#22C55E]/35 bg-[#132218] p-4">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#22C55E]" aria-hidden="true" />
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-bold text-[#F4F7F5]">
                      {t.marketplace.offerSentTitle}
                    </h3>
                    <p className="text-sm text-[#B8C4BC]">
                      {t.marketplace.offerSentDesc}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Button
                    variant="secondary"
                    fullWidth
                    onClick={() => {
                      setSelectedCrop(null);
                      navigate('buyer');
                    }}
                  >
                    {t.common.roleBuyer}
                  </Button>
                  <Button fullWidth onClick={() => setSelectedCrop(null)}>
                    {t.common.closeBtn}
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitOffer} noValidate className="space-y-4">
                {offerError && (
                  <FeedbackBanner
                    tone="error"
                    message={offerError}
                    onDismiss={() => setOfferError('')}
                  />
                )}

                <div className="space-y-2">
                  <label htmlFor="offer-buyer" className="block text-sm font-semibold text-[#D1DBD4]">
                    {t.marketplace.buyerNameLabel}
                  </label>
                  <input
                    id="offer-buyer"
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="h-12 w-full rounded-xl border border-white/15 bg-[#080A09] px-4 text-base text-[#F4F7F5] focus:border-[#22C55E] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="offer-qty" className="block text-sm font-semibold text-[#D1DBD4]">
                      {t.marketplace.offerQtyLabel}
                    </label>
                    <input
                      id="offer-qty"
                      type="number"
                      min={1}
                      max={selectedCrop.quantityQuintals}
                      value={offerQty}
                      onChange={(e) => {
                        setOfferQty(e.target.value);
                        if (offerError) setOfferError('');
                      }}
                      className="h-12 w-full rounded-xl border border-white/15 bg-[#080A09] px-4 font-mono text-base text-[#F4F7F5] focus:border-[#22C55E] focus:outline-none tabular-nums"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="offer-rate" className="block text-sm font-semibold text-[#D1DBD4]">
                      {t.marketplace.offerPriceLabel}
                    </label>
                    <input
                      id="offer-rate"
                      type="number"
                      min={100}
                      value={offerPrice}
                      onChange={(e) => {
                        setOfferPrice(e.target.value);
                        if (offerError) setOfferError('');
                      }}
                      className="h-12 w-full rounded-xl border border-white/15 bg-[#080A09] px-4 font-mono text-base text-[#F4F7F5] focus:border-[#22C55E] focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <Button type="submit" fullWidth size="lg">
                    {t.marketplace.submitOfferBtn}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
