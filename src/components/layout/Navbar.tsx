import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  Check,
  Home,
  LayoutDashboard,
  Menu,
  Mic,
  PackageCheck,
  Sprout,
  Store,
  TrendingUp,
  Truck,
  UserPlus,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PageRoute } from '../../types';
import { BrandLogo } from '../common/BrandMark';

export const Navbar: React.FC = () => {
  const {
    t,
    route,
    navigate,
    user,
    signOut,
    notifications,
    unreadNotificationsCount,
    pendingIncomingConnectionsCount,
    connectionRequests,
    currentActorUid,
    respondToConnectionRequest,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [busyNotifId, setBusyNotifId] = useState<string | null>(null);
  const notifContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!notifOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        notifContainerRef.current &&
        !notifContainerRef.current.contains(e.target as Node)
      ) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [notifOpen]);

  const badgeCount = Math.max(unreadNotificationsCount, pendingIncomingConnectionsCount);

  const navItems: {
    route: PageRoute;
    label: string;
    Icon: React.FC<{ className?: string }>;
  }[] = [
    { route: 'marketplace', label: t.nav.marketplace, Icon: Store },
    { route: 'price-agent', label: t.nav.priceAgent, Icon: TrendingUp },
    { route: 'voice', label: t.nav.voice, Icon: Mic },
    { route: 'orders', label: t.nav.orders, Icon: PackageCheck },
    { route: 'connections', label: t.nav.connections, Icon: Users },
    {
      route: user ? user.role : 'farmer',
      label: t.nav.dashboards,
      Icon: LayoutDashboard,
    },
  ];

  const handleNav = (target: PageRoute) => {
    navigate(target);
    setMobileMenuOpen(false);
    setNotifOpen(false);
  };

  const handleNotifDecision = async (
    notifId: string,
    requestId: string,
    decision: 'accepted' | 'rejected'
  ) => {
    if (busyNotifId) return;
    setBusyNotifId(notifId);
    try {
      await respondToConnectionRequest(requestId, decision);
      await markNotificationRead(notifId);
    } finally {
      setBusyNotifId(null);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080A09]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Mark & Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('landing')}
          className="inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="FasalDeal"
        >
          <BrandLogo markClassName="h-8 w-8 sm:h-9 sm:w-9" textClassName="text-xl sm:text-2xl" />
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-[#A8B6AD]"
        >
          {navItems.map((item) => {
            const isDashboardGroup =
              item.label === t.nav.dashboards &&
              (route === 'farmer' || route === 'buyer' || route === 'transport');
            const isConnectionsGroup =
              item.route === 'connections' &&
              (route === 'connections' || route === 'connection-requests');
            const isActive = route === item.route || isDashboardGroup || isConnectionsGroup;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#22C55E] font-semibold'
                    : 'text-[#B8C4BC] hover:text-[#F4F7F5]'
                }`}
              >
                {item.label}
                {item.route === 'connections' && pendingIncomingConnectionsCount > 0 && (
                  <span className="ml-1.5 inline-flex min-w-[18px] items-center justify-center rounded-md bg-[#22C55E] px-1 text-[11px] font-bold text-[#05130A] tabular-nums">
                    {pendingIncomingConnectionsCount}
                  </span>
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#22C55E]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Notification Bell + Primary Action + Mobile Drawer */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Notification Bell & Dropdown */}
          <div ref={notifContainerRef} className="relative">
            <button
              type="button"
              aria-label={t.connections.notificationsTitle}
              aria-expanded={notifOpen}
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border border-white/12 bg-[#111513] text-[#F4F7F5] hover:border-[#22C55E]/60 transition-colors cursor-pointer"
            >
              <Bell className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
              {badgeCount > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex min-w-[18px] items-center justify-center rounded-md bg-[#22C55E] px-1 py-0.5 text-[10px] font-bold text-[#05130A] tabular-nums">
                  {badgeCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div
                role="dialog"
                aria-label={t.connections.notificationsTitle}
                className="fixed right-3 top-16 sm:absolute sm:right-0 sm:top-13 z-50 w-[min(92vw,370px)] rounded-2xl border border-white/15 bg-[#101512] shadow-2xl overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#141A16] px-4 py-3">
                  <h3 className="font-display text-sm font-bold text-[#F4F7F5]">
                    {t.connections.notificationsTitle}
                  </h3>
                  {unreadNotificationsCount > 0 && (
                    <button
                      type="button"
                      onClick={() => void markAllNotificationsRead()}
                      className="text-xs font-semibold text-[#22C55E] hover:underline cursor-pointer"
                    >
                      {t.connections.markAllReadBtn}
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-white/8">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-6 text-center text-xs sm:text-sm text-[#95A39B]">
                      {t.connections.noNotifications}
                    </div>
                  ) : (
                    notifications.slice(0, 12).map((notif) => {
                      const matchedReq = connectionRequests.find(
                        (r) => r.id === notif.relatedRequestId
                      );
                      const canRespond =
                        notif.type === 'connection_request' &&
                        matchedReq?.status === 'pending' &&
                        matchedReq.receiverUid === currentActorUid;

                      return (
                        <div
                          key={notif.id}
                          className={`px-4 py-3 space-y-2.5 ${
                            notif.read ? 'bg-[#101512]' : 'bg-[#142019]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs sm:text-sm text-[#E2EAE4] leading-snug">
                              <strong className="text-[#F4F7F5]">{notif.senderName}</strong>{' '}
                              {notif.type === 'connection_request'
                                ? t.connections.notifReqSuffix
                                : t.connections.notifAccSuffix}
                            </p>
                            <span className="shrink-0 text-[10px] text-[#95A39B]">
                              {notif.createdAtLabel}
                            </span>
                          </div>

                          {canRespond && matchedReq && (
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                type="button"
                                disabled={busyNotifId === notif.id}
                                onClick={() =>
                                  void handleNotifDecision(notif.id, matchedReq.id, 'accepted')
                                }
                                className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-lg bg-[#22C55E] px-2.5 text-xs font-bold text-[#05130A] hover:bg-[#16A34A] cursor-pointer"
                              >
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{t.connections.acceptBtn}</span>
                              </button>
                              <button
                                type="button"
                                disabled={busyNotifId === notif.id}
                                onClick={() =>
                                  void handleNotifDecision(notif.id, matchedReq.id, 'rejected')
                                }
                                className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-lg border border-[#EF4444]/40 bg-[#261212] px-2.5 text-xs font-bold text-[#FCA5A5] hover:bg-[#3A1919] cursor-pointer"
                              >
                                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{t.connections.rejectBtn}</span>
                              </button>
                            </div>
                          )}

                          {notif.type === 'connection_accepted' && (
                            <button
                              type="button"
                              onClick={() => {
                                void markNotificationRead(notif.id);
                                handleNav('connections');
                              }}
                              className="text-xs font-semibold text-[#22C55E] hover:underline cursor-pointer"
                            >
                              {t.connections.viewConnectionsBtn}
                            </button>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 border-t border-white/10 bg-[#0B0F0D] p-2.5">
                  <button
                    type="button"
                    onClick={() => handleNav('connection-requests')}
                    className="min-h-[38px] rounded-xl border border-white/12 bg-[#141A16] px-2 text-xs font-semibold text-[#F4F7F5] hover:border-[#22C55E]/50 cursor-pointer"
                  >
                    {t.connections.viewRequestsBtn}
                    {pendingIncomingConnectionsCount > 0
                      ? ` (${pendingIncomingConnectionsCount})`
                      : ''}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('connections')}
                    className="min-h-[38px] rounded-xl bg-[#22C55E] px-2 text-xs font-bold text-[#05130A] hover:bg-[#16A34A] cursor-pointer"
                  >
                    {t.connections.viewConnectionsBtn}
                  </button>
                </div>
              </div>
            )}
          </div>

          {user ? (
            <button
              type="button"
              onClick={() => handleNav(user.role)}
              className="hidden md:inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#22C55E] px-5 py-2 text-sm font-semibold text-[#05130A] hover:bg-[#16A34A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {user.name.split(' ')[0]}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleNav('login')}
              className="hidden md:inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#22C55E] px-5 py-2 text-sm font-semibold text-[#05130A] hover:bg-[#16A34A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.signIn}
            </button>
          )}

          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/12 bg-[#111513] text-[#F4F7F5] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0D110F] px-4 py-4 space-y-3">
          <div className="grid grid-cols-1 gap-2">
            <button
              type="button"
              onClick={() => handleNav('landing')}
              className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl px-4 text-left text-base font-medium ${
                route === 'landing'
                  ? 'bg-[#22C55E]/15 text-[#22C55E]'
                  : 'bg-[#131916] text-[#F4F7F5]'
              }`}
            >
              <Home className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.nav.home}</span>
            </button>
            {navItems.map(({ route: target, label, Icon }) => {
              const isDashboardGroup =
                label === t.nav.dashboards &&
                (route === 'farmer' || route === 'buyer' || route === 'transport');
              const active = route === target || isDashboardGroup;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleNav(target)}
                  className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl px-4 text-left text-base font-medium ${
                    active
                      ? 'bg-[#22C55E]/15 text-[#22C55E]'
                      : 'bg-[#131916] text-[#F4F7F5]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </span>
                  {target === 'connections' && pendingIncomingConnectionsCount > 0 && (
                    <span className="inline-flex min-w-[22px] items-center justify-center rounded-md bg-[#22C55E] px-1.5 py-0.5 text-xs font-bold text-[#05130A]">
                      {pendingIncomingConnectionsCount}
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('connection-requests')}
              className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl px-4 text-left text-base font-medium ${
                route === 'connection-requests'
                  ? 'bg-[#22C55E]/15 text-[#22C55E]'
                  : 'bg-[#131916] text-[#F4F7F5]'
              }`}
            >
              <span className="flex items-center gap-3">
                <UserPlus className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.connections.viewRequestsBtn}</span>
              </span>
              {pendingIncomingConnectionsCount > 0 && (
                <span className="inline-flex min-w-[22px] items-center justify-center rounded-md bg-[#22C55E] px-1.5 py-0.5 text-xs font-bold text-[#05130A]">
                  {pendingIncomingConnectionsCount}
                </span>
              )}
            </button>
          </div>
          <div className="grid grid-cols-1 gap-2 pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => handleNav('farmer')}
              className="flex min-h-[48px] items-center gap-3 rounded-xl border border-white/10 bg-[#131916] px-4 text-sm font-medium text-[#D1DBD4]"
            >
              <Sprout className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
              <span>{t.common.roleFarmer}</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('buyer')}
              className="flex min-h-[48px] items-center gap-3 rounded-xl border border-white/10 bg-[#131916] px-4 text-sm font-medium text-[#D1DBD4]"
            >
              <Store className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
              <span>{t.common.roleBuyer}</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('transport')}
              className="flex min-h-[48px] items-center gap-3 rounded-xl border border-white/10 bg-[#131916] px-4 text-sm font-medium text-[#D1DBD4]"
            >
              <Truck className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
              <span>{t.common.roleTransport}</span>
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => handleNav('login')}
              className="min-h-[48px] rounded-xl border border-white/15 bg-[#131916] px-3 text-sm font-semibold text-[#F4F7F5]"
            >
              {t.nav.signIn}
            </button>
            {user ? (
              <button
                type="button"
                onClick={() => {
                  signOut();
                  setMobileMenuOpen(false);
                }}
                className="min-h-[48px] rounded-xl border border-[#EF4444]/30 bg-[#2A1414] px-3 text-sm font-semibold text-[#FCA5A5]"
              >
                {t.nav.signOut}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNav('register')}
                className="min-h-[48px] rounded-xl bg-[#22C55E] px-3 text-sm font-semibold text-[#05130A]"
              >
                {t.nav.register}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
