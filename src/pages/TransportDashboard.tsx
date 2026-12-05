import React, { useState } from 'react';
import { MapPin, Mic, PackageCheck, Truck, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { ConnectActionButton } from '../components/common/ConnectActionButton';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { StatusLabel } from '../components/common/StatusLabel';

export const TransportDashboard: React.FC = () => {
  const {
    t,
    language,
    transportJobs,
    updateTransportJobStatus,
    navigate,
    openOrder,
    directoryProfiles,
    currentActorUid,
  } = useApp();

  const [feedback, setFeedback] = useState<{
    message: string;
    orderId: string;
  } | null>(null);

  const openJobs = transportJobs.filter((j) => j.status === 'open');
  const assignedJobs = transportJobs.filter((j) => j.status !== 'open');
  const activeCount = transportJobs.filter(
    (j) => j.status === 'accepted' || j.status === 'picked_up'
  ).length;
  const completedCount = transportJobs.filter(
    (j) => j.status === 'delivered'
  ).length;

  const handleJobUpdate = (
    jobId: string,
    orderId: string,
    status: (typeof transportJobs)[number]['status']
  ) => {
    updateTransportJobStatus(jobId, status);
    setFeedback({
      message: t.uxStates.transportUpdatedMsg,
      orderId,
    });
  };

  const getStatusLabel = (status: (typeof transportJobs)[number]['status']) => {
    switch (status) {
      case 'open':
        return <StatusLabel tone="warning" label={t.transportDash.statusOpen} />;
      case 'accepted':
        return <StatusLabel tone="neutral" label={t.transportDash.statusAccepted} />;
      case 'picked_up':
        return <StatusLabel tone="warning" label={t.transportDash.statusPickedUp} />;
      case 'delivered':
        return <StatusLabel tone="success" label={t.transportDash.statusDelivered} />;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 pb-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F7F5]">
            {t.transportDash.title}
          </h1>
          <p className="text-sm sm:text-base text-[#A8B6AD]">
            {t.transportDash.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => navigate('connections')}>
            <Users className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.connections.viewConnectionsBtn}</span>
          </Button>
          <Button variant="secondary" onClick={() => navigate('orders')}>
            <PackageCheck className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.nav.orders}</span>
          </Button>
          <Button variant="outline" onClick={() => navigate('voice')}>
            <Mic className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>{t.nav.voice}</span>
          </Button>
        </div>
      </div>

      {feedback && (
        <FeedbackBanner
          tone="success"
          message={feedback.message}
          actionLabel={t.uxStates.viewOrderBtn}
          onAction={() => openOrder(feedback.orderId)}
          onDismiss={() => setFeedback(null)}
        />
      )}

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#111513] p-5">
          <p className="text-sm text-[#95A39B]">{t.transportDash.openJobsLabel}</p>
          <p className="mt-2 font-mono text-3xl font-bold text-[#22C55E] tabular-nums">
            {openJobs.length}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#111513] p-5">
          <p className="text-sm text-[#95A39B]">{t.transportDash.activeTripsLabel}</p>
          <p className="mt-2 font-mono text-3xl font-bold text-[#F4F7F5] tabular-nums">
            {activeCount}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#111513] p-5">
          <p className="text-sm text-[#95A39B]">{t.transportDash.completedTripsLabel}</p>
          <p className="mt-2 font-mono text-3xl font-bold text-[#F4F7F5] tabular-nums">
            {completedCount}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Open Pickup Requests */}
        <section className="lg:col-span-6 space-y-4 min-w-0">
          <h2 className="font-display text-xl font-bold text-[#F4F7F5]">
            {t.transportDash.availableLoadsTitle}
          </h2>

          {openJobs.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#111513] p-8 text-center text-sm text-[#A8B6AD] box-border">
              {t.transportDash.loadAcceptedMsg}
            </div>
          ) : (
            <div className="space-y-4 min-w-0">
              {openJobs.map((job) => (
                <div
                  key={job.id}
                  className="w-full min-w-0 box-border rounded-2xl border border-white/10 bg-[#111513] p-5 sm:p-6 space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="font-mono text-xs text-[#95A39B]">
                        {job.orderId} · {job.vehicleRequired} · {job.distanceKm} km
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#F4F7F5]">
                        {job.cropTitle[language]}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-lg font-bold text-[#22C55E] tabular-nums">
                        ₹{job.estimatedFareInr.toLocaleString('en-IN')}
                      </p>
                      <p className="text-xs text-[#95A39B]">
                        {t.transportDash.indicativeFare}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-white/8 pt-4 text-sm">
                    <p className="flex items-start gap-2 text-[#D1DBD4]">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                      <span>
                        <strong className="text-[#95A39B] font-medium">
                          {t.transportDash.pickupFrom}:
                        </strong>{' '}
                        {job.pickupLocation}
                      </span>
                    </p>
                    <p className="flex items-start gap-2 text-[#D1DBD4]">
                      <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#95A39B]" aria-hidden="true" />
                      <span>
                        <strong className="text-[#95A39B] font-medium">
                          {t.transportDash.deliverTo}:
                        </strong>{' '}
                        {job.dropLocation}
                      </span>
                    </p>
                    <p className="text-xs text-[#95A39B] pt-1">
                      {job.scheduledWindow[language]}
                    </p>
                  </div>

                  <Button
                    fullWidth
                    size="lg"
                    onClick={() => handleJobUpdate(job.id, job.orderId, 'accepted')}
                  >
                    {t.transportDash.acceptLoadBtn}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Assigned Trips */}
        <section className="lg:col-span-6 space-y-4 min-w-0">
          <h2 className="font-display text-xl font-bold text-[#F4F7F5]">
            {t.transportDash.activeDeliveriesTitle}
          </h2>

          {assignedJobs.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#111513] p-8 text-center text-sm text-[#A8B6AD] box-border">
              {t.uxStates.noAssignedTrips}
            </div>
          ) : (
            <div className="space-y-4 min-w-0">
              {assignedJobs.map((job) => (
                <div
                  key={job.id}
                  className="w-full min-w-0 box-border rounded-2xl border border-white/10 bg-[#111513] p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 min-w-0">
                    <div className="space-y-1 min-w-0 flex-1">
                      <p className="font-mono text-xs text-[#95A39B] break-words">
                        {job.orderId} · {job.distanceKm} km
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#F4F7F5] break-words">
                        {job.cropTitle[language]}
                      </h3>
                    </div>
                    <div className="shrink-0">{getStatusLabel(job.status)}</div>
                  </div>

                  <div className="space-y-1.5 text-sm text-[#B8C4BC] min-w-0">
                    <p className="break-words">
                      <span className="text-[#95A39B]">{t.transportDash.pickupFrom}: </span>
                      {job.pickupLocation}
                    </p>
                    <p className="break-words">
                      <span className="text-[#95A39B]">{t.transportDash.deliverTo}: </span>
                      {job.dropLocation}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-stretch gap-3 w-full min-w-0 box-border">
                    {job.status === 'accepted' && (
                      <Button
                        variant="secondary"
                        onClick={() =>
                          handleJobUpdate(job.id, job.orderId, 'picked_up')
                        }
                        className="flex-1 min-w-[170px] max-w-full box-border"
                      >
                        {t.transportDash.markPickedUpBtn}
                      </Button>
                    )}

                    {job.status === 'picked_up' && (
                      <Button
                        onClick={() =>
                          handleJobUpdate(job.id, job.orderId, 'delivered')
                        }
                        className="flex-1 min-w-[170px] max-w-full box-border"
                      >
                        {t.transportDash.markDeliveredBtn}
                      </Button>
                    )}

                    <Button
                      variant="outline"
                      onClick={() => openOrder(job.orderId)}
                      className="flex-1 min-w-[150px] max-w-full box-border"
                    >
                      {t.uxStates.viewOrderBtn}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Quick Network Profiles for Transport Partner */}
      <section className="rounded-2xl border border-white/10 bg-[#111513] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#F4F7F5]">
              {t.connections.discoverTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#A8B6AD]">
              {t.connections.discoverSubtitle}
            </p>
          </div>
          <Button variant="outline" onClick={() => navigate('connections')}>
            {t.common.viewAll}
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {directoryProfiles
            .filter((p) => p.uid !== currentActorUid && p.role !== 'transport')
            .slice(0, 3)
            .map((profile) => (
              <div
                key={profile.uid}
                className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-[#0A0E0C] p-4"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#22C55E]">
                    {profile.role === 'farmer' ? t.common.roleFarmer : t.common.roleBuyer}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#F4F7F5]">
                    {profile.displayName}
                  </h3>
                  <p className="text-xs text-[#95A39B]">{profile.location}</p>
                </div>
                <ConnectActionButton
                  compact
                  profile={profile}
                  showMessageOnConnected
                />
              </div>
            ))}
        </div>
      </section>
    </div>
  );
};
