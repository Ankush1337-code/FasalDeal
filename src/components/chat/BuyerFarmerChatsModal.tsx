import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Lock,
  MessageSquare,
  PackageCheck,
  Send,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';
import { FeedbackBanner } from '../common/FeedbackBanner';
import { StatusLabel } from '../common/StatusLabel';
import {
  BuyerFarmerChatRequest,
  CropGrade,
  DealDiscussionTopic,
} from '../../types';

export const BuyerFarmerChatsModal: React.FC = () => {
  const {
    t,
    firebaseUser,
    firebaseAuthError,
    clearFirebaseAuthError,
    signInWithGoogle,
    signOutGoogle,
    chatRequests,
    activeChatId,
    setActiveChatId,
    activeChatMessages,
    isChatsModalOpen,
    setIsChatsModalOpen,
    demoChatActor,
    setDemoChatActor,
    respondToChatRequest,
    openPrivateChat,
    sendChatMessage,
    proposeDealTerms,
    confirmDealTerms,
    createConfirmedOrderFromChat,
    openOrder,
    route,
  } = useApp();

  const [messageText, setMessageText] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<DealDiscussionTopic>('general');
  const [showDealPanel, setShowDealPanel] = useState(false);

  // Deal terms form state
  const [dealPrice, setDealPrice] = useState('');
  const [dealQty, setDealQty] = useState('');
  const [dealGrade, setDealGrade] = useState<CropGrade>('Grade A');
  const [dealTransport, setDealTransport] = useState('Farmer arranges pickup truck');
  const [dealDeliveryDate, setDealDeliveryDate] = useState('');
  const [dealPaymentTerms, setDealPaymentTerms] = useState('50% on loading, 50% on delivery');
  const [dealError, setDealError] = useState('');
  const [busyAction, setBusyAction] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const activeRequest: BuyerFarmerChatRequest | null = useMemo(
    () => chatRequests.find((r) => r.id === activeChatId) || null,
    [chatRequests, activeChatId]
  );

  // Determine viewer slot ('buyer' = slot1 / buyerUid, 'farmer' = slot2 / farmerUid) & display role
  const viewerSlot: 'buyer' | 'farmer' = useMemo(() => {
    if (activeRequest) {
      if (activeRequest.isFirestore && firebaseUser) {
        return activeRequest.farmerUid === firebaseUser.uid ? 'farmer' : 'buyer';
      }
      return demoChatActor;
    }
    return route === 'farmer' ? 'farmer' : demoChatActor;
  }, [activeRequest, firebaseUser, demoChatActor, route]);

  const isConnectionChat = activeRequest?.chatType === 'connection';

  const getRoleDisplayLabel = (role?: string) => {
    if (role === 'farmer') return t.common.roleFarmer;
    if (role === 'transport') return t.common.roleTransport;
    return t.common.roleBuyer;
  };

  // Sync deal form defaults whenever activeRequest or dealTerms changes
  useEffect(() => {
    if (!activeRequest) return;
    if (activeRequest.dealTerms) {
      setDealPrice(String(activeRequest.dealTerms.pricePerQuintal));
      setDealQty(String(activeRequest.dealTerms.quantityQuintals));
      setDealGrade(activeRequest.dealTerms.qualityGrade);
      setDealTransport(activeRequest.dealTerms.transportMode);
      setDealDeliveryDate(activeRequest.dealTerms.deliveryDate);
      setDealPaymentTerms(activeRequest.dealTerms.paymentTerms);
    } else {
      setDealPrice(
        String(
          activeRequest.askingPricePerQuintal > 0
            ? activeRequest.askingPricePerQuintal
            : 2200
        )
      );
      setDealQty(String(activeRequest.quantityQuintals));
      setDealGrade(activeRequest.grade);
      setDealTransport('Pickup truck via FasalDeal Partner');
      const nextWeek = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
      setDealDeliveryDate(nextWeek);
      setDealPaymentTerms('On weighbridge confirmation');
    }
    setDealError('');
  }, [activeRequest?.id, activeRequest?.dealTerms]);

  useEffect(() => {
    if (isChatsModalOpen && activeChatId) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isChatsModalOpen, activeChatId, activeChatMessages.length]);

  if (!isChatsModalOpen) return null;

  const topics: Array<{ id: DealDiscussionTopic; label: string; starter: string }> = [
    {
      id: 'price',
      label: t.buyerFarmerChat.topicPrice,
      starter: `${t.buyerFarmerChat.topicPrice}: `,
    },
    {
      id: 'quantity',
      label: t.buyerFarmerChat.topicQuantity,
      starter: `${t.buyerFarmerChat.topicQuantity}: `,
    },
    {
      id: 'quality',
      label: t.buyerFarmerChat.topicQuality,
      starter: `${t.buyerFarmerChat.topicQuality}: `,
    },
    {
      id: 'transport',
      label: t.buyerFarmerChat.topicTransport,
      starter: `${t.buyerFarmerChat.topicTransport}: `,
    },
    {
      id: 'delivery_date',
      label: t.buyerFarmerChat.topicDeliveryDate,
      starter: `${t.buyerFarmerChat.topicDeliveryDate}: `,
    },
    {
      id: 'payment_terms',
      label: t.buyerFarmerChat.topicPaymentTerms,
      starter: `${t.buyerFarmerChat.topicPaymentTerms}: `,
    },
  ];

  const handleTopicTap = (topic: { id: DealDiscussionTopic; starter: string }) => {
    setSelectedTopic(topic.id);
    if (!messageText.trim()) {
      setMessageText(topic.starter);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRequest || !messageText.trim() || busyAction) return;
    setBusyAction(true);
    try {
      await sendChatMessage(activeRequest.id, messageText, selectedTopic);
      setMessageText('');
      setSelectedTopic('general');
    } finally {
      setBusyAction(false);
    }
  };

  const handleProposeTerms = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRequest || busyAction) return;
    const price = Number(dealPrice);
    const qty = Number(dealQty);
    if (
      !Number.isFinite(price) ||
      price <= 0 ||
      !Number.isFinite(qty) ||
      qty <= 0 ||
      !dealTransport.trim() ||
      !dealDeliveryDate.trim() ||
      !dealPaymentTerms.trim()
    ) {
      setDealError(t.buyerFarmerChat.dealValidationError);
      return;
    }

    setDealError('');
    setBusyAction(true);
    try {
      await proposeDealTerms(activeRequest.id, {
        pricePerQuintal: Math.round(price),
        quantityQuintals: Math.round(qty),
        qualityGrade: dealGrade,
        transportMode: dealTransport.trim(),
        deliveryDate: dealDeliveryDate.trim(),
        paymentTerms: dealPaymentTerms.trim(),
      });
    } finally {
      setBusyAction(false);
    }
  };

  const handleConfirmTerms = async () => {
    if (!activeRequest || busyAction) return;
    setBusyAction(true);
    try {
      await confirmDealTerms(activeRequest.id);
    } finally {
      setBusyAction(false);
    }
  };

  const handleCreateOrder = async () => {
    if (!activeRequest || busyAction) return;
    setBusyAction(true);
    try {
      const orderId = await createConfirmedOrderFromChat(activeRequest.id);
      if (orderId) {
        setIsChatsModalOpen(false);
        openOrder(orderId);
      }
    } finally {
      setBusyAction(false);
    }
  };

  const getUnreadForRequest = (req: BuyerFarmerChatRequest): number => {
    if (req.isFirestore && firebaseUser) {
      return req.farmerUid === firebaseUser.uid
        ? req.farmerUnreadCount
        : req.buyerUnreadCount;
    }
    return demoChatActor === 'farmer'
      ? req.farmerUnreadCount
      : req.buyerUnreadCount;
  };

  const canCurrentUserActAsFarmer = (req: BuyerFarmerChatRequest): boolean => {
    if (req.isFirestore) {
      return Boolean(firebaseUser && firebaseUser.uid === req.farmerUid);
    }
    return demoChatActor === 'farmer' || route === 'farmer';
  };

  const existingTerms = activeRequest?.dealTerms;
  const bothConfirmed = Boolean(
    existingTerms?.buyerConfirmed && existingTerms?.farmerConfirmed
  );
  const currentUserAlreadyConfirmed = existingTerms
    ? viewerSlot === 'buyer'
      ? existingTerms.buyerConfirmed
      : existingTerms.farmerConfirmed
    : false;
  const otherPartyConfirmed = existingTerms
    ? viewerSlot === 'buyer'
      ? existingTerms.farmerConfirmed
      : existingTerms.buyerConfirmed
    : false;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="buyer-farmer-chats-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-4 backdrop-blur-sm"
    >
      <div className="flex h-[92dvh] sm:h-[86vh] w-full sm:max-w-2xl flex-col overflow-hidden rounded-t-3xl sm:rounded-2xl border border-white/15 bg-[#0E1310] text-[#F4F7F5] shadow-2xl">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#111714] px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            {activeRequest && (
              <button
                type="button"
                onClick={() => {
                  setActiveChatId(null);
                  setShowDealPanel(false);
                }}
                aria-label={t.buyerFarmerChat.backToListBtn}
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#080A09] text-[#D1DBD4] hover:border-[#22C55E] hover:text-[#F4F7F5] cursor-pointer"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
            <div className="min-w-0">
              <h2
                id="buyer-farmer-chats-title"
                className="truncate font-display text-lg sm:text-xl font-bold text-[#F4F7F5]"
              >
                {activeRequest
                  ? isConnectionChat
                    ? t.connections.directChatLabel
                    : activeRequest.cropName
                  : t.buyerFarmerChat.drawerTitle}
              </h2>
              <p className="truncate text-xs text-[#95A39B]">
                {activeRequest
                  ? isConnectionChat
                    ? `${viewerSlot === 'farmer' ? activeRequest.buyerName : activeRequest.farmerName} · ${activeRequest.locationLabel}`
                    : `${viewerSlot === 'farmer' ? activeRequest.buyerName : activeRequest.farmerName} · ${activeRequest.quantityQuintals} ${t.common.quintal}`
                  : t.buyerFarmerChat.drawerSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsChatsModalOpen(false)}
            aria-label="Close chats"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-white/12 bg-[#080A09] text-[#B8C4BC] hover:text-[#F4F7F5] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Cloud Auth & Mode Disclosure Strip */}
        <div className="border-b border-white/10 bg-[#0A0E0C] px-4 py-2.5 sm:px-6 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <ShieldCheck
                className={`h-4 w-4 shrink-0 ${
                  activeRequest?.isFirestore || firebaseUser
                    ? 'text-[#22C55E]'
                    : 'text-[#FBBF24]'
                }`}
                aria-hidden="true"
              />
              <span className="text-xs font-semibold text-[#D1DBD4] truncate">
                {activeRequest
                  ? activeRequest.isFirestore
                    ? t.buyerFarmerChat.liveModeBadge
                    : t.buyerFarmerChat.demoModeBadge
                  : firebaseUser
                  ? `${t.buyerFarmerChat.googleSignedInAs} ${firebaseUser.displayName || firebaseUser.email}`
                  : t.buyerFarmerChat.demoModeBadge}
              </span>
            </div>

            {firebaseUser ? (
              <button
                type="button"
                onClick={() => void signOutGoogle()}
                className="text-xs font-semibold text-[#95A39B] hover:text-[#F4F7F5] underline cursor-pointer"
              >
                {t.buyerFarmerChat.signOutFirebaseBtn}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#22C55E] px-3 py-1 text-xs font-semibold text-[#05130A] hover:bg-[#16A34A] cursor-pointer"
              >
                {t.buyerFarmerChat.googleSignInBtn}
              </button>
            )}
          </div>

          {/* Local Demo Actor Toggle ONLY when viewing/testing non-Firestore local preview */}
          {(!activeRequest || !activeRequest.isFirestore) && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#95A39B]">
              <p className="min-w-0 flex-1">{t.buyerFarmerChat.demoModeNote}</p>
              <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#111513] p-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setDemoChatActor('buyer')}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                    demoChatActor === 'buyer'
                      ? 'bg-[#22C55E] text-[#05130A]'
                      : 'text-[#A8B6AD]'
                  }`}
                >
                  {isConnectionChat && activeRequest
                    ? `${activeRequest.buyerName} (${getRoleDisplayLabel(activeRequest.buyerRole)})`
                    : t.common.roleBuyer}
                </button>
                <button
                  type="button"
                  onClick={() => setDemoChatActor('farmer')}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                    demoChatActor === 'farmer'
                      ? 'bg-[#22C55E] text-[#05130A]'
                      : 'text-[#A8B6AD]'
                  }`}
                >
                  {isConnectionChat && activeRequest
                    ? `${activeRequest.farmerName} (${getRoleDisplayLabel(activeRequest.farmerRole)})`
                    : t.common.roleFarmer}
                </button>
              </div>
            </div>
          )}

          {activeRequest?.isFirestore && (
            <p className="text-xs text-[#86EFAC] flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.buyerFarmerChat.liveModeNote}</span>
            </p>
          )}

          {firebaseAuthError && (
            <FeedbackBanner
              tone="error"
              message={firebaseAuthError}
              onDismiss={clearFirebaseAuthError}
            />
          )}
        </div>

        {/* BODY: EITHER CONVERSATIONS LIST OR ACTIVE PRIVATE CHAT */}
        {!activeRequest ? (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {chatRequests.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#111513] p-8 text-center space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#152219] text-[#22C55E]">
                  <MessageSquare className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="text-sm sm:text-base text-[#D1DBD4]">
                  {t.buyerFarmerChat.noConversations}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {chatRequests.map((req) => {
                  const unread = getUnreadForRequest(req);
                  const isFarmerActor = canCurrentUserActAsFarmer(req);
                  return (
                    <div
                      key={req.id}
                      className="rounded-2xl border border-white/10 bg-[#111513] p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold text-[#22C55E]">
                              {req.isFirestore
                                ? t.buyerFarmerChat.liveModeBadge
                                : t.buyerFarmerChat.demoModeBadge}
                            </span>
                            <span className="text-xs text-[#95A39B]">
                              · {req.updatedAtLabel}
                            </span>
                          </div>
                          <h3 className="font-display text-base sm:text-lg font-bold text-[#F4F7F5]">
                            {req.chatType === 'connection'
                              ? t.connections.directChatLabel
                              : `${req.cropName} · ${req.quantityQuintals} ${t.common.quintal}`}
                          </h3>
                          <p className="text-sm text-[#A8B6AD]">
                            {req.chatType === 'connection' ? (
                              <>
                                <strong className="text-[#F4F7F5]">{req.buyerName}</strong> ↔{' '}
                                <strong className="text-[#F4F7F5]">{req.farmerName}</strong>
                              </>
                            ) : (
                              <>
                                {t.orders.buyerLabel}: <strong className="text-[#F4F7F5]">{req.buyerName}</strong> ·{' '}
                                {t.orders.farmerLabel}: <strong className="text-[#F4F7F5]">{req.farmerName}</strong>
                              </>
                            )}
                          </p>
                          {req.lastMessagePreview && (
                            <p className="truncate text-xs text-[#95A39B] max-w-md">
                              “{req.lastMessagePreview}”
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {unread > 0 && req.status === 'accepted' && (
                            <span className="inline-flex min-h-[28px] items-center rounded-lg bg-[#22C55E] px-2.5 text-xs font-bold text-[#05130A] tabular-nums">
                              {unread} {t.buyerFarmerChat.unreadLabel}
                            </span>
                          )}
                          <StatusLabel
                            tone={
                              req.status === 'accepted'
                                ? 'success'
                                : req.status === 'rejected'
                                ? 'danger'
                                : 'warning'
                            }
                            label={
                              req.status === 'accepted'
                                ? t.buyerFarmerChat.statusAcceptedLabel
                                : req.status === 'rejected'
                                ? t.buyerFarmerChat.statusRejectedLabel
                                : t.buyerFarmerChat.statusPendingLabel
                            }
                          />
                        </div>
                      </div>

                      {req.status === 'pending' && isFarmerActor && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          <Button
                            size="md"
                            onClick={() => void respondToChatRequest(req.id, 'accepted')}
                            className="flex-1 min-w-[120px]"
                          >
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>{t.buyerFarmerChat.acceptChatBtn}</span>
                          </Button>
                          <Button
                            size="md"
                            variant="danger"
                            onClick={() => void respondToChatRequest(req.id, 'rejected')}
                            className="flex-1 min-w-[120px]"
                          >
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            <span>{t.buyerFarmerChat.rejectChatBtn}</span>
                          </Button>
                        </div>
                      )}

                      {req.status === 'accepted' && (
                        <Button
                          fullWidth
                          variant="secondary"
                          onClick={() => void openPrivateChat(req.id)}
                        >
                          <MessageSquare className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                          <span>{t.buyerFarmerChat.openChatBtn}</span>
                        </Button>
                      )}

                      {req.status === 'rejected' && (
                        <p className="text-xs text-[#FCA5A5]">
                          {t.buyerFarmerChat.rejectedNotice}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          /* ACTIVE PRIVATE CONVERSATION VIEW */
          <div className="flex flex-1 flex-col min-h-0">
            {/* Summary + Privacy + Deal Terms Toggle Bar */}
            <div className="border-b border-white/10 bg-[#111714] px-4 py-3 sm:px-6 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-[#95A39B] flex items-center gap-1.5 min-w-0">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-[#22C55E]" aria-hidden="true" />
                  <span className="truncate">{t.buyerFarmerChat.privacyNotice}</span>
                </p>

                {activeRequest.status === 'accepted' && !isConnectionChat && (
                  <button
                    type="button"
                    onClick={() => setShowDealPanel((p) => !p)}
                    className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      showDealPanel || bothConfirmed
                        ? 'border-[#22C55E] bg-[#16281D] text-[#4ADE80]'
                        : 'border-white/15 bg-[#080A09] text-[#F4F7F5] hover:border-[#22C55E]/60'
                    }`}
                  >
                    <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                    <span>{t.buyerFarmerChat.toggleDealBtn}</span>
                  </button>
                )}
              </div>

              {/* Confirmed Order Quick Banner if already created */}
              {existingTerms?.orderCreatedId && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#22C55E]/40 bg-[#13261A] px-3 py-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#86EFAC]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                    <span>{t.buyerFarmerChat.orderCreatedBanner}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsChatsModalOpen(false);
                      openOrder(existingTerms.orderCreatedId as string);
                    }}
                    className="text-xs font-bold text-[#22C55E] underline cursor-pointer"
                  >
                    {t.buyerFarmerChat.viewCreatedOrderBtn}
                  </button>
                </div>
              )}
            </div>

            {/* Pending or Rejected States */}
            {activeRequest.status === 'pending' && (
              <div className="flex-1 overflow-y-auto p-6 flex items-center justify-center">
                <div className="w-full max-w-md rounded-2xl border border-[#FBBF24]/30 bg-[#111513] p-6 text-center space-y-4">
                  <Clock className="mx-auto h-10 w-10 text-[#FBBF24]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
                    {t.buyerFarmerChat.statusPendingBtn}
                  </h3>
                  <p className="text-sm text-[#A8B6AD]">
                    {t.buyerFarmerChat.requestSentBanner}
                  </p>
                  {canCurrentUserActAsFarmer(activeRequest) && (
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <Button
                        onClick={() => void respondToChatRequest(activeRequest.id, 'accepted')}
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>{t.buyerFarmerChat.acceptChatBtn}</span>
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => void respondToChatRequest(activeRequest.id, 'rejected')}
                      >
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        <span>{t.buyerFarmerChat.rejectChatBtn}</span>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeRequest.status === 'rejected' && (
              <div className="flex-1 overflow-y-auto p-6 flex items-center justify-center">
                <div className="w-full max-w-md rounded-2xl border border-[#EF4444]/35 bg-[#1C1010] p-6 text-center space-y-3">
                  <XCircle className="mx-auto h-10 w-10 text-[#FCA5A5]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
                    {t.buyerFarmerChat.statusRejectedBtn}
                  </h3>
                  <p className="text-sm text-[#FCA5A5]">
                    {t.buyerFarmerChat.rejectedNotice}
                  </p>
                </div>
              </div>
            )}

            {/* Accepted Chat Body */}
            {activeRequest.status === 'accepted' && (
              <>
                {/* Optional Collapsible Deal Terms Agreement Drawer (listing chats only) */}
                {showDealPanel && !isConnectionChat && (
                  <div className="max-h-[55%] overflow-y-auto border-b border-[#22C55E]/30 bg-[#0B110D] p-4 sm:px-6 space-y-4">
                    <div className="space-y-1">
                      <h3 className="font-display text-base font-bold text-[#F4F7F5]">
                        {t.buyerFarmerChat.dealPanelTitle}
                      </h3>
                      <p className="text-xs text-[#A8B6AD]">
                        {t.buyerFarmerChat.dealPanelSubtitle}
                      </p>
                    </div>

                    {dealError && (
                      <FeedbackBanner
                        tone="error"
                        message={dealError}
                        onDismiss={() => setDealError('')}
                      />
                    )}

                    {/* Mutual Confirmation Status Pills */}
                    {existingTerms && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div
                          className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
                            existingTerms.buyerConfirmed
                              ? 'border-[#22C55E]/40 bg-[#14271B] text-[#86EFAC]'
                              : 'border-white/10 bg-[#111513] text-[#FBBF24]'
                          }`}
                        >
                          <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            {existingTerms.buyerConfirmed
                              ? t.buyerFarmerChat.buyerConfirmedLabel
                              : t.buyerFarmerChat.waitingBuyerConfirm}
                          </span>
                        </div>
                        <div
                          className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
                            existingTerms.farmerConfirmed
                              ? 'border-[#22C55E]/40 bg-[#14271B] text-[#86EFAC]'
                              : 'border-white/10 bg-[#111513] text-[#FBBF24]'
                          }`}
                        >
                          <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            {existingTerms.farmerConfirmed
                              ? t.buyerFarmerChat.farmerConfirmedLabel
                              : t.buyerFarmerChat.waitingFarmerConfirm}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Both Confirmed -> Create Confirmed Order CTA */}
                    {bothConfirmed && !existingTerms?.orderCreatedId && (
                      <div className="rounded-xl border border-[#22C55E]/50 bg-[#14291C] p-3.5 space-y-3">
                        <p className="text-xs sm:text-sm font-semibold text-[#86EFAC]">
                          {t.buyerFarmerChat.bothConfirmedNote}
                        </p>
                        <Button
                          fullWidth
                          size="lg"
                          disabled={busyAction}
                          onClick={() => void handleCreateOrder()}
                        >
                          <PackageCheck className="h-5 w-5" aria-hidden="true" />
                          <span>{t.buyerFarmerChat.createOrderBtn}</span>
                        </Button>
                      </div>
                    )}

                    {/* Confirm Other Party's Terms CTA */}
                    {existingTerms &&
                      !existingTerms.orderCreatedId &&
                      !currentUserAlreadyConfirmed &&
                      otherPartyConfirmed && (
                        <Button
                          fullWidth
                          size="lg"
                          disabled={busyAction}
                          onClick={() => void handleConfirmTerms()}
                        >
                          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                          <span>{t.buyerFarmerChat.confirmTermsBtn}</span>
                        </Button>
                      )}

                    {/* Editable Deal Terms Form (disabled once order created) */}
                    {!existingTerms?.orderCreatedId && (
                      <form onSubmit={handleProposeTerms} className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="space-y-1">
                            <label className="block text-xs font-semibold text-[#D1DBD4]">
                              {t.buyerFarmerChat.fieldPrice}
                            </label>
                            <input
                              type="number"
                              min={1}
                              value={dealPrice}
                              onChange={(e) => setDealPrice(e.target.value)}
                              className="h-11 w-full rounded-xl border border-white/15 bg-[#080A09] px-3 font-mono text-sm text-[#F4F7F5] focus:border-[#22C55E] focus:outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-xs font-semibold text-[#D1DBD4]">
                              {t.buyerFarmerChat.fieldQuantity}
                            </label>
                            <input
                              type="number"
                              min={1}
                              value={dealQty}
                              onChange={(e) => setDealQty(e.target.value)}
                              className="h-11 w-full rounded-xl border border-white/15 bg-[#080A09] px-3 font-mono text-sm text-[#F4F7F5] focus:border-[#22C55E] focus:outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-xs font-semibold text-[#D1DBD4]">
                              {t.buyerFarmerChat.fieldQuality}
                            </label>
                            <select
                              value={dealGrade}
                              onChange={(e) => setDealGrade(e.target.value as CropGrade)}
                              className="h-11 w-full rounded-xl border border-white/15 bg-[#080A09] px-3 text-sm text-[#F4F7F5] focus:border-[#22C55E] focus:outline-none"
                            >
                              <option value="Grade A">Grade A</option>
                              <option value="Grade B">Grade B</option>
                              <option value="FAQ">FAQ</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="block text-xs font-semibold text-[#D1DBD4]">
                              {t.buyerFarmerChat.fieldTransport}
                            </label>
                            <input
                              type="text"
                              value={dealTransport}
                              onChange={(e) => setDealTransport(e.target.value)}
                              className="h-11 w-full rounded-xl border border-white/15 bg-[#080A09] px-3 text-sm text-[#F4F7F5] focus:border-[#22C55E] focus:outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-xs font-semibold text-[#D1DBD4]">
                              {t.buyerFarmerChat.fieldDeliveryDate}
                            </label>
                            <input
                              type="date"
                              value={dealDeliveryDate}
                              onChange={(e) => setDealDeliveryDate(e.target.value)}
                              className="h-11 w-full rounded-xl border border-white/15 bg-[#080A09] px-3 text-sm text-[#F4F7F5] focus:border-[#22C55E] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-[#D1DBD4]">
                            {t.buyerFarmerChat.fieldPaymentTerms}
                          </label>
                          <input
                            type="text"
                            value={dealPaymentTerms}
                            onChange={(e) => setDealPaymentTerms(e.target.value)}
                            className="h-11 w-full rounded-xl border border-white/15 bg-[#080A09] px-3 text-sm text-[#F4F7F5] focus:border-[#22C55E] focus:outline-none"
                          />
                        </div>

                        <Button
                          type="submit"
                          variant="secondary"
                          fullWidth
                          disabled={busyAction}
                        >
                          {existingTerms
                            ? t.buyerFarmerChat.updateTermsBtn
                            : t.buyerFarmerChat.proposeTermsBtn}
                        </Button>
                      </form>
                    )}
                  </div>
                )}

                {/* Live / Session Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
                  {activeChatMessages.length === 0 ? (
                    <div className="rounded-xl border border-white/10 bg-[#111513] p-5 text-center text-sm text-[#A8B6AD]">
                      {t.buyerFarmerChat.noMessagesYet}
                    </div>
                  ) : (
                    activeChatMessages.map((msg) => {
                      const activeViewerUid =
                        activeRequest.isFirestore && firebaseUser
                          ? firebaseUser.uid
                          : viewerSlot === 'buyer'
                          ? activeRequest.buyerUid
                          : activeRequest.farmerUid;
                      const isMine = msg.senderUid === activeViewerUid;
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${
                            isMine ? 'items-end' : 'items-start'
                          }`}
                        >
                          <div
                            className={`max-w-[85%] rounded-2xl px-4 py-3 space-y-1 ${
                              isMine
                                ? 'bg-[#163120] border border-[#22C55E]/35 text-[#F4F7F5]'
                                : 'bg-[#151B18] border border-white/10 text-[#F4F7F5]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3 text-[11px] text-[#95A39B]">
                              <span className="font-semibold text-[#86EFAC]">
                                {msg.senderName} ({getRoleDisplayLabel(msg.senderRole)})
                              </span>
                              <span>{msg.timeLabel}</span>
                            </div>
                            <p className="text-sm sm:text-base leading-relaxed break-words">
                              {msg.text}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Deal Discussion Quick Topic Chips */}
                <div className="border-t border-white/10 bg-[#0A0E0C] px-4 pt-2.5 pb-2 space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#95A39B]">
                    {t.buyerFarmerChat.topicsTitle}
                  </p>
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {topics.map((topic) => (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => handleTopicTap(topic)}
                        className={`min-h-[34px] shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          selectedTopic === topic.id
                            ? 'border-[#22C55E] bg-[#16281D] text-[#4ADE80]'
                            : 'border-white/12 bg-[#111513] text-[#D1DBD4] hover:border-[#22C55E]/50'
                        }`}
                      >
                        {topic.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message Composer */}
                <form
                  onSubmit={handleSend}
                  className="border-t border-white/10 bg-[#111714] p-3 sm:px-6 flex items-center gap-2.5"
                >
                  <input
                    type="text"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder={t.buyerFarmerChat.messagePlaceholder}
                    aria-label={t.buyerFarmerChat.messagePlaceholder}
                    className="h-12 min-w-0 flex-1 rounded-xl border border-white/15 bg-[#080A09] px-4 text-sm sm:text-base text-[#F4F7F5] placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none"
                  />
                  <Button
                    type="submit"
                    size="md"
                    disabled={!messageText.trim() || busyAction}
                    className="shrink-0 min-w-[88px]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{t.buyerFarmerChat.sendMsgBtn}</span>
                  </Button>
                </form>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
