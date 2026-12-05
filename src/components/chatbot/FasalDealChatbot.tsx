import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MessageSquareText,
  Mic,
  MicOff,
  Minus,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
  WifiOff,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ChatActionProposal, ChatMessage, PageRoute } from '../../types';
import { BrandMark } from '../common/BrandMark';

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
  onerror: () => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
}

export const FasalDealChatbot: React.FC = () => {
  const {
    t,
    language,
    user,
    route,
    navigate,
    crops,
    orders,
    transportJobs,
    openFarmerFormWithPrefill,
  } = useApp();

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [speakReplies, setSpeakReplies] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [micNote, setMicNote] = useState('');
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const speechInputSupported = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const w = window as unknown as {
      SpeechRecognition?: unknown;
      webkitSpeechRecognition?: unknown;
    };
    return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
  }, []);

  const roleBadgeLabel = useMemo(() => {
    if (!user) return t.chatbot.roleContextVisitor;
    if (user.role === 'farmer') return t.chatbot.roleContextFarmer;
    if (user.role === 'buyer') return t.chatbot.roleContextBuyer;
    return t.chatbot.roleContextTransport;
  }, [user, t.chatbot]);

  const welcomeMessageText = useMemo(() => {
    if (!user) return t.chatbot.welcomeVisitor;
    if (user.role === 'farmer') return t.chatbot.welcomeFarmer;
    if (user.role === 'buyer') return t.chatbot.welcomeBuyer;
    return t.chatbot.welcomeTransport;
  }, [user, t.chatbot]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen, isMinimized]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setMicNote(t.chatbot.voiceUnsupportedText);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.onerror = () => {
      setMicNote(t.chatbot.voiceUnsupportedText);
    };
    window.speechSynthesis.speak(utterance);
  };

  const buildSafeContext = () => {
    const safeCrops = crops.slice(0, 6).map((c) => ({
      name: c.name[language],
      district: c.district,
      quantityQuintals: c.quantityQuintals,
      askingPricePerQuintal: c.askingPricePerQuintal,
      category: c.category,
    }));

    const safeOrders = user
      ? orders.slice(0, 4).map((o) => ({
          id: o.id,
          cropTitle: o.cropTitle[language],
          quantityQuintals: o.quantityQuintals,
          currentStage: o.currentStage,
        }))
      : [];

    const openTransportCount = transportJobs.filter((j) => j.status === 'open').length;

    return {
      role: user?.role || 'visitor',
      location: user?.location,
      currentRoute: route,
      availableCrops: safeCrops,
      userOrders: safeOrders,
      openTransportCount,
    };
  };

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    setMicNote('');
    setLastFailedPrompt(null);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const historyForApi = messages
      .filter((m) => !m.isOfflineFallback && !m.isError)
      .slice(-8)
      .map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          language,
          history: historyForApi,
          userContext: buildSafeContext(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        suggestedRoute?: PageRoute;
        suggestedActionLabel?: string;
        requiresConfirmation?: boolean;
        prefillCrop?: ChatActionProposal['prefillCrop'];
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Chat request failed');
      }

      const assistantMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: data.reply,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        action:
          data.suggestedRoute || data.prefillCrop
            ? {
                suggestedRoute: data.suggestedRoute,
                suggestedActionLabel: data.suggestedActionLabel,
                requiresConfirmation: data.requiresConfirmation,
                prefillCrop: data.prefillCrop,
              }
            : undefined,
      };

      setMessages((prev) => [...prev, assistantMsg]);
      if (speakReplies) {
        speakText(data.reply);
      }
    } catch (err) {
      const errorDetail = err instanceof Error ? err.message : '';
      setLastFailedPrompt(text);
      const fallbackMsg: ChatMessage = {
        id: `fallback-${Date.now()}`,
        sender: 'assistant',
        text: errorDetail
          ? `${t.chatbot.offlineErrorTitle}. ${errorDetail}`
          : t.chatbot.offlineErrorTitle,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOfflineFallback: true,
        isError: true,
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMic = () => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    if (typeof window === 'undefined') return;
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechCtor = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SpeechCtor) {
      setMicNote(t.chatbot.micUnavailableText);
      return;
    }

    try {
      const recognition = new SpeechCtor();
      recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
      recognition.interimResults = false;
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim() || '';
        if (transcript) {
          setInputValue(transcript);
          void sendMessage(transcript);
        }
      };
      recognition.onerror = () => {
        setIsListening(false);
        setMicNote(t.chatbot.micUnavailableText);
      };
      recognition.onend = () => {
        setIsListening(false);
      };
      recognitionRef.current = recognition;
      setMicNote('');
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      setMicNote(t.chatbot.micUnavailableText);
    }
  };

  const handleActionConfirm = (action: ChatActionProposal) => {
    if (action.prefillCrop) {
      openFarmerFormWithPrefill(action.prefillCrop);
      setIsMinimized(true);
      return;
    }
    if (action.suggestedRoute) {
      navigate(action.suggestedRoute);
      setIsMinimized(true);
    }
  };

  const handleClose = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsOpen(false);
    setIsMinimized(false);
  };

  // Floating Launcher Button (shown when closed or minimized)
  if (!isOpen || isMinimized) {
    return (
      <div className="fixed bottom-18 right-4 md:bottom-6 md:right-6 z-50 flex items-center gap-2">
        {isOpen && isMinimized && (
          <button
            type="button"
            onClick={handleClose}
            aria-label={t.chatbot.closeLabel}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#111513] text-[#A8B6AD] shadow-lg hover:text-[#F4F7F5] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          aria-label={t.chatbot.openBtnLabel}
          className="inline-flex min-h-[52px] items-center gap-2.5 rounded-2xl border border-[#22C55E]/50 bg-[#111A14] px-4 py-3 text-sm font-semibold text-[#F4F7F5] shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition-colors hover:border-[#22C55E] hover:bg-[#17261C] cursor-pointer"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#22C55E] text-[#050A06]">
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="max-w-[160px] truncate">{t.chatbot.openBtnLabel}</span>
        </button>
      </div>
    );
  }

  return (
    <section
      aria-label={t.chatbot.name}
      className="fixed bottom-18 right-3 left-3 sm:left-auto sm:right-6 md:bottom-6 z-50 flex flex-col sm:w-[400px] h-[min(76vh,600px)] rounded-2xl border border-[#22C55E]/40 bg-[#0D110F] shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden"
    >
      {/* Header */}
      <header className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#121915] px-4 py-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <BrandMark className="h-9 w-9 shrink-0" />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="truncate font-display text-sm sm:text-base font-bold text-[#F4F7F5]">
                {t.chatbot.name}
              </h2>
              <span className="shrink-0 rounded-md border border-[#22C55E]/35 bg-[#16271C] px-1.5 py-0.5 text-[11px] font-medium text-[#4ADE80]">
                {roleBadgeLabel}
              </span>
            </div>
            <p className="truncate text-xs text-[#95A39B]">{t.chatbot.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => {
              const next = !speakReplies;
              setSpeakReplies(next);
              if (!next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
              }
            }}
            aria-label={speakReplies ? t.chatbot.speakOnLabel : t.chatbot.speakOffLabel}
            title={speakReplies ? t.chatbot.speakOnLabel : t.chatbot.speakOffLabel}
            className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              speakReplies
                ? 'border-[#22C55E]/50 bg-[#17281D] text-[#4ADE80]'
                : 'border-white/10 bg-[#0A0D0B] text-[#95A39B] hover:text-[#F4F7F5]'
            }`}
          >
            {speakReplies ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setMessages([]);
                setLastFailedPrompt(null);
              }}
              aria-label={t.chatbot.clearLabel}
              title={t.chatbot.clearLabel}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0A0D0B] text-[#95A39B] hover:text-[#F4F7F5] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsMinimized(true)}
            aria-label={t.chatbot.minimizeLabel}
            title={t.chatbot.minimizeLabel}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0A0D0B] text-[#95A39B] hover:text-[#F4F7F5] cursor-pointer"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleClose}
            aria-label={t.chatbot.closeLabel}
            title={t.chatbot.closeLabel}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0A0D0B] text-[#95A39B] hover:text-[#FCA5A5] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Scrollable Conversation Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Welcome Card */}
        <div className="rounded-xl border border-[#22C55E]/25 bg-[#121C16] p-3.5 text-sm leading-relaxed text-[#E6ECE8]">
          <p>{welcomeMessageText}</p>
        </div>

        {/* Suggested Questions (shown initially and kept accessible when empty) */}
        {messages.length === 0 && (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#95A39B]">
              {t.chatbot.suggestedLabel}
            </p>
            <div className="flex flex-col gap-2">
              {t.chatbot.suggestedQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => void sendMessage(question)}
                  className="min-h-[44px] w-full rounded-xl border border-white/12 bg-[#111513] px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium text-[#D1DBD4] hover:border-[#22C55E]/60 hover:bg-[#16221B] hover:text-[#F4F7F5] transition-colors cursor-pointer"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat Messages */}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-[#22C55E] text-[#050A06] font-medium'
                  : msg.isError
                  ? 'border border-[#FCA5A5]/35 bg-[#241313] text-[#FDE8E8]'
                  : 'border border-white/10 bg-[#141A17] text-[#F4F7F5]'
              }`}
            >
              {msg.isOfflineFallback && (
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#FCA5A5]">
                  <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.chatbot.offlineErrorTitle}</span>
                </div>
              )}

              <p className="whitespace-pre-wrap break-words">{msg.text}</p>

              {/* Guided Action / Confirmation CTA */}
              {msg.sender === 'assistant' && msg.action && (
                <div className="mt-3 space-y-2 border-t border-white/10 pt-2.5">
                  {msg.action.prefillCrop && (
                    <p className="text-xs text-[#A8B6AD]">{t.chatbot.confirmationNote}</p>
                  )}
                  <button
                    type="button"
                    onClick={() => handleActionConfirm(msg.action!)}
                    className="inline-flex min-h-[40px] w-full items-center justify-between gap-2 rounded-xl border border-[#22C55E]/50 bg-[#172B1E] px-3 py-2 text-xs font-semibold text-[#4ADE80] hover:bg-[#1E3827] cursor-pointer"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">
                        {msg.action.prefillCrop
                          ? t.chatbot.confirmPrefillBtn
                          : msg.action.suggestedActionLabel || t.chatbot.confirmNavigateBtn}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              )}

              {/* Friendly Offline Fallback Actions */}
              {msg.isOfflineFallback && (
                <div className="mt-3 space-y-2 border-t border-white/10 pt-2.5">
                  <p className="text-xs text-[#D1DBD4]">{t.chatbot.offlineErrorBody}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {lastFailedPrompt && (
                      <button
                        type="button"
                        onClick={() => void sendMessage(lastFailedPrompt)}
                        className="min-h-[36px] rounded-lg border border-[#22C55E]/50 bg-[#172B1E] px-2.5 py-1 text-xs font-semibold text-[#4ADE80] cursor-pointer"
                      >
                        {t.chatbot.retryBtn}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        navigate('marketplace');
                        setIsMinimized(true);
                      }}
                      className="min-h-[36px] rounded-lg border border-white/15 bg-[#101512] px-2.5 py-1 text-xs text-[#F4F7F5] cursor-pointer"
                    >
                      {t.nav.marketplace}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigate('price-agent');
                        setIsMinimized(true);
                      }}
                      className="min-h-[36px] rounded-lg border border-white/15 bg-[#101512] px-2.5 py-1 text-xs text-[#F4F7F5] cursor-pointer"
                    >
                      {t.nav.priceAgent}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigate('orders');
                        setIsMinimized(true);
                      }}
                      className="min-h-[36px] rounded-lg border border-white/15 bg-[#101512] px-2.5 py-1 text-xs text-[#F4F7F5] cursor-pointer"
                    >
                      {t.nav.orders}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-1 flex items-center gap-2 px-1 text-[11px] text-[#7F8D84]">
              <span>{msg.createdAt}</span>
              {msg.sender === 'assistant' && !msg.isError && (
                <button
                  type="button"
                  onClick={() => speakText(msg.text)}
                  className="inline-flex items-center gap-1 text-[#95A39B] hover:text-[#22C55E] cursor-pointer"
                >
                  <Volume2 className="h-3 w-3" aria-hidden="true" />
                  <span>{t.chatbot.replayLabel}</span>
                </button>
              )}
            </div>
          </div>
        ))}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-start">
            <div className="rounded-2xl border border-[#22C55E]/25 bg-[#121A15] px-4 py-3 text-xs sm:text-sm text-[#A8B6AD] flex items-center gap-2">
              <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#22C55E] border-t-transparent" />
              <span>{t.chatbot.thinkingText}</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Footer Input + Microphone */}
      <footer className="border-t border-white/10 bg-[#111613] p-3 space-y-2">
        {(micNote || (!speechInputSupported && isListening)) && (
          <p className="text-xs text-[#FBBF24] px-1">{micNote || t.chatbot.micUnavailableText}</p>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(inputValue);
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={toggleMic}
            aria-label={isListening ? t.chatbot.micStopLabel : t.chatbot.micStartLabel}
            title={isListening ? t.chatbot.micStopLabel : t.chatbot.micStartLabel}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
              isListening
                ? 'border-[#FCA5A5] bg-[#3B1616] text-[#FCA5A5]'
                : 'border-white/15 bg-[#0A0D0B] text-[#22C55E] hover:border-[#22C55E]'
            }`}
          >
            {isListening ? (
              <MicOff className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Mic className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t.chatbot.inputPlaceholder}
            maxLength={1000}
            className="h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-[#080A09] px-3.5 text-sm text-[#F4F7F5] placeholder:text-[#6E7B73] focus:border-[#22C55E] focus:outline-none"
          />

          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            aria-label={t.chatbot.sendLabel}
            className="flex h-11 min-w-[44px] shrink-0 items-center justify-center rounded-xl bg-[#22C55E] px-3.5 text-[#050A06] font-semibold transition-colors hover:bg-[#16A34A] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </footer>
    </section>
  );
};
