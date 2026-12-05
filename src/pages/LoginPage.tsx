import React, { useState } from 'react';
import { ArrowRight, Mic, Phone, Sprout, Store, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { UserRole } from '../types';

export const LoginPage: React.FC = () => {
  const { t, navigate, signInDemo } = useApp();
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [role, setRole] = useState<UserRole>('farmer');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError(t.login.validationError);
      return;
    }
    if (pin.trim().length > 0 && pin.trim().length < 4) {
      setError(t.uxStates.pinError);
      return;
    }
    setError('');
    setIsLoading(true);
    window.setTimeout(() => {
      setIsLoading(false);
      signInDemo(role, { phone });
    }, 200);
  };

  const roles: {
    id: UserRole;
    label: string;
    Icon: React.FC<{ className?: string }>;
  }[] = [
    { id: 'farmer', label: t.common.roleFarmer, Icon: Sprout },
    { id: 'buyer', label: t.common.roleBuyer, Icon: Store },
    { id: 'transport', label: t.common.roleTransport, Icon: Truck },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 pb-20">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Login Form */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#111513] p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F7F5]">
              {t.login.title}
            </h1>
            <p className="text-sm sm:text-base text-[#A8B6AD]">
              {t.login.subtitle}
            </p>
          </div>

          {error && (
            <FeedbackBanner
              tone="error"
              message={error}
              onDismiss={() => setError('')}
            />
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="login-role"
                className="block text-sm font-semibold text-[#D1DBD4]"
              >
                {t.login.roleLabel}
              </label>
              <div id="login-role" className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {roles.map(({ id, label, Icon }) => {
                  const active = role === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setRole(id)}
                      className={`flex min-h-[54px] flex-row sm:flex-col items-center justify-start sm:justify-center gap-2 sm:gap-1 rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#22C55E] bg-[#19281E] text-[#4ADE80]'
                          : 'border-white/12 bg-[#161B18] text-[#B8C4BC] hover:border-white/25'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate max-w-full">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="login-phone"
                className="block text-sm font-semibold text-[#D1DBD4]"
              >
                {t.login.phoneLabel}
              </label>
              <div className="relative">
                <Phone
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#7F8D84]"
                  aria-hidden="true"
                />
                <input
                  id="login-phone"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={t.login.phonePlaceholder}
                  className="h-13 w-full rounded-xl border border-white/15 bg-[#0A0D0B] pl-12 pr-4 text-base text-[#F4F7F5] placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none tabular-nums"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="login-pin"
                className="block text-sm font-semibold text-[#D1DBD4]"
              >
                {t.login.pinLabel}
              </label>
              <input
                id="login-pin"
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  if (error) setError('');
                }}
                placeholder={t.login.pinPlaceholder}
                className="h-13 w-full rounded-xl border border-white/15 bg-[#0A0D0B] px-4 text-base text-[#F4F7F5] placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none tabular-nums"
              />
            </div>

            <Button type="submit" size="lg" fullWidth disabled={isLoading}>
              <span>{isLoading ? t.common.loadingLabel : t.login.submitCta}</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </form>

          <div className="border-t border-white/10 pt-5 flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="text-[#A8B6AD]">{t.login.noAccountText}</span>
            <button
              type="button"
              onClick={() => navigate('register')}
              className="font-semibold text-[#22C55E] hover:underline cursor-pointer"
            >
              {t.login.createAccountLink}
            </button>
          </div>
        </div>

        {/* 1-Tap Quick Demo Access */}
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#111513] p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#F4F7F5]">
              {t.login.quickDemoTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#A8B6AD]">
              {t.login.quickDemoSubtitle}
            </p>

            <div className="space-y-3 pt-2">
              {roles.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => signInDemo(id)}
                  className="flex min-h-[56px] w-full items-center justify-between rounded-xl border border-white/12 bg-[#161C19] px-4 py-3 text-left transition-colors hover:border-[#22C55E] cursor-pointer"
                >
                  <span className="flex items-center gap-3 text-base font-semibold text-[#F4F7F5]">
                    <Icon className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
                    <span>{label}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 text-[#95A39B]" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          <Button
            variant="outline"
            fullWidth
            onClick={() => navigate('voice')}
          >
            <Mic className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.landing.heroVoiceCta}</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
