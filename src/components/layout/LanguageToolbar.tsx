import React from 'react';
import { Globe, Sprout, Store, Truck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Language, UserRole } from '../../types';

export const LanguageToolbar: React.FC = () => {
  const { language, setLanguage, t, user, signInDemo, signOut, navigate, route } =
    useApp();

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: t.common.english },
    { code: 'hi', label: t.common.hindi },
    { code: 'hinglish', label: t.common.hinglish },
  ];

  const roles: {
    role: UserRole;
    label: string;
    Icon: React.FC<{ className?: string }>;
  }[] = [
    { role: 'farmer', label: t.common.roleFarmer, Icon: Sprout },
    { role: 'buyer', label: t.common.roleBuyer, Icon: Store },
    { role: 'transport', label: t.common.roleTransport, Icon: Truck },
  ];

  return (
    <div className="border-b border-white/8 bg-[#0C0F0E]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Language Switcher */}
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#95A39B]">
            <Globe className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
            <span className="hidden sm:inline">{t.common.languageLabel}:</span>
          </span>
          <div
            role="group"
            aria-label={t.common.languageLabel}
            className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#121714] p-1"
          >
            {languages.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#22C55E] text-[#05130A] font-semibold'
                      : 'text-[#B8C4BC] hover:text-[#F4F7F5]'
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Role Quick-Preview / Account Context */}
        <div className="flex flex-wrap items-center gap-2">
          {user && (
            <span className="text-xs sm:text-sm text-[#B8C4BC] mr-1">
              {t.common.demoModeActive}{' '}
              <strong className="text-[#F4F7F5]">{user.name}</strong>
            </span>
          )}

          <div className="flex flex-wrap items-center gap-1.5">
            {roles.map(({ role, label, Icon }) => {
              const active = route === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => (user ? signInDemo(role) : navigate(role))}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#22C55E]/55 bg-[#19281E] text-[#4ADE80]'
                      : 'border-white/10 bg-[#121714] text-[#B8C4BC] hover:border-[#22C55E]/35 hover:text-[#F4F7F5]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {user ? (
            <button
              type="button"
              onClick={signOut}
              className="min-h-[38px] rounded-lg border border-[#EF4444]/25 px-3 py-1 text-xs font-medium text-[#FCA5A5] hover:bg-white/5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.signOut}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('register')}
              className="hidden sm:inline-flex min-h-[38px] items-center rounded-lg border border-[#22C55E]/35 bg-[#121F16] px-3 py-1 text-xs font-semibold text-[#4ADE80] hover:bg-[#192D20] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.register}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
