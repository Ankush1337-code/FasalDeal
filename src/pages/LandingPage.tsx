import React, { useState } from 'react';
import {
  ArrowRight,
  Mic,
  Sprout,
  Store,
  TrendingUp,
  Truck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { CropVisual } from '../components/common/CropVisual';
import { DemoNotice } from '../components/common/DemoNotice';

export const LandingPage: React.FC = () => {
  const { t, language, navigate, crops, openMarketplaceForCrop } = useApp();
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const featuredCrops = crops.slice(0, 3);

  const roleCards = [
    {
      role: 'farmer' as const,
      title: t.landing.farmerCardTitle,
      desc: t.landing.farmerCardDesc,
      cta: t.landing.farmerCardAction,
      Icon: Sprout,
    },
    {
      role: 'buyer' as const,
      title: t.landing.buyerCardTitle,
      desc: t.landing.buyerCardDesc,
      cta: t.landing.buyerCardAction,
      Icon: Store,
    },
    {
      role: 'transport' as const,
      title: t.landing.transportCardTitle,
      desc: t.landing.transportCardDesc,
      cta: t.landing.transportCardAction,
      Icon: Truck,
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* 1. Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#F4F7F5] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              {t.landing.heroTitle}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#B8C4BC] sm:text-lg">
              {t.landing.heroSubtitle}
            </p>

            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
              <Button
                size="lg"
                onClick={() => navigate('register')}
                fullWidth
              >
                <span>{t.landing.heroPrimaryCta}</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('marketplace')}
                fullWidth
              >
                <Store className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
                <span>{t.landing.heroSecondaryCta}</span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('price-agent')}
                fullWidth
              >
                <TrendingUp className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
                <span>{t.nav.priceAgent}</span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('voice')}
                fullWidth
              >
                <Mic className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
                <span>{t.landing.heroVoiceCta}</span>
              </Button>
            </div>

            <p className="text-xs sm:text-sm text-[#8F9E95] pt-1">
              {t.landing.trustLine}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-64 sm:h-80 lg:h-full min-h-[320px] overflow-hidden rounded-2xl border border-white/10 bg-[#111513]">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/hero_indian_harvest_1796449513946.jpg"
                  alt="Indian farmer inspecting healthy wheat harvest at sunrise"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#121D16] to-[#0B0E0C] p-8">
                  <Sprout className="h-20 w-20 text-[#22C55E]" aria-hidden="true" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A09]/75 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Clean 3-Step Workflow Strip below hero split */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 md:grid-cols-3 md:gap-8">
          <div className="space-y-1.5">
            <h2 className="font-display text-base font-semibold text-[#22C55E]">
              {t.landing.step1Title}
            </h2>
            <p className="text-sm leading-relaxed text-[#A8B6AD]">
              {t.landing.step1Desc}
            </p>
          </div>
          <div className="space-y-1.5">
            <h2 className="font-display text-base font-semibold text-[#22C55E]">
              {t.landing.step2Title}
            </h2>
            <p className="text-sm leading-relaxed text-[#A8B6AD]">
              {t.landing.step2Desc}
            </p>
          </div>
          <div className="space-y-1.5">
            <h2 className="font-display text-base font-semibold text-[#22C55E]">
              {t.landing.step3Title}
            </h2>
            <p className="text-sm leading-relaxed text-[#A8B6AD]">
              {t.landing.step3Desc}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Three Connected Roles */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-[#F4F7F5] sm:text-3xl">
            {t.landing.rolesTitle}
          </h2>
          <p className="text-base text-[#A8B6AD]">{t.landing.rolesSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {roleCards.map(({ role, title, desc, cta, Icon }) => (
            <div
              key={role}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111513] p-6 sm:p-7 transition-colors hover:border-[#22C55E]/40"
            >
              <div className="space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#19261E] text-[#22C55E]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#F4F7F5]">
                  {title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#A8B6AD]">
                  {desc}
                </p>
              </div>
              <div className="pt-6">
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={() => navigate(role)}
                >
                  <span>{cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Demonstration Crop Lots */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#F4F7F5] sm:text-3xl">
              {t.landing.featuredTitle}
            </h2>
            <p className="text-base text-[#A8B6AD]">
              {t.landing.featuredSubtitle}
            </p>
          </div>
          <Button variant="outline" onClick={() => navigate('marketplace')}>
            <span>{t.landing.browseMarketplaceCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredCrops.map((crop) => (
            <article
              key={crop.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111513] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#22C55E]/40"
            >
              <CropVisual
                imageUrl={crop.imageUrl}
                illustrationKey={crop.illustrationKey}
                alt={crop.name[language]}
                className="aspect-[4/3] w-full"
              />
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-[#95A39B]">
                    {crop.variety} · {crop.grade} · {crop.district}, {crop.state}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
                    {crop.name[language]}
                  </h3>
                  <p className="text-sm text-[#A8B6AD]">
                    {crop.farmerName} · {crop.harvestPeriod[language]}
                  </p>
                </div>

                <div className="space-y-3 border-t border-white/8 pt-4">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="font-mono text-lg font-semibold text-[#22C55E] tabular-nums">
                        ₹{crop.askingPricePerQuintal.toLocaleString('en-IN')}
                      </span>
                      <span className="ml-1 text-xs text-[#95A39B]">
                        {t.common.perQuintal}
                      </span>
                    </div>
                    <span className="font-mono text-sm font-medium text-[#D1DBD4] tabular-nums">
                      {crop.quantityQuintals} {t.common.quintal}
                    </span>
                  </div>
                  <Button
                    variant="secondary"
                    fullWidth
                    onClick={() => openMarketplaceForCrop(crop.id)}
                  >
                    {t.marketplace.makeOfferBtn}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Built-in Guidance Tools + Honest Demo Notice */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-[#F4F7F5] sm:text-3xl">
            {t.landing.toolsTitle}
          </h2>
          <p className="text-base text-[#A8B6AD]">{t.landing.toolsSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111513] p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#19261E] text-[#22C55E]">
                <TrendingUp className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#F4F7F5]">
                {t.landing.priceToolTitle}
              </h3>
              <p className="text-base leading-relaxed text-[#A8B6AD]">
                {t.landing.priceToolDesc}
              </p>
            </div>
            <div>
              <Button
                variant="primary"
                onClick={() => navigate('price-agent')}
              >
                <span>{t.landing.priceToolCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111513] p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#19261E] text-[#22C55E]">
                <Mic className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#F4F7F5]">
                {t.landing.voiceToolTitle}
              </h3>
              <p className="text-base leading-relaxed text-[#A8B6AD]">
                {t.landing.voiceToolDesc}
              </p>
            </div>
            <div>
              <Button
                variant="secondary"
                onClick={() => navigate('voice')}
              >
                <Mic className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                <span>{t.landing.voiceToolCta}</span>
              </Button>
            </div>
          </div>
        </div>

        <DemoNotice
          title={t.common.demoBannerTitle}
          body={t.common.demoBannerBody}
        />
      </section>
    </div>
  );
};
