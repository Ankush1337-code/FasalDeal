import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Mic,
  MicOff,
  PackageCheck,
  Send,
  Sprout,
  TrendingUp,
  Truck,
  Volume2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { Language, PageRoute } from '../types';

interface VoiceReply {
  prompt: string;
  reply: string;
  suggestedRoute: PageRoute;
}

function buildVoiceReply(query: string, lang: Language): VoiceReply {
  const q = query.toLowerCase();

  if (
    q.includes('wheat') ||
    q.includes('list') ||
    q.includes('गेहूं') ||
    q.includes('जोड़') ||
    q.includes('gehun')
  ) {
    return {
      prompt: query,
      suggestedRoute: 'farmer',
      reply:
        lang === 'hi'
          ? 'फसल जोड़ने के लिए किसान डैशबोर्ड खोलें, "नई फसल जोड़ें" बटन दबाएं, फसल का नाम, क्विंटल मात्रा और संभावित दर लिखकर प्रकाशित करें।'
          : lang === 'hinglish'
          ? 'Fasal list karne ke liye Farmer Dashboard kholein, "Nayi Fasal Jodein" dabayein, fasal ka naam, quintal aur rate bharkar publish karein.'
          : 'Open the Farmer Dashboard, tap "Add New Crop", enter your crop name, quantity in quintals, and asking rate, then tap Publish.',
    };
  }

  if (
    q.includes('price') ||
    q.includes('mustard') ||
    q.includes('भाव') ||
    q.includes('सरसों') ||
    q.includes('sarson')
  ) {
    return {
      prompt: query,
      suggestedRoute: 'price-agent',
      reply:
        lang === 'hi'
          ? 'AI भाव सलाहकार में आप गेहूं, धान, सरसों या प्याज की सैंपल डेमो दर और गुणवत्ता सुझाव देख सकते हैं। ध्यान दें कि यह लाइव मंडी भाव नहीं है।'
          : lang === 'hinglish'
          ? 'AI Price Agent page par aap gehun, sarson ya dhan ka sample reference band aur quality tips dekh sakte hain. Yeh live mandi rate nahi hai.'
          : 'You can check illustrative sample price bands and quality checklists on the AI Price Agent page. Note that these are demonstration references, not live mandi rates.',
    };
  }

  if (
    q.includes('truck') ||
    q.includes('transport') ||
    q.includes('गाड़ी') ||
    q.includes('ट्रक') ||
    q.includes('gaadi')
  ) {
    return {
      prompt: query,
      suggestedRoute: 'transport',
      reply:
        lang === 'hi'
          ? 'ट्रांसपोर्ट पार्टनर डैशबोर्ड पर उपलब्ध गांव पिकअप लोड दिखते हैं। पार्टनर लोड स्वीकार करके पिकअप और डिलीवरी के चरण अपडेट कर सकता है।'
          : lang === 'hinglish'
          ? 'Transport Partner Dashboard par open pickup loads dikhte hain. Partner load accept karke pickup aur delivery status update kar sakta hai.'
          : 'The Transport Partner Dashboard shows open village pickup loads. Transport partners can accept a load and update pickup and delivery milestones.',
    };
  }

  return {
    prompt: query,
    suggestedRoute: 'orders',
    reply:
      lang === 'hi'
        ? 'आप ऑर्डर ट्रैक पेज पर जाकर देख सकते हैं कि आपका सौदा किस चरण पर है—जैसे किसान पुष्टि, पिकअप तय, रास्ते में या डिलीवरी पूर्ण।'
        : lang === 'hinglish'
        ? 'Aap Orders page par jaakar har step dekh sakte hain—jaise Farmer Confirmed, Pickup Scheduled, In Transit ya Delivered.'
        : 'Visit the Order Tracking page to view clear step-by-step milestones from Offer Submitted and Farmer Confirmation to Pickup Scheduled and Delivered.',
  };
}

export const VoiceAssistantPage: React.FC = () => {
  const { t, language, navigate } = useApp();
  const [isListening, setIsListening] = useState(false);
  const [typedQuestion, setTypedQuestion] = useState('');
  const [micUnsupported, setMicUnsupported] = useState(false);
  const [inputError, setInputError] = useState('');
  const [audioWarning, setAudioWarning] = useState('');
  const [activeReply, setActiveReply] = useState<VoiceReply>(() =>
    buildVoiceReply(t.voiceAssistant.samplePrompts[0], language)
  );
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  useEffect(() => {
    setActiveReply((prev) => buildVoiceReply(prev.prompt, language));
  }, [language]);

  const speechSupported = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const w = window as unknown as {
      SpeechRecognition?: unknown;
      webkitSpeechRecognition?: unknown;
    };
    return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
  }, []);

  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setAudioWarning(t.uxStates.speechUnsupportedNote);
      return;
    }
    setAudioWarning('');
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    u.onerror = () => setAudioWarning(t.uxStates.speechUnsupportedNote);
    window.speechSynthesis.speak(u);
  };

  const handleQuestion = (q: string) => {
    const clean = q.trim();
    if (!clean) {
      setInputError(t.uxStates.voiceEmptyError);
      return;
    }
    setInputError('');
    const reply = buildVoiceReply(clean, language);
    setActiveReply(reply);
    speakText(reply.reply);
  };

  const toggleMic = () => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const w = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
    };

    const SpeechCtor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SpeechCtor) {
      setMicUnsupported(true);
      return;
    }

    try {
      const recognition = new SpeechCtor();
      recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
      recognition.interimResults = false;
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        if (transcript) {
          setTypedQuestion(transcript);
          handleQuestion(transcript);
        }
      };
      recognition.onerror = () => {
        setIsListening(false);
        setMicUnsupported(true);
      };
      recognition.onend = () => {
        setIsListening(false);
      };
      recognitionRef.current = recognition;
      setMicUnsupported(false);
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      setMicUnsupported(true);
    }
  };

  const promptIcons = [Sprout, TrendingUp, Truck, PackageCheck];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 pb-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F7F5]">
            {t.voiceAssistant.title}
          </h1>
          <p className="text-sm sm:text-base text-[#A8B6AD]">
            {t.voiceAssistant.subtitle}
          </p>
        </div>

        <Button variant="secondary" onClick={() => navigate('price-agent')}>
          <TrendingUp className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
          <span>{t.nav.priceAgent}</span>
        </Button>
      </div>

      {inputError && (
        <FeedbackBanner
          tone="error"
          message={inputError}
          onDismiss={() => setInputError('')}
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
        {/* Left: Large Rural-Friendly Microphone & Text Input */}
        <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#111513] p-6 sm:p-8 space-y-6 flex flex-col items-center text-center">
          <button
            type="button"
            onClick={toggleMic}
            aria-label={
              isListening
                ? t.voiceAssistant.stopListening
                : t.voiceAssistant.tapToSpeak
            }
            className={`flex h-36 w-36 items-center justify-center rounded-full border-4 transition-all cursor-pointer ${
              isListening
                ? 'border-[#FCA5A5] bg-[#3B1616] text-[#FCA5A5]'
                : 'border-[#22C55E] bg-[#162C1E] text-[#22C55E] hover:bg-[#1E3B29]'
            }`}
          >
            {isListening ? (
              <MicOff className="h-14 w-14" aria-hidden="true" />
            ) : (
              <Mic className="h-14 w-14" aria-hidden="true" />
            )}
          </button>

          <div className="space-y-2">
            <Button
              size="lg"
              variant={isListening ? 'danger' : 'primary'}
              onClick={toggleMic}
            >
              {isListening
                ? t.voiceAssistant.stopListening
                : t.voiceAssistant.tapToSpeak}
            </Button>
            <p className="text-sm text-[#A8B6AD] max-w-sm">
              {micUnsupported || !speechSupported
                ? t.voiceAssistant.micNotSupported
                : isListening
                ? t.voiceAssistant.micListening
                : t.voiceAssistant.micReady}
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleQuestion(typedQuestion);
            }}
            noValidate
            className="w-full space-y-3 border-t border-white/10 pt-5 text-left"
          >
            <label
              htmlFor="voice-text-input"
              className="block text-sm font-semibold text-[#D1DBD4]"
            >
              {t.voiceAssistant.typeInsteadLabel}
            </label>
            <div className="flex gap-2">
              <input
                id="voice-text-input"
                type="text"
                value={typedQuestion}
                onChange={(e) => {
                  setTypedQuestion(e.target.value);
                  if (inputError) setInputError('');
                }}
                placeholder={t.voiceAssistant.typePlaceholder}
                className="h-12 flex-1 rounded-xl border border-white/15 bg-[#080A09] px-4 text-sm sm:text-base text-[#F4F7F5] placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none"
              />
              <Button type="submit" aria-label={t.voiceAssistant.askBtn}>
                <Send className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>
          </form>
        </div>

        {/* Right: Quick Sample Questions + Assistant Reply */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#111513] p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#F4F7F5]">
              {t.voiceAssistant.samplePromptsTitle}
            </h2>
            <div className="grid grid-cols-1 gap-2.5">
              {t.voiceAssistant.samplePrompts.map((prompt, index) => {
                const PromptIcon = promptIcons[index % promptIcons.length];
                return (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => {
                      setTypedQuestion(prompt);
                      handleQuestion(prompt);
                    }}
                    className="flex min-h-[52px] w-full items-center gap-3 rounded-xl border border-white/12 bg-[#0B0F0D] px-4 py-3 text-left text-sm sm:text-base font-medium text-[#D1DBD4] hover:border-[#22C55E]/50 hover:text-[#F4F7F5] transition-colors cursor-pointer"
                  >
                    <PromptIcon
                      className="h-5 w-5 shrink-0 text-[#22C55E]"
                      aria-hidden="true"
                    />
                    <span>{prompt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#22C55E]/30 bg-[#111914] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#22C55E]">
                {t.voiceAssistant.responseTitle}
              </h2>
              <button
                type="button"
                onClick={() => speakText(activeReply.reply)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/12 bg-[#16211A] px-3.5 py-1.5 text-sm font-medium text-[#F4F7F5] hover:border-[#22C55E] cursor-pointer"
              >
                <Volume2 className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                <span>{t.voiceAssistant.speakReplyBtn}</span>
              </button>
            </div>

            <p className="text-xs text-[#95A39B]">“{activeReply.prompt}”</p>
            <p className="text-base leading-relaxed text-[#F4F7F5]">
              {activeReply.reply}
            </p>

            <div className="pt-2">
              <Button
                variant="secondary"
                onClick={() => navigate(activeReply.suggestedRoute)}
              >
                <span>{t.voiceAssistant.goToSuggestedBtn}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
