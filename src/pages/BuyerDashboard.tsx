import React, { useState } from 'react';
import { ArrowRight, MessageSquare, Mic, PackageCheck, Store, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { CropVisual } from '../components/common/CropVisual';
import { ConnectActionButton } from '../components/common/ConnectActionButton';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { StatusLabel } from '../components/common/StatusLabel';
import { resolveDirectoryProfile } from '../utils/profileLookup';
import { CropListing } from '../types';

export const BuyerDashboard: React.FC = () => {
  const {
    t,
    language,
    offers,
    crops,
    orders,
    firebaseUser,
    signInWithGoogle,
    navigate,
    openMarketplaceForCrop,
    getRequestForListing,
    requestBuyerChat,
    openPrivateChat,
    setActiveChatId,
    setIsChatsModalOpen,
    totalUnreadChatCount,
    directoryProfiles,
  } = useApp();

  const [chatBanner, setChatBanner] = useState<{
    tone: 'success' | 'error';
    message: string;
    actionLabel?: string;
    onAction?: () => void;
  } | null>(null);

  const handleRequestChat = async (crop: CropListing) => {
    const result = await requestBuyerChat(crop);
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
  };

  const totalRequestedVolume = offers.reduce(
    (sum, o) => sum + o.quantityQuintals,
    0
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F7F5]">
            {t.buyerDash.title}
          </h1>
          <p className="text-sm sm:text-base text-[#A8B6AD]">
            {t.buyerDash.subtitle}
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
          <Button onClick={() => navigate('marketplace')}>
            <Store className="h-5 w-5" aria-hidden="true" />
            <span>{t.buyerDash.exploreCta}</span>
          </Button>
          <Button variant="secondary" onClick={() => navigate('orders')}>
            <PackageCheck className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.buyerDash.trackOrdersCta}</span>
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

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#111513] p-5">
          <p className="text-sm text-[#95A39B]">{t.buyerDash.activeRequestsLabel}</p>
          <p className="mt-2 font-mono text-3xl font-bold text-[#F4F7F5] tabular-nums">
            {offers.length}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#111513] p-5">
          <p className="text-sm text-[#95A39B]">{t.buyerDash.committedVolumeLabel}</p>
          <p className="mt-2 font-mono text-3xl font-bold text-[#22C55E] tabular-nums">
            {totalRequestedVolume}{' '}
            <span className="text-base font-normal text-[#A8B6AD]">
              {t.common.quintal}
            </span>
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#111513] p-5">
          <p className="text-sm text-[#95A39B]">{t.buyerDash.confirmedOrdersLabel}</p>
          <p className="mt-2 font-mono text-3xl font-bold text-[#F4F7F5] tabular-nums">
            {orders.length}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Submitted Buyer Offers */}
        <section className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#F4F7F5]">
              {t.buyerDash.myOffersTitle}
            </h2>
            <button
              type="button"
              onClick={() => navigate('price-agent')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#22C55E] hover:underline cursor-pointer"
            >
              <TrendingUp className="h-4 w-4" aria-hidden="true" />
              <span>{t.buyerDash.priceGuideCta}</span>
            </button>
          </div>

          {offers.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#111513] p-8 text-center space-y-3">
              <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
                {t.buyerDash.noOffersTitle}
              </h3>
              <p className="text-sm text-[#A8B6AD]">{t.buyerDash.noOffersDesc}</p>
              <div className="pt-2">
                <Button onClick={() => navigate('marketplace')}>
                  {t.buyerDash.exploreCta}
                </Button>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#111513]">
              {offers.map((offer) => (
                <div
                  key={offer.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5"
                >
                  <div className="space-y-1">
                    <p className="text-xs text-[#95A39B]">{offer.requestedDate}</p>
                    <h3 className="font-display text-base font-bold text-[#F4F7F5]">
                      {offer.cropTitle[language]}
                    </h3>
                    <p className="text-sm text-[#A8B6AD] font-mono tabular-nums">
                      {offer.quantityQuintals} {t.common.quintal} · ₹
                      {offer.offerPerQuintal.toLocaleString('en-IN')}{' '}
                      {t.common.perQuintal}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <StatusLabel
                      tone={
                        offer.status === 'accepted'
                          ? 'success'
                          : offer.status === 'declined'
                          ? 'danger'
                          : 'warning'
                      }
                      label={
                        offer.status === 'accepted'
                          ? t.farmerDash.acceptedStatus
                          : offer.status === 'declined'
                          ? t.farmerDash.declinedStatus
                          : t.farmerDash.pendingStatus
                      }
                    />
                    {offer.status === 'accepted' && (
                      <button
                        type="button"
                        onClick={() => navigate('orders')}
                        className="text-xs font-semibold text-[#22C55E] hover:underline cursor-pointer"
                      >
                        {t.uxStates.viewOrderBtn}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Available Lots Preview */}
        <section className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#F4F7F5]">
              {t.buyerDash.recommendedTitle}
            </h2>
            <button
              type="button"
              onClick={() => navigate('marketplace')}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#22C55E] hover:underline cursor-pointer"
            >
              <span>{t.common.viewAll}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {crops.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#111513] p-8 text-center space-y-2">
              <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
                {t.marketplace.emptyTitle}
              </h3>
              <p className="text-sm text-[#A8B6AD]">{t.marketplace.emptyDesc}</p>
            </div>
          ) : (
            <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#111513]">
              {crops.slice(0, 4).map((crop) => {
                const isOwnListing = Boolean(
                  crop.isFirestore && firebaseUser && crop.farmerUid === firebaseUser.uid
                );
                const existingReq = getRequestForListing(crop.id);
                return (
                  <div
                    key={crop.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <CropVisual
                        imageUrl={crop.imageUrl}
                        illustrationKey={crop.illustrationKey}
                        alt={crop.name[language]}
                        className="h-16 w-20 shrink-0 rounded-xl"
                      />
                      <div className="min-w-0 space-y-0.5">
                        <p className="truncate text-xs text-[#95A39B]">
                          {crop.grade} · {crop.district}, {crop.state}
                        </p>
                        <h3 className="truncate font-display text-base font-bold text-[#F4F7F5]">
                          {crop.name[language]}
                        </h3>
                        <p className="font-mono text-sm text-[#22C55E] tabular-nums">
                          ₹{crop.askingPricePerQuintal.toLocaleString('en-IN')}{' '}
                          {t.common.perQuintal}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <span className="text-xs text-[#A8B6AD]">{crop.farmerName}</span>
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
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <Button
                        variant="secondary"
                        onClick={() => openMarketplaceForCrop(crop.id)}
                        className="shrink-0"
                      >
                        {t.buyerDash.sendInquiryBtn}
                      </Button>

                      {isOwnListing ? (
                        <Button variant="outline" disabled className="shrink-0">
                          {t.buyerFarmerChat.ownListingBtn}
                        </Button>
                      ) : existingReq?.status === 'accepted' ? (
                        <Button
                          onClick={() => void openPrivateChat(existingReq.id, 'buyer')}
                          className="shrink-0"
                        >
                          <MessageSquare className="h-4 w-4" aria-hidden="true" />
                          <span>{t.buyerFarmerChat.statusAcceptedBtn}</span>
                        </Button>
                      ) : existingReq?.status === 'pending' ? (
                        <Button
                          variant="outline"
                          onClick={() => void openPrivateChat(existingReq.id, 'buyer')}
                          className="shrink-0 border-[#FBBF24]/40 text-[#FDE68A]"
                        >
                          {t.buyerFarmerChat.statusPendingBtn}
                        </Button>
                      ) : existingReq?.status === 'rejected' ? (
                        <Button
                          variant="outline"
                          onClick={() => void openPrivateChat(existingReq.id, 'buyer')}
                          className="shrink-0 border-[#EF4444]/40 text-[#FCA5A5]"
                        >
                          {t.buyerFarmerChat.statusRejectedBtn}
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          onClick={() => void handleRequestChat(crop)}
                          className="shrink-0"
                        >
                          <MessageSquare className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                          <span>{t.buyerFarmerChat.requestChatBtn}</span>
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
