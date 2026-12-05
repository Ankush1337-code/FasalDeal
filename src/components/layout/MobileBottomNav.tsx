import React from 'react';
import { Home, Mic, PackageCheck, Store, TrendingUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PageRoute } from '../../types';

export const MobileBottomNav: React.FC = () => {
  const { route, navigate, t } = useApp();

  const items: {
    route: PageRoute;
    label: string;
    Icon: React.FC<{ className?: string }>;
  }[] = [
    { route: 'landing', label: t.nav.home, Icon: Home },
    { route: 'marketplace', label: t.nav.marketplace, Icon: Store },
    { route: 'price-agent', label: t.nav.priceAgent, Icon: TrendingUp },
    { route: 'voice', label: t.nav.voice, Icon: Mic },
    { route: 'orders', label: t.nav.orders, Icon: PackageCheck },
  ];

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-white/12 bg-[#0A0D0B]/95 backdrop-blur-md"
    >
      <div className="grid h-15 grid-cols-5 items-center">
        {items.map(({ route: target, label, Icon }) => {
          const active = route === target;
          return (
            <button
              key={target}
              type="button"
              onClick={() => navigate(target)}
              className={`flex min-h-[46px] flex-col items-center justify-center gap-0.5 px-1 transition-colors cursor-pointer ${
                active ? 'text-[#22C55E]' : 'text-[#A8B6AD] hover:text-[#F4F7F5]'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="max-w-full truncate text-[10px] font-semibold leading-tight">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
