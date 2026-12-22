import {
  Check,
  Copy,
  ExternalLink,
  ListFilter,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Square,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { ASSETS, SAMPLE_CONVERSATIONS, SAMPLE_QUESTIONS } from '../data/content';
import { LANGUAGE_OPTIONS, pickText, UI_STRINGS } from '../data/translations';
import type { ChatMessage, Language, SampleConversation, SampleQuestion } from '../types';
import { MessageContent } from './MessageContent';

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<{
    isFinal: boolean;
    0: { transcript: string };
  }>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

interface ChatWorkspaceProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  messages: ChatMessage[];
  onSendMessage: (text: string) => Promise<void>;
  onClearChat: () => void;
  onLoadSampleConversation: (sample: SampleConversation) => void;
  onRetryLast: () => void;
  isLoading: boolean;
  activeTopic?: string;
}

type QuestionFilter = 'all' | SampleQuestion['category'];

export function ChatWorkspace({
  language,
  onLanguageChange,
  messages,
  onSendMessage,
  onClearChat,
  onLoadSampleConversation,
  onRetryLast,
  isLoading,
  activeTopic,
}: ChatWorkspaceProps) {
  const t = UI_STRINGS[language];
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<QuestionFilter>('all');
  const [sidebarOpenMobile, setSidebarOpenMobile] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  // Voice states
  const [isListening, setIsListening] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const baseInputBeforeVoiceRef = useRef('');

  const feedEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const currentLangOption = LANGUAGE_OPTIONS.find((opt) => opt.code === language) || LANGUAGE_OPTIONS[0];

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isLoading]);

  // Stop speech/recognition when unmounting
  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Sync voice language when user changes language mid-session
  useEffect(() => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
    }
  }, [language]);

  const categories: Array<{ id: QuestionFilter; label: string }> = [
    { id: 'all', label: t.chat.allCategories },
    { id: 'laws', label: t.chat.catLaws },
    { id: 'pacs', label: t.chat.catPacs },
    { id: 'pmfby', label: t.chat.catPmfby },
    { id: 'loans', label: t.chat.catLoans },
    { id: 'schemes', label: t.chat.catSchemes },
    { id: 'grievance', label: t.chat.catGrievance },
  ];

  const filteredQuestions =
    filter === 'all' ? SAMPLE_QUESTIONS : SAMPLE_QUESTIONS.filter((q) => q.category === filter);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
    setInput('');
    setVoiceNotice(null);
    await onSendMessage(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSubmit();
    }
  };

  const handleSelectQuestion = async (question: SampleQuestion) => {
    setSidebarOpenMobile(false);
    setVoiceNotice(null);
    await onSendMessage(pickText(question.text, language));
  };

  const handleSelectSample = (sample: SampleConversation) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
    }
    setSidebarOpenMobile(false);
    setVoiceNotice(null);
    onLoadSampleConversation(sample);
  };

  const toggleVoiceInput = () => {
    setVoiceNotice(null);
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setVoiceNotice(t.chat.voiceUnsupported);
      return;
    }

    try {
      const recognition = new Ctor();
      recognition.lang = currentLangOption.speechLang;
      recognition.continuous = false;
      recognition.interimResults = true;
      baseInputBeforeVoiceRef.current = input.trim();

      recognition.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const piece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += piece;
          } else {
            interimTranscript += piece;
          }
        }
        const combined = [baseInputBeforeVoiceRef.current, finalTranscript, interimTranscript]
          .filter(Boolean)
          .join(' ')
          .trim();
        setInput(combined);
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error !== 'no-speech' && event.error !== 'aborted') {
          setVoiceNotice(t.chat.voiceError);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        inputRef.current?.focus();
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      setIsListening(false);
      setVoiceNotice(t.chat.voiceError);
    }
  };

  const toggleSpeakMessage = (msg: ChatMessage) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setVoiceNotice(t.chat.voiceUnsupported);
      return;
    }

    const synth = window.speechSynthesis;
    if (speakingId === msg.id) {
      synth.cancel();
      setSpeakingId(null);
      return;
    }

    synth.cancel();
    // Strip markdown symbols for cleaner spoken playback
    const plainText = msg.content
      .replace(/\*\*/g, '')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/^\s*[-*•]\s*/gm, '')
      .replace(/\n+/g, '. ');

    const utterance = new SpeechSynthesisUtterance(plainText);
    utterance.lang = currentLangOption.speechLang;
    utterance.rate = 0.94;

    const voices = synth.getVoices();
    const exactMatch = voices.find((v) => v.lang.toLowerCase() === currentLangOption.speechLang.toLowerCase());
    const prefixMatch = voices.find((v) =>
      v.lang.toLowerCase().startsWith(currentLangOption.code.toLowerCase()),
    );
    if (exactMatch || prefixMatch) {
      utterance.voice = exactMatch || prefixMatch || null;
    }

    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(msg.id);
    synth.speak(utterance);
  };

  const handleCopy = async (msg: ChatMessage) => {
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopiedId(msg.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === msg.id ? null : prev)), 1800);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  };

  const handleClearConfirm = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
    }
    onClearChat();
    setConfirmClear(false);
  };

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
      <div className="bg-surface border border-border-hairline rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-[340px_1fr] min-h-[680px] lg:h-[calc(100vh-112px)] lg:max-h-[820px]">
        {/* Sidebar: Sample Walkthroughs & 28 Suggested Questions */}
        <aside
          className={`${
            sidebarOpenMobile ? 'flex' : 'hidden'
          } lg:flex flex-col border-b lg:border-b-0 lg:border-r border-border-hairline bg-surface overflow-hidden max-h-[520px] lg:max-h-none`}
        >
          <div className="p-4 border-b border-border-hairline flex items-center justify-between gap-2">
            <div>
              <h2 className="font-sans text-sm font-semibold text-ink">
                {t.chat.suggestedHeading}
              </h2>
              <p className="text-xs text-ink-subtle tabular-nums mt-0.5">
                {filteredQuestions.length} prompts · {SAMPLE_CONVERSATIONS.length} walkthroughs
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpenMobile(false)}
              className="lg:hidden h-9 w-9 rounded-lg border border-border-hairline flex items-center justify-center text-ink-muted hover:text-ink"
              aria-label={t.chat.hidePrompts}
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {/* Sample Walkthrough Conversations */}
            <div className="p-4 border-b border-border-hairline bg-canvas/60">
              <p className="text-xs font-semibold text-ink mb-1">{t.chat.samplesHeading}</p>
              <p className="text-xs text-ink-subtle mb-3 leading-relaxed">
                {t.chat.samplesSubtitle}
              </p>
              <div className="space-y-1.5">
                {SAMPLE_CONVERSATIONS.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleSelectSample(sample)}
                    className="w-full text-left px-3 py-2 min-h-[40px] rounded-lg border border-border-hairline bg-surface hover:border-forest/50 hover:bg-forest-soft/40 transition-colors duration-150 flex items-center justify-between gap-2"
                  >
                    <span className="text-xs font-medium text-ink truncate">
                      {pickText(sample.title, language)}
                    </span>
                    <span className="text-[11px] font-medium text-forest shrink-0">
                      {t.chat.loadSample}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Category filter bar */}
            <div className="px-4 pt-3 pb-2 border-b border-border-hairline bg-surface sticky top-0 z-10">
              <div className="flex flex-wrap gap-1">
                {categories.map((cat) => {
                  const active = filter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setFilter(cat.id)}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-forest text-white'
                          : 'bg-surface-muted text-ink-muted hover:text-ink hover:bg-border-hairline/70'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Predefined questions list */}
            <div className="divide-y divide-border-hairline">
              {filteredQuestions.length === 0 ? (
                <p className="p-4 text-xs text-ink-subtle">{t.chat.emptySuggestions}</p>
              ) : (
                filteredQuestions.map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    disabled={isLoading}
                    onClick={() => void handleSelectQuestion(q)}
                    className="w-full text-left px-4 py-3 min-h-[44px] hover:bg-forest-soft/40 transition-colors duration-150 disabled:opacity-50"
                  >
                    <span className="block text-[13px] text-ink leading-snug">
                      {pickText(q.text, language)}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </aside>

        {/* Main Chat Pane */}
        <div className="flex flex-col min-h-[600px] lg:min-h-0 overflow-hidden bg-surface">
          {/* Chat Header */}
          <div className="px-4 py-3 border-b border-border-hairline bg-surface flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={ASSETS.avatar}
                alt={t.chat.assistantName}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full border border-border-hairline object-cover bg-surface-muted shrink-0"
              />
              <div className="min-w-0">
                <h1 className="font-display text-base font-semibold text-ink truncate leading-tight">
                  {t.chat.assistantName}
                </h1>
                <p className="text-xs text-ink-subtle truncate">
                  {t.chat.assistantRole}
                  {activeTopic ? ` · ${activeTopic}` : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSidebarOpenMobile((prev) => !prev)}
                className="lg:hidden h-10 px-2.5 rounded-lg border border-border-hairline text-xs font-medium text-ink hover:bg-surface-muted transition-colors duration-150 flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <ListFilter className="w-4 h-4" strokeWidth={1.75} />
                <span>{sidebarOpenMobile ? t.chat.hidePrompts : t.chat.showPrompts}</span>
              </button>

              {/* Inline language switcher preserving conversation */}
              <div className="hidden sm:flex items-center p-0.5 rounded-lg bg-surface-muted border border-border-hairline">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => onLanguageChange(opt.code)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      language === opt.code
                        ? 'bg-surface text-forest border border-border-hairline'
                        : 'text-ink-muted hover:text-ink border border-transparent'
                    }`}
                  >
                    {opt.nativeLabel}
                  </button>
                ))}
              </div>

              {confirmClear ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleClearConfirm}
                    className="h-9 px-2.5 rounded-lg bg-forest text-white text-xs font-medium hover:bg-forest-hover transition-colors whitespace-nowrap shrink-0"
                  >
                    {t.chat.clearChat}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="h-9 px-2 rounded-lg border border-border-hairline text-xs font-medium text-ink-muted hover:text-ink whitespace-nowrap shrink-0"
                  >
                    <X className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  title={t.chat.clearChat}
                  aria-label={t.chat.clearChat}
                  className="h-10 px-2.5 rounded-lg border border-border-hairline text-xs font-medium text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors duration-150 flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                  <span className="hidden md:inline">{t.chat.clearChat}</span>
                </button>
              )}
            </div>
          </div>

          {/* Scrollable Message Feed */}
          <div className="flex-1 overflow-y-auto chat-wallpaper px-4 sm:px-6 py-5 space-y-4">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[90%] sm:max-w-[78%] rounded-xl px-4 py-3 ${
                      isUser
                        ? 'bg-forest text-white rounded-br-sm'
                        : msg.error
                          ? 'bg-surface border border-red-300 text-ink rounded-bl-sm'
                          : 'bg-surface border border-border-hairline text-ink rounded-bl-sm'
                    }`}
                  >
                    {msg.isSample && !isUser && (
                      <div className="text-[11px] font-medium text-ink-subtle mb-1.5">
                        {t.chat.sampleTag}
                      </div>
                    )}

                    <MessageContent text={msg.content} isUser={isUser} />

                    {/* Official / grounded reference links */}
                    {!isUser && msg.sources && msg.sources.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-border-hairline">
                        <p className="text-[11px] font-medium text-ink-subtle mb-1.5">
                          {t.chat.sourcesLabel}
                        </p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                          {msg.sources.map((src, idx) => (
                            <a
                              key={`${src.url}-${idx}`}
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-forest hover:text-forest-hover underline underline-offset-2"
                            >
                              <span className="truncate max-w-[220px]">{src.title}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" strokeWidth={1.75} />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Message meta & audio / copy controls */}
                    <div
                      className={`mt-2 pt-1.5 flex items-center justify-between gap-4 text-[11px] ${
                        isUser ? 'text-white/75' : 'text-ink-subtle'
                      }`}
                    >
                      <span className="tabular-nums">{msg.timestamp}</span>

                      {!isUser && !msg.error && (
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => toggleSpeakMessage(msg)}
                            className="inline-flex items-center gap-1 hover:text-forest transition-colors py-1"
                          >
                            {speakingId === msg.id ? (
                              <>
                                <Square className="w-3 h-3" strokeWidth={1.75} />
                                <span>{t.chat.stopReading}</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                                <span>{t.chat.listenResponse}</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => void handleCopy(msg)}
                            className="inline-flex items-center gap-1 hover:text-forest transition-colors py-1"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="w-3.5 h-3.5" strokeWidth={1.75} />
                                <span>{t.chat.copied}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                                <span>{t.chat.copyResponse}</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}

                      {msg.error && (
                        <button
                          type="button"
                          onClick={onRetryLast}
                          disabled={isLoading}
                          className="inline-flex items-center gap-1 text-forest font-medium hover:text-forest-hover transition-colors py-1"
                        >
                          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
                          <span>{t.chat.retry}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Content-shaped loading skeleton */}
            {isLoading && (
              <div className="flex justify-start" aria-live="polite" aria-label={t.chat.loadingText}>
                <div className="w-full max-w-[380px] rounded-xl rounded-bl-sm bg-surface border border-border-hairline px-4 py-3.5 space-y-2.5">
                  <div className="text-xs font-medium text-ink-subtle">{t.chat.loadingText}</div>
                  <div className="h-3 bg-surface-muted rounded w-11/12 skeleton-bar" />
                  <div className="h-3 bg-surface-muted rounded w-full skeleton-bar" />
                  <div className="h-3 bg-surface-muted rounded w-3/4 skeleton-bar" />
                </div>
              </div>
            )}

            <div ref={feedEndRef} />
          </div>

          {/* Voice notice / listening feedback */}
          {(isListening || voiceNotice) && (
            <div
              className={`px-4 py-2 border-t border-border-hairline text-xs flex items-center justify-between gap-2 ${
                isListening ? 'bg-forest-soft text-forest' : 'bg-canvas text-ink-muted'
              }`}
              role="status"
            >
              <span>
                {isListening
                  ? `${t.chat.voiceListening} (${currentLangOption.nativeLabel})`
                  : voiceNotice}
              </span>
              {!isListening && (
                <button
                  type="button"
                  onClick={() => setVoiceNotice(null)}
                  aria-label="Dismiss message"
                  className="text-ink-subtle hover:text-ink"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={1.75} />
                </button>
              )}
            </div>
          )}

          {/* Composer */}
          <form
            onSubmit={(e) => void handleSubmit(e)}
            className="p-3 sm:p-4 border-t border-border-hairline bg-surface shrink-0"
          >
            <div className="flex items-end gap-2">
              <button
                type="button"
                onClick={toggleVoiceInput}
                title={isListening ? t.chat.voiceStop : t.chat.voiceStart}
                aria-label={isListening ? t.chat.voiceStop : t.chat.voiceStart}
                className={`h-11 w-11 rounded-lg border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                  isListening
                    ? 'bg-forest text-white border-forest'
                    : 'bg-canvas text-ink border-border-hairline hover:border-forest hover:text-forest'
                }`}
              >
                {isListening ? (
                  <MicOff className="w-5 h-5" strokeWidth={1.75} />
                ) : (
                  <Mic className="w-5 h-5" strokeWidth={1.75} />
                )}
              </button>

              <div className="flex-1 min-w-0">
                <label htmlFor="chat-input" className="sr-only">
                  {t.chat.inputPlaceholder}
                </label>
                <textarea
                  ref={inputRef}
                  id="chat-input"
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t.chat.inputPlaceholder}
                  disabled={isLoading}
                  className="w-full min-h-[44px] max-h-32 resize-none px-3.5 py-2.5 rounded-lg border border-border-hairline bg-canvas text-[15px] text-ink placeholder:text-ink-subtle focus-visible:border-forest focus-visible:bg-surface transition-colors duration-150 disabled:opacity-60"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label={t.chat.send}
                className="h-11 px-4 rounded-lg bg-forest text-white text-sm font-medium hover:bg-forest-hover active:scale-[0.98] transition-all duration-150 disabled:opacity-45 disabled:pointer-events-none flex items-center gap-2 shrink-0"
              >
                <Send className="w-4 h-4" strokeWidth={1.75} />
                <span className="hidden sm:inline">{t.chat.send}</span>
              </button>
            </div>
            <p className="mt-2 text-[11px] text-ink-subtle leading-relaxed">
              {t.chat.voiceLanguageHint}: {currentLangOption.nativeLabel} · {t.chat.disclaimer}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
