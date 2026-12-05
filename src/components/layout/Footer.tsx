import React from 'react';
import { useApp } from '../../context/AppContext';
import { PageRoute } from '../../types';
import { BrandLogo } from '../common/BrandMark';

export const Footer: React.FC = () => {
  const { t, navigate } = useApp();

  const platformLinks: { route: PageRoute; label: string }[] = [
    { route: 'landing', label: t.nav.home },
    { route: 'marketplace', label: t.nav.marketplace },
    { route: 'connections', label: t.connections.viewConnectionsBtn },
    { route: 'connection-requests', label: t.connections.viewRequestsBtn },
    { route: 'price-agent', label: t.nav.priceAgent },
    { route: 'voice', label: t.nav.voice },
    { route: 'orders', label: t.nav.orders },
  ];

  const roleLinks: { route: PageRoute; label: string }[] = [
    { route: 'login', label: t.nav.signIn },
    { route: 'register', label: t.nav.register },
    { route: 'farmer', label: t.common.roleFarmer },
    { route: 'buyer', label: t.common.roleBuyer },
    { route: 'transport', label: t.common.roleTransport },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#060807] pb-20 md:pb-10 pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <div>
              <BrandLogo markClassName="h-9 w-9" textClassName="text-2xl" />
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A8B6AD]">
              {t.footer.tagline}
            </p>
            <p className="max-w-md text-xs leading-relaxed text-[#7F8D84]">
              {t.footer.disclaimer}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#F4F7F5]">
              {t.footer.linksTitle}
            </h3>
            <ul className="space-y-2">
              {platformLinks.map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => navigate(item.route)}
                    className="text-sm text-[#A8B6AD] hover:text-[#22C55E] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#F4F7F5]">
              {t.footer.rolesTitle}
            </h3>
            <ul className="space-y-2">
              {roleLinks.map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => navigate(item.route)}
                    className="text-sm text-[#A8B6AD] hover:text-[#22C55E] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/8 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#7F8D84]">
          <span>© {new Date().getFullYear()} FasalDeal</span>
          <span>English · हिन्दी · Hinglish</span>
        </div>
      </div>
    </footer>
  );
};
