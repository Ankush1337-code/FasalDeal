import React, { useState } from 'react';
import { ArrowRight, Check, Sprout, Store, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { UserRole } from '../types';

export const RegisterPage: React.FC = () => {
  const { t, navigate, signInDemo } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole>('farmer');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const roleOptions: {
    role: UserRole;
    title: string;
    desc: string;
    Icon: React.FC<{ className?: string }>;
  }[] = [
    {
      role: 'farmer',
      title: t.common.roleFarmer,
      desc: t.register.farmerOptionDesc,
      Icon: Sprout,
    },
    {
      role: 'buyer',
      title: t.common.roleBuyer,
      desc: t.register.buyerOptionDesc,
      Icon: Store,
    },
    {
      role: 'transport',
      title: t.common.roleTransport,
      desc: t.register.transportOptionDesc,
      Icon: Truck,
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || phone.replace(/\D/g, '').length < 10) {
      setError(t.login.validationError);
      return;
    }
    setError('');
    setIsLoading(true);
    window.setTimeout(() => {
      setIsLoading(false);
      signInDemo(selectedRole, {
        name: fullName.trim(),
        phone: phone.trim(),
        location: location.trim() || 'India',
        vehicleNumber:
          selectedRole === 'transport' ? vehicleNumber.trim() : undefined,
      });
    }, 200);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 pb-20">
      <div className="space-y-8 rounded-2xl border border-white/10 bg-[#111513] p-6 sm:p-10">
        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F7F5]">
            {t.register.title}
          </h1>
          <p className="text-sm sm:text-base text-[#A8B6AD]">
            {t.register.subtitle}
          </p>
        </div>

        {error && (
          <FeedbackBanner
            tone="error"
            message={error}
            onDismiss={() => setError('')}
          />
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-8">
          {/* Step 1: Role Selection */}
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#22C55E]">
              1. {t.register.step1Label}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {roleOptions.map(({ role, title, desc, Icon }) => {
                const active = selectedRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#22C55E] bg-[#16241B]'
                        : 'border-white/12 bg-[#0D110F] hover:border-white/30'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E2E24] text-[#22C55E]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        {active && (
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#22C55E] text-[#05130A]">
                            <Check className="h-4 w-4" aria-hidden="true" />
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
                        {title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#A8B6AD]">
                        {desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Details */}
          <div className="space-y-5 border-t border-white/10 pt-6">
            <h2 className="font-display text-lg font-semibold text-[#22C55E]">
              2. {t.register.step2Label}
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="reg-name"
                  className="block text-sm font-semibold text-[#D1DBD4]"
                >
                  {t.register.fullNameLabel}
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={t.register.fullNamePlaceholder}
                  className="h-13 w-full rounded-xl border border-white/15 bg-[#0A0D0B] px-4 text-base text-[#F4F7F5] placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="reg-phone"
                  className="block text-sm font-semibold text-[#D1DBD4]"
                >
                  {t.register.phoneLabel}
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  inputMode="numeric"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={t.register.phonePlaceholder}
                  className="h-13 w-full rounded-xl border border-white/15 bg-[#0A0D0B] px-4 text-base text-[#F4F7F5] placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none tabular-nums"
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label
                  htmlFor="reg-location"
                  className="block text-sm font-semibold text-[#D1DBD4]"
                >
                  {t.register.locationLabel}
                </label>
                <input
                  id="reg-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={t.register.locationPlaceholder}
                  className="h-13 w-full rounded-xl border border-white/15 bg-[#0A0D0B] px-4 text-base text-[#F4F7F5] placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none"
                />
              </div>

              {selectedRole === 'transport' && (
                <div className="space-y-2 sm:col-span-2">
                  <label
                    htmlFor="reg-vehicle"
                    className="block text-sm font-semibold text-[#D1DBD4]"
                  >
                    {t.register.vehicleLabel}
                  </label>
                  <input
                    id="reg-vehicle"
                    type="text"
                    value={vehicleNumber}
                    onChange={(e) => setVehicleNumber(e.target.value)}
                    placeholder={t.register.vehiclePlaceholder}
                    className="h-13 w-full rounded-xl border border-white/15 bg-[#0A0D0B] px-4 text-base text-[#F4F7F5] placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none"
                  />
                </div>
              )}
            </div>

            <Button type="submit" size="lg" fullWidth disabled={isLoading}>
              <span>{isLoading ? t.common.loadingLabel : t.register.createBtn}</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </form>

        <div className="border-t border-white/10 pt-5 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="text-[#A8B6AD]">{t.register.alreadyRegistered}</span>
          <button
            type="button"
            onClick={() => navigate('login')}
            className="font-semibold text-[#22C55E] hover:underline cursor-pointer"
          >
            {t.register.signInLink}
          </button>
        </div>
      </div>
    </div>
  );
};
