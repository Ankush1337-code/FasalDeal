import React, { useState } from 'react';
import {
  Check,
  Clock,
  Inbox,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
  Sprout,
  Store,
  Truck,
  Users,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { StatusLabel } from '../components/common/StatusLabel';
import { UserRole } from '../types';

export const ConnectionRequestsPage: React.FC = () => {
  const {
    t,
    currentActorUid,
    connectionRequests,
    firebaseUser,
    signInWithGoogle,
    respondToConnectionRequest,
    simulateDemoIncomingRequest,
    navigate,
  } = useApp();

  const [busyId, setBusyId] = useState<string | null>(null);
  const [banner, setBanner] = useState<{
    tone: 'success' | 'error';
    message: string;
    actionLabel?: string;
    onAction?: () => void;
  } | null>(null);

  const incomingRequests = connectionRequests.filter(
    (req) => req.receiverUid === currentActorUid && req.status === 'pending'
  );
  const sentRequests = connectionRequests.filter(
    (req) => req.senderUid === currentActorUid
  );

  const getRoleIcon = (role: UserRole) => {
    if (role === 'farmer') return Sprout;
    if (role === 'transport') return Truck;
    return Store;
  };

  const getRoleLabel = (role: UserRole) => {
    if (role === 'farmer') return t.common.roleFarmer;
    if (role === 'transport') return t.common.roleTransport;
    return t.common.roleBuyer;
  };

  const handleDecision = async (requestId: string, decision: 'accepted' | 'rejected') => {
    if (busyId) return;
    setBusyId(requestId);
    try {
      const ok = await respondToConnectionRequest(requestId, decision);
      if (ok) {
        setBanner({
          tone: 'success',
          message:
            decision === 'accepted'
              ? t.connections.acceptedSuccess
              : t.connections.rejectedSuccess,
          actionLabel: decision === 'accepted' ? t.connections.viewConnectionsBtn : undefined,
          onAction: decision === 'accepted' ? () => navigate('connections') : undefined,
        });
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleSimulateDemo = () => {
    const added = simulateDemoIncomingRequest();
    if (added) {
      setBanner({
        tone: 'success',
        message: t.connections.simulateIncomingBtn,
      });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 pb-20">
      {/* Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F7F5]">
            {t.connections.requestsPageTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#A8B6AD]">
            {t.connections.requestsPageSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => navigate('connections')}>
            <Users className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.connections.viewConnectionsBtn}</span>
          </Button>
        </div>
      </div>

      {/* Mode Clarity & Demo Single-Browser Preview Helper */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between rounded-2xl border border-white/10 bg-[#111513] px-5 py-4">
        <div className="flex items-start gap-3 min-w-0">
          <ShieldCheck
            className={`mt-0.5 h-5 w-5 shrink-0 ${
              firebaseUser ? 'text-[#22C55E]' : 'text-[#FBBF24]'
            }`}
            aria-hidden="true"
          />
          <div className="space-y-0.5 min-w-0">
            <p className="text-sm font-semibold text-[#F4F7F5]">
              {firebaseUser ? t.connections.liveCloudBadge : t.connections.demoPreviewBadge}
            </p>
            <p className="text-xs sm:text-sm text-[#A8B6AD]">
              {firebaseUser ? t.connections.liveCloudNote : t.connections.simulateIncomingDesc}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <Button variant="secondary" size="md" onClick={handleSimulateDemo}>
            <Sparkles className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
            <span>{t.connections.simulateIncomingBtn}</span>
          </Button>
          {!firebaseUser && (
            <Button size="md" onClick={() => void signInWithGoogle()}>
              {t.buyerFarmerChat.googleSignInBtn}
            </Button>
          )}
        </div>
      </div>

      {banner && (
        <FeedbackBanner
          tone={banner.tone}
          message={banner.message}
          actionLabel={banner.actionLabel}
          onAction={banner.onAction}
          onDismiss={() => setBanner(null)}
        />
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Incoming Requests */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#F4F7F5] flex items-center gap-2">
            <Inbox className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.connections.incomingTitle}</span>
            <span className="font-mono text-sm text-[#95A39B] tabular-nums">
              ({incomingRequests.length})
            </span>
          </h2>

          {incomingRequests.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#111513] p-8 text-center space-y-2">
              <h3 className="font-display text-base font-bold text-[#F4F7F5]">
                {t.connections.noIncomingTitle}
              </h3>
              <p className="text-sm text-[#A8B6AD]">{t.connections.noIncomingDesc}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {incomingRequests.map((req) => {
                const RoleIcon = getRoleIcon(req.senderRole);
                return (
                  <article
                    key={req.id}
                    className="rounded-2xl border border-[#22C55E]/35 bg-[#111513] p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#0A0E0C] px-2 py-0.5 text-xs font-semibold text-[#4ADE80]">
                            <RoleIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{getRoleLabel(req.senderRole)}</span>
                          </span>
                          <span className="text-xs text-[#95A39B]">
                            {req.isFirestore
                              ? t.connections.liveCloudBadge
                              : t.connections.demoPreviewBadge}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
                          {req.senderName}
                        </h3>
                        <p className="flex items-center gap-1.5 text-sm text-[#A8B6AD]">
                          <MapPin className="h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                          <span>{req.senderLocation}</span>
                        </p>
                      </div>

                      <StatusLabel
                        tone="warning"
                        label={t.connections.acceptRejectLabel}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <Button
                        disabled={busyId === req.id}
                        onClick={() => void handleDecision(req.id, 'accepted')}
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>{t.connections.acceptBtn}</span>
                      </Button>
                      <Button
                        variant="danger"
                        disabled={busyId === req.id}
                        onClick={() => void handleDecision(req.id, 'rejected')}
                      >
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        <span>{t.connections.rejectBtn}</span>
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Sent Requests */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#F4F7F5] flex items-center gap-2">
            <Send className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.connections.sentTitle}</span>
            <span className="font-mono text-sm text-[#95A39B] tabular-nums">
              ({sentRequests.length})
            </span>
          </h2>

          {sentRequests.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#111513] p-8 text-center space-y-2">
              <h3 className="font-display text-base font-bold text-[#F4F7F5]">
                {t.connections.noSentTitle}
              </h3>
              <p className="text-sm text-[#A8B6AD]">{t.connections.noSentDesc}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sentRequests.map((req) => {
                const RoleIcon = getRoleIcon(req.receiverRole);
                return (
                  <article
                    key={req.id}
                    className="rounded-2xl border border-white/10 bg-[#111513] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#0A0E0C] px-2 py-0.5 text-xs font-semibold text-[#4ADE80]">
                          <RoleIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{getRoleLabel(req.receiverRole)}</span>
                        </span>
                        <span className="text-xs text-[#95A39B]">
                          · {req.updatedAtLabel}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#F4F7F5] truncate">
                        {req.receiverName}
                      </h3>
                      <p className="flex items-center gap-1.5 text-sm text-[#A8B6AD]">
                        <MapPin className="h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                        <span className="truncate">{req.receiverLocation}</span>
                      </p>
                    </div>

                    <div className="shrink-0">
                      {req.status === 'pending' && (
                        <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#FBBF24]/40 bg-[#1F1A10] px-3 py-1.5 text-xs font-semibold text-[#FDE68A]">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.connections.requestSentBtn}</span>
                        </span>
                      )}
                      {req.status === 'accepted' && (
                        <StatusLabel
                          tone="success"
                          label={t.connections.connectedBtn}
                        />
                      )}
                      {req.status === 'rejected' && (
                        <StatusLabel
                          tone="danger"
                          label={t.connections.declinedBtn}
                        />
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
