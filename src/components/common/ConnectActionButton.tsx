import React, { useState } from 'react';
import { Check, CheckCircle2, Clock, MessageSquare, UserCheck, UserPlus, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DirectoryUserProfile } from '../../types';

interface ConnectActionButtonProps {
  profile: DirectoryUserProfile;
  compact?: boolean;
  showMessageOnConnected?: boolean;
  onFeedback?: (message: string, tone: 'success' | 'error', actionLabel?: string, onAction?: () => void) => void;
}

export const ConnectActionButton: React.FC<ConnectActionButtonProps> = ({
  profile,
  compact = false,
  showMessageOnConnected = false,
  onFeedback,
}) => {
  const {
    t,
    getConnectionState,
    sendConnectionRequest,
    respondToConnectionRequest,
    openConnectionChat,
    signInWithGoogle,
    navigate,
  } = useApp();

  const [busy, setBusy] = useState(false);
  const rel = getConnectionState(profile.uid);

  if (rel.status === 'self') {
    return null;
  }

  const sizeCls = compact
    ? 'min-h-[36px] px-3 py-1.5 text-xs rounded-lg'
    : 'min-h-[44px] px-4 py-2 text-sm rounded-xl';

  const handleConnect = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const result = await sendConnectionRequest(profile);
      if (result.outcome === 'created') {
        onFeedback?.(
          t.connections.requestSentSuccess,
          'success',
          t.connections.viewRequestsBtn,
          () => navigate('connection-requests')
        );
      } else if (result.outcome === 'auth_required') {
        onFeedback?.(
          t.connections.googleSignInRequired,
          'error',
          t.buyerFarmerChat.googleSignInBtn,
          () => void signInWithGoogle()
        );
      } else if (result.outcome === 'self') {
        onFeedback?.(t.connections.selfConnectBlocked, 'error');
      } else if (result.outcome === 'duplicate' || result.outcome === 'rejected_exists') {
        onFeedback?.(t.connections.duplicateBlocked, 'error');
      }
    } finally {
      setBusy(false);
    }
  };

  const handleDecision = async (decision: 'accepted' | 'rejected') => {
    if (busy || !rel.request) return;
    setBusy(true);
    try {
      const ok = await respondToConnectionRequest(rel.request.id, decision);
      if (ok) {
        onFeedback?.(
          decision === 'accepted'
            ? t.connections.acceptedSuccess
            : t.connections.rejectedSuccess,
          'success'
        );
      }
    } finally {
      setBusy(false);
    }
  };

  if (rel.status === 'connected' && rel.connection) {
    return (
      <div className="inline-flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 border border-[#22C55E]/40 bg-[#14261B] font-semibold text-[#4ADE80] whitespace-nowrap ${sizeCls}`}
        >
          <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.connections.connectedBtn}</span>
        </span>
        {showMessageOnConnected && (
          <button
            type="button"
            disabled={busy}
            onClick={() => void openConnectionChat(rel.connection!)}
            className={`inline-flex items-center gap-1.5 bg-[#22C55E] font-semibold text-[#05130A] hover:bg-[#16A34A] transition-colors whitespace-nowrap cursor-pointer ${sizeCls}`}
          >
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.connections.messageBtn}</span>
          </button>
        )}
      </div>
    );
  }

  if (rel.status === 'sent') {
    return (
      <button
        type="button"
        onClick={() => navigate('connection-requests')}
        className={`inline-flex items-center gap-1.5 border border-[#FBBF24]/40 bg-[#1F1A10] font-semibold text-[#FDE68A] hover:border-[#FBBF24]/70 transition-colors whitespace-nowrap cursor-pointer ${sizeCls}`}
      >
        <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t.connections.requestSentBtn}</span>
      </button>
    );
  }

  if (rel.status === 'incoming' && rel.request) {
    return (
      <div className="inline-flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          disabled={busy}
          onClick={() => void handleDecision('accepted')}
          className={`inline-flex items-center gap-1 bg-[#22C55E] font-semibold text-[#05130A] hover:bg-[#16A34A] transition-colors whitespace-nowrap cursor-pointer ${sizeCls}`}
        >
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.connections.acceptBtn}</span>
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => void handleDecision('rejected')}
          className={`inline-flex items-center gap-1 border border-[#EF4444]/40 bg-[#261212] font-semibold text-[#FCA5A5] hover:bg-[#3A1919] transition-colors whitespace-nowrap cursor-pointer ${sizeCls}`}
        >
          <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.connections.rejectBtn}</span>
        </button>
      </div>
    );
  }

  if (rel.status === 'rejected') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 border border-white/12 bg-[#141816] font-medium text-[#95A39B] whitespace-nowrap ${sizeCls}`}
      >
        <CheckCircle2 className="h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
        <span>{t.connections.declinedBtn}</span>
      </span>
    );
  }

  return (
    <button
      type="button"
      disabled={busy}
      onClick={() => void handleConnect()}
      className={`inline-flex items-center gap-1.5 border border-[#22C55E]/55 bg-[#122218] font-semibold text-[#4ADE80] hover:bg-[#22C55E] hover:text-[#05130A] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50 ${sizeCls}`}
    >
      <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{t.connections.connectBtn}</span>
    </button>
  );
};
