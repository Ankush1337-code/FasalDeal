import React, { useState } from 'react';
import { CheckCircle2, Circle, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { ConnectActionButton } from '../components/common/ConnectActionButton';
import { DemoNotice } from '../components/common/DemoNotice';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { StatusLabel } from '../components/common/StatusLabel';
import { resolveDirectoryProfile } from '../utils/profileLookup';

export const OrderTrackingPage: React.FC = () => {
  const {
    t,
    language,
    orders,
    selectedOrderId,
    setSelectedOrderId,
    advanceOrderMilestone,
    navigate,
    directoryProfiles,
  } = useApp();

  const [milestoneNotice, setMilestoneNotice] = useState<string | null>(null);

  if (orders.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-2xl border border-white/10 bg-[#111513] p-10 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold text-[#F4F7F5]">
            {t.orders.noOrdersTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#A8B6AD] max-w-md mx-auto">
            {t.orders.noOrdersDesc}
          </p>
          <Button onClick={() => navigate('marketplace')}>
            {t.nav.marketplace}
          </Button>
        </div>
      </div>
    );
  }

  const selectedOrder =
    orders.find((o) => o.id === selectedOrderId) || orders[0];

  const isDelivered = selectedOrder.currentStage === 'delivered';
  const estimatedValue =
    selectedOrder.quantityQuintals * selectedOrder.agreedRatePerQuintal;

  const handleAdvance = () => {
    advanceOrderMilestone(selectedOrder.id);
    setMilestoneNotice(t.orders.milestoneUpdatedMsg);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 pb-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F7F5]">
            {t.orders.title}
          </h1>
          <p className="text-sm sm:text-base text-[#A8B6AD]">
            {t.orders.subtitle}
          </p>
        </div>

        {/* Order Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <label
            htmlFor="order-select"
            className="text-sm font-medium text-[#95A39B] whitespace-nowrap"
          >
            {t.orders.selectOrderLabel}:
          </label>
          <select
            id="order-select"
            value={selectedOrder.id}
            onChange={(e) => {
              setSelectedOrderId(e.target.value);
              setMilestoneNotice(null);
            }}
            className="h-12 rounded-xl border border-white/15 bg-[#111513] px-4 font-mono text-sm font-semibold text-[#F4F7F5] focus:border-[#22C55E] focus:outline-none"
          >
            {orders.map((order) => (
              <option key={order.id} value={order.id}>
                {order.id} — {order.cropTitle[language]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <DemoNotice
        title={t.common.demoBannerTitle}
        body={t.orders.disclaimerNote}
      />

      {milestoneNotice && (
        <FeedbackBanner
          tone="success"
          message={milestoneNotice}
          onDismiss={() => setMilestoneNotice(null)}
        />
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Milestone Stepper */}
        <section className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#111513] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
            <div>
              <p className="font-mono text-xs text-[#95A39B]">
                {selectedOrder.id} · {selectedOrder.variety}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#F4F7F5]">
                {t.orders.milestonesTitle}
              </h2>
            </div>

            {isDelivered ? (
              <StatusLabel tone="success" label={t.orders.completedBadgeText} />
            ) : (
              <Button variant="secondary" onClick={handleAdvance}>
                {t.orders.advanceStageBtn}
              </Button>
            )}
          </div>

          <ol className="space-y-6">
            {selectedOrder.milestones.map((m, idx) => {
              const isLast = idx === selectedOrder.milestones.length - 1;
              return (
                <li key={m.stage} className="relative flex gap-4">
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-[13px] top-8 h-[calc(100%-8px)] w-0.5 ${
                        m.completed ? 'bg-[#22C55E]/60' : 'bg-white/10'
                      }`}
                    />
                  )}
                  <div className="relative z-10 mt-0.5 shrink-0">
                    {m.completed ? (
                      <CheckCircle2
                        className="h-7 w-7 text-[#22C55E] bg-[#111513]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="h-7 w-7 text-[#4D5A52] bg-[#111513]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="flex-1 space-y-1 pb-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3
                        className={`font-display text-base sm:text-lg font-bold ${
                          m.completed ? 'text-[#F4F7F5]' : 'text-[#8F9E95]'
                        }`}
                      >
                        {m.label[language]}
                      </h3>
                      <span
                        className={`text-xs font-medium ${
                          m.completed ? 'text-[#22C55E]' : 'text-[#6E7B73]'
                        }`}
                      >
                        {m.updatedLabel}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#A8B6AD]">
                      {m.note[language]}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Right: Order & Parties Summary */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#111513] p-6 space-y-5">
            <h2 className="font-display text-xl font-bold text-[#F4F7F5]">
              {selectedOrder.cropTitle[language]}
            </h2>

            <dl className="divide-y divide-white/8 text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#95A39B]">{t.orders.farmerLabel}</dt>
                <dd className="text-right font-medium text-[#F4F7F5] space-y-1.5">
                  <div>
                    {selectedOrder.farmerName}
                    <span className="block text-xs text-[#95A39B]">
                      {selectedOrder.originLocation}
                    </span>
                  </div>
                  <ConnectActionButton
                    compact
                    profile={resolveDirectoryProfile({
                      directoryProfiles,
                      name: selectedOrder.farmerName,
                      role: 'farmer',
                      location: selectedOrder.originLocation,
                    })}
                    onFeedback={(msg) => setMilestoneNotice(msg)}
                  />
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#95A39B]">{t.orders.buyerLabel}</dt>
                <dd className="text-right font-medium text-[#F4F7F5] space-y-1.5">
                  <div>
                    {selectedOrder.buyerName}
                    <span className="block text-xs text-[#95A39B]">
                      {selectedOrder.destinationLocation}
                    </span>
                  </div>
                  <ConnectActionButton
                    compact
                    profile={resolveDirectoryProfile({
                      directoryProfiles,
                      name: selectedOrder.buyerName,
                      role: 'buyer',
                      location: selectedOrder.destinationLocation,
                    })}
                    onFeedback={(msg) => setMilestoneNotice(msg)}
                  />
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#95A39B]">{t.orders.transportLabel}</dt>
                <dd className="text-right font-medium text-[#F4F7F5] space-y-1.5">
                  <div>
                    <span className="inline-flex items-center gap-1.5">
                      <Truck className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                      {selectedOrder.transportPartner}
                    </span>
                    <span className="block font-mono text-xs text-[#95A39B]">
                      {selectedOrder.vehicleLabel}
                    </span>
                  </div>
                  <ConnectActionButton
                    compact
                    profile={resolveDirectoryProfile({
                      directoryProfiles,
                      name: selectedOrder.transportPartner,
                      role: 'transport',
                      location: `${selectedOrder.originLocation} → ${selectedOrder.destinationLocation}`,
                      vehicleLabel: selectedOrder.vehicleLabel,
                    })}
                    onFeedback={(msg) => setMilestoneNotice(msg)}
                  />
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#95A39B]">{t.orders.quantityLabel}</dt>
                <dd className="font-mono font-semibold text-[#F4F7F5] tabular-nums">
                  {selectedOrder.quantityQuintals} {t.common.quintal}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#95A39B]">{t.orders.agreedRateLabel}</dt>
                <dd className="font-mono font-semibold text-[#F4F7F5] tabular-nums">
                  ₹{selectedOrder.agreedRatePerQuintal.toLocaleString('en-IN')}{' '}
                  {t.common.perQuintal}
                </dd>
              </div>
              <div className="flex justify-between gap-4 pt-4">
                <dt className="font-semibold text-[#D1DBD4]">
                  {t.orders.estimatedValueLabel}
                </dt>
                <dd className="font-mono text-xl font-bold text-[#22C55E] tabular-nums">
                  ₹{estimatedValue.toLocaleString('en-IN')}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111513] p-6 space-y-2">
            <h3 className="text-sm font-semibold text-[#D1DBD4]">
              {t.orders.paymentSummaryTitle}
            </h3>
            <p className="text-sm leading-relaxed text-[#A8B6AD]">
              {selectedOrder.settlementNote[language]}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
