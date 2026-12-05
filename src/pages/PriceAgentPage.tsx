import React, { useMemo, useState } from 'react';
import { CheckCircle2, Mic, TrendingUp, Volume2, VolumeX } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { priceReferenceSamples } from '../data/demoData';
import { Button } from '../components/common/Button';
import { DemoNotice } from '../components/common/DemoNotice';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { CropGrade } from '../types';

export const PriceAgentPage: React.FC = () => {
  const { t, language, navigate } = useApp();
  const [selectedCropId, setSelectedCropId] = useState(priceReferenceSamples[0].id);
  const [selectedGrade, setSelectedGrade] = useState<CropGrade>('Grade A');
  const [quantityInput, setQuantityInput] = useState('30');
  const [isCalculating, setIsCalculating] = useState(false);
  const [qtyError, setQtyError] = useState('');
  const [audioWarning, setAudioWarning] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const selectedSample = useMemo(
    () =>
      priceReferenceSamples.find((s) => s.id === selectedCropId) ||
      priceReferenceSamples[0],
    [selectedCropId]
  );

  const parsedQty = Number(quantityInput);
  const safeQty = Number.isFinite(parsedQty) && parsedQty >= 1 ? Math.round(parsedQty) : 1;

  const gradeMultiplier =
    selectedGrade === 'Grade A' ? 1 : selectedGrade === 'Grade B' ? 0.93 : 0.88;

  const adjustedMin = Math.round(selectedSample.sampleRangeMin * gradeMultiplier);
  const adjustedMax = Math.round(selectedSample.sampleRangeMax * gradeMultiplier);
  const totalMin = adjustedMin * safeQty;
  const totalMax = adjustedMax * safeQty;

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const n = Number(quantityInput);
    if (!Number.isFinite(n) || n < 1) {
      setQtyError(t.uxStates.priceQtyError);
      return;
    }
    setQtyError('');
    setIsCalculating(true);
    window.setTimeout(() => {
      setIsCalculating(false);
    }, 180);
  };

  const toggleReadout = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setAudioWarning(t.uxStates.speechUnsupportedNote);
      return;
    }
    setAudioWarning('');
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const speechText =
      language === 'hi'
        ? `${selectedSample.cropName.hi}, ${selectedGrade}, ${safeQty} क्विंटल के लिए सैंपल उदाहरण सीमा ${adjustedMin} से ${adjustedMax} रुपये प्रति क्विंटल है। यह केवल डेमो जानकारी है।`
        : language === 'hinglish'
        ? `${selectedSample.cropName.hinglish}, ${selectedGrade}, ${safeQty} quintal ke liye sample price range ${adjustedMin} se ${adjustedMax} rupaye per quintal hai. Yeh sirf demo guide hai.`
        : `For ${safeQty} quintals of ${selectedSample.cropName.en}, ${selectedGrade}, the illustrative sample reference band is ${adjustedMin} to ${adjustedMax} rupees per quintal. This is demonstration guidance only.`;

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => {
      setIsSpeaking(false);
      setAudioWarning(t.uxStates.speechUnsupportedNote);
    };
    window.speechSynthesis.cancel();
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 pb-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F7F5]">
            {t.priceAgent.title}
          </h1>
          <p className="text-sm sm:text-base text-[#A8B6AD]">
            {t.priceAgent.subtitle}
          </p>
        </div>

        <Button variant="outline" onClick={() => navigate('voice')}>
          <Mic className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
          <span>{t.nav.voice}</span>
        </Button>
      </div>

      <DemoNotice
        title={t.priceAgent.disclaimerTitle}
        body={t.priceAgent.disclaimerText}
      />

      {qtyError && (
        <FeedbackBanner
          tone="error"
          message={qtyError}
          onDismiss={() => setQtyError('')}
        />
      )}

      {audioWarning && (
        <FeedbackBanner
          tone="error"
          message={audioWarning}
          onDismiss={() => setAudioWarning('')}
        />
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Input Controls */}
        <form
          onSubmit={handleCalculate}
          noValidate
          className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#111513] p-6 sm:p-7 space-y-6"
        >
          <div className="space-y-2">
            <label
              htmlFor="agent-crop"
              className="block text-sm font-semibold text-[#D1DBD4]"
            >
              {t.priceAgent.selectCropLabel}
            </label>
            <select
              id="agent-crop"
              value={selectedCropId}
              onChange={(e) => setSelectedCropId(e.target.value)}
              className="h-13 w-full rounded-xl border border-white/15 bg-[#080A09] px-4 text-base text-[#F4F7F5] focus:border-[#22C55E] focus:outline-none"
            >
              {priceReferenceSamples.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.cropName[language]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-semibold text-[#D1DBD4]">
              {t.priceAgent.selectGradeLabel}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(['Grade A', 'Grade B', 'FAQ'] as CropGrade[]).map((g) => {
                const active = selectedGrade === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setSelectedGrade(g)}
                    className={`min-h-[48px] rounded-xl border px-3 text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#22C55E] bg-[#19281E] text-[#4ADE80]'
                        : 'border-white/12 bg-[#0A0D0B] text-[#B8C4BC] hover:border-white/25'
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="agent-qty"
              className="block text-sm font-semibold text-[#D1DBD4]"
            >
              {t.priceAgent.quantityLabel}
            </label>
            <input
              id="agent-qty"
              type="number"
              min={1}
              max={5000}
              value={quantityInput}
              onChange={(e) => {
                setQuantityInput(e.target.value);
                if (qtyError) setQtyError('');
              }}
              className="h-13 w-full rounded-xl border border-white/15 bg-[#080A09] px-4 font-mono text-lg text-[#F4F7F5] focus:border-[#22C55E] focus:outline-none tabular-nums"
            />
          </div>

          <div className="space-y-3">
            <Button type="submit" fullWidth size="lg" disabled={isCalculating}>
              <TrendingUp className="h-5 w-5" aria-hidden="true" />
              <span>
                {isCalculating
                  ? t.uxStates.calculatingText
                  : t.priceAgent.calculateBtn}
              </span>
            </Button>

            <Button
              type="button"
              variant="secondary"
              fullWidth
              size="lg"
              onClick={toggleReadout}
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="h-5 w-5 text-[#FCA5A5]" aria-hidden="true" />
                  <span>{t.priceAgent.stopReadoutBtn}</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
                  <span>{t.priceAgent.voiceReadoutBtn}</span>
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Right: Guidance Output */}
        <div className="lg:col-span-7 space-y-6">
          {isCalculating ? (
            <LoadingSkeleton rows={4} variant="list" />
          ) : (
            <div className="rounded-2xl border border-[#22C55E]/30 bg-[#111714] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-medium text-[#95A39B]">
                    {selectedSample.region} · {selectedGrade}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#F4F7F5]">
                    {selectedSample.cropName[language]}
                  </h2>
                </div>
                <span className="font-mono text-sm text-[#A8B6AD] tabular-nums">
                  {safeQty} {t.common.quintal}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <p className="text-sm text-[#95A39B]">
                    {t.priceAgent.sampleBandLabel}
                  </p>
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-[#22C55E] tabular-nums">
                    ₹{adjustedMin.toLocaleString('en-IN')} – ₹
                    {adjustedMax.toLocaleString('en-IN')}
                  </p>
                  <p className="text-xs text-[#7F8D84]">{t.common.perQuintal}</p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-sm text-[#95A39B]">
                    {t.priceAgent.estimatedTotalLabel}
                  </p>
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-[#F4F7F5] tabular-nums">
                    ₹{totalMin.toLocaleString('en-IN')} – ₹
                    {totalMax.toLocaleString('en-IN')}
                  </p>
                  <p className="text-xs text-[#7F8D84]">
                    {safeQty} {t.common.quintal}
                  </p>
                </div>
              </div>

              <div className="space-y-4 border-t border-white/10 pt-5">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#D1DBD4]">
                    {t.priceAgent.seasonalGuidanceLabel}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#A8B6AD]">
                    {selectedSample.seasonalNote[language]}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#D1DBD4]">
                    {t.priceAgent.qualityChecklistLabel}
                  </h3>
                  <p className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-[#D1DBD4]">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]"
                      aria-hidden="true"
                    />
                    <span>{selectedSample.qualityTip[language]}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button onClick={() => navigate('marketplace')}>
                  {t.nav.marketplace}
                </Button>
                <Button variant="outline" onClick={() => navigate('farmer')}>
                  {t.common.roleFarmer}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
