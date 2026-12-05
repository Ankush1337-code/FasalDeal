import React, { useMemo, useState } from 'react';
import {
  MapPin,
  MessageSquare,
  Search,
  ShieldCheck,
  Sprout,
  Store,
  Trash2,
  Truck,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { ConnectActionButton } from '../components/common/ConnectActionButton';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { AcceptedConnection, UserRole } from '../types';

export const ConnectionsPage: React.FC = () => {
  const {
    t,
    currentActorUid,
    connections,
    directoryProfiles,
    pendingIncomingConnectionsCount,
    firebaseUser,
    signInWithGoogle,
    openConnectionChat,
    removeConnection,
    navigate,
  } = useApp();

  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [banner, setBanner] = useState<{
    tone: 'success' | 'error';
    message: string;
    actionLabel?: string;
    onAction?: () => void;
  } | null>(null);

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

  const getPeerFromConnection = (conn: AcceptedConnection) => {
    const isUser1 = conn.user1Uid === currentActorUid;
    return {
      uid: isUser1 ? conn.user2Uid : conn.user1Uid,
      name: isUser1 ? conn.user2Name : conn.user1Name,
      role: isUser1 ? conn.user2Role : conn.user1Role,
      location: isUser1 ? conn.user2Location : conn.user1Location,
    };
  };

  const filteredDirectory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return directoryProfiles.filter((profile) => {
      if (profile.uid === currentActorUid) return false;
      if (roleFilter !== 'all' && profile.role !== roleFilter) return false;
      if (!q) return true;
      return (
        profile.displayName.toLowerCase().includes(q) ||
        profile.location.toLowerCase().includes(q) ||
        (profile.specialty || '').toLowerCase().includes(q) ||
        (profile.vehicleLabel || '').toLowerCase().includes(q)
      );
    });
  }, [directoryProfiles, currentActorUid, roleFilter, searchQuery]);

  const handleRemove = async (connectionId: string) => {
    if (busyId) return;
    setBusyId(connectionId);
    try {
      const ok = await removeConnection(connectionId);
      setConfirmRemoveId(null);
      if (ok) {
        setBanner({
          tone: 'success',
          message: t.connections.removedSuccess,
        });
      }
    } finally {
      setBusyId(null);
    }
  };

  const filterTabs: Array<{ id: 'all' | UserRole; label: string }> = [
    { id: 'all', label: t.connections.filterAll },
    { id: 'farmer', label: t.connections.filterFarmers },
    { id: 'buyer', label: t.connections.filterBuyers },
    { id: 'transport', label: t.connections.filterTransport },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 pb-20">
      {/* Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F7F5]">
            {t.connections.pageTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#A8B6AD]">
            {t.connections.pageSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            variant="secondary"
            onClick={() => navigate('connection-requests')}
          >
            <UserPlus className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.connections.viewRequestsBtn}</span>
            {pendingIncomingConnectionsCount > 0 && (
              <span className="ml-1 inline-flex min-w-[22px] items-center justify-center rounded-md bg-[#22C55E] px-1.5 py-0.5 text-xs font-bold text-[#05130A] tabular-nums">
                {pendingIncomingConnectionsCount}
              </span>
            )}
          </Button>
          <Button variant="outline" onClick={() => navigate('marketplace')}>
            <Store className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.nav.marketplace}</span>
          </Button>
        </div>
      </div>

      {/* Mode Clarity Banner (Live Firebase vs Demo Session Preview) */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-white/10 bg-[#111513] px-5 py-4">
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
              {firebaseUser ? t.connections.liveCloudNote : t.connections.demoPreviewNote}
            </p>
          </div>
        </div>

        {!firebaseUser && (
          <Button size="md" onClick={() => void signInWithGoogle()} className="shrink-0">
            {t.buyerFarmerChat.googleSignInBtn}
          </Button>
        )}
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

      {/* Accepted Connections Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-[#F4F7F5] flex items-center gap-2.5">
            <UserCheck className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.connections.myConnectionsTitle}</span>
            <span className="font-mono text-sm font-semibold text-[#95A39B] tabular-nums">
              ({connections.length})
            </span>
          </h2>
        </div>

        {connections.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111513] p-8 sm:p-10 text-center space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#152219] text-[#22C55E]">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
              {t.connections.noConnectionsTitle}
            </h3>
            <p className="mx-auto max-w-lg text-sm text-[#A8B6AD]">
              {t.connections.noConnectionsDesc}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {connections.map((conn) => {
              const peer = getPeerFromConnection(conn);
              const RoleIcon = getRoleIcon(peer.role);
              const isConfirming = confirmRemoveId === conn.id;

              return (
                <article
                  key={conn.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#22C55E]/30 bg-[#111513] p-5 space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0A0E0C] px-2.5 py-1 text-xs font-semibold text-[#4ADE80]">
                        <RoleIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{getRoleLabel(peer.role)}</span>
                      </span>
                      <span className="text-[11px] font-medium text-[#95A39B]">
                        {conn.isFirestore
                          ? t.connections.liveCloudBadge
                          : t.connections.demoPreviewBadge}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
                        {peer.name}
                      </h3>
                      <p className="flex items-center gap-1.5 text-sm text-[#A8B6AD]">
                        <MapPin className="h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                        <span className="truncate">{peer.location}</span>
                      </p>
                    </div>
                  </div>

                  {isConfirming ? (
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                      <Button
                        variant="danger"
                        disabled={busyId === conn.id}
                        onClick={() => void handleRemove(conn.id)}
                      >
                        {t.connections.confirmRemoveBtn}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setConfirmRemoveId(null)}
                      >
                        {t.connections.cancelRemoveBtn}
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                      <Button
                        onClick={() => void openConnectionChat(conn)}
                        className="flex-1 min-w-[120px]"
                      >
                        <MessageSquare className="h-4 w-4" aria-hidden="true" />
                        <span>{t.connections.messageBtn}</span>
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setConfirmRemoveId(conn.id)}
                        className="shrink-0 border-white/15 text-[#FCA5A5] hover:border-[#EF4444]/60 hover:bg-[#261212]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                        <span>{t.connections.removeBtn}</span>
                      </Button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Discover Farmers, Buyers & Transport Partners */}
      <section className="space-y-5 pt-2 border-t border-white/10">
        <div className="space-y-1">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F4F7F5]">
            {t.connections.discoverTitle}
          </h2>
          <p className="text-sm text-[#A8B6AD]">
            {t.connections.discoverSubtitle}
          </p>
        </div>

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
            aria-label="Filter Network Roles"
            className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-white/10 bg-[#111513] p-1"
          >
            {filterTabs.map((tab) => {
              const active = roleFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRoleFilter(tab.id)}
                  className={`min-h-[42px] rounded-lg px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#22C55E] text-[#05130A] font-semibold'
                      : 'text-[#B8C4BC] hover:text-[#F4F7F5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredDirectory.map((profile) => {
            const RoleIcon = getRoleIcon(profile.role);
            return (
              <article
                key={profile.uid}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111513] p-5 space-y-4 hover:border-[#22C55E]/35 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0A0E0C] px-2.5 py-1 text-xs font-semibold text-[#4ADE80]">
                      <RoleIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{getRoleLabel(profile.role)}</span>
                    </span>
                    <span className="text-[11px] font-medium text-[#95A39B]">
                      {profile.isFirestore
                        ? t.connections.liveCloudBadge
                        : t.connections.demoPreviewBadge}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
                      {profile.displayName}
                    </h3>
                    <p className="flex items-center gap-1.5 text-sm text-[#A8B6AD]">
                      <MapPin className="h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                      <span className="truncate">{profile.location}</span>
                    </p>
                    {(profile.specialty || profile.vehicleLabel) && (
                      <p className="text-xs text-[#95A39B]">
                        {profile.vehicleLabel || profile.specialty}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-white/8">
                  <ConnectActionButton
                    profile={profile}
                    showMessageOnConnected
                    onFeedback={(message, tone, actionLabel, onAction) =>
                      setBanner({ message, tone, actionLabel, onAction })
                    }
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
