import { useEffect, useState } from 'react';
import { ChatWorkspace } from './components/ChatWorkspace';
import { Footer } from './components/Footer';
import { GrievanceSection } from './components/GrievanceSection';
import { HomeView } from './components/HomeView';
import { Navbar } from './components/Navbar';
import { ProfileDrawer } from './components/ProfileDrawer';
import { ResourcesView } from './components/ResourcesView';
import { SchemesView } from './components/SchemesView';
import { pickText, UI_STRINGS } from './data/translations';
import type {
  ChatMessage,
  GrievanceRecord,
  Language,
  SampleConversation,
  SourceCitation,
  UserProfile,
  ViewId,
} from './types';

const STORAGE_KEYS = {
  language: 'sahakar_language_v1',
  messages: 'sahakar_messages_v1',
  grievances: 'sahakar_grievances_v1',
  profile: 'sahakar_profile_v1',
};

function formatTimeNow(): string {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function createGreetingMessage(lang: Language): ChatMessage {
  return {
    id: 'greeting',
    role: 'assistant',
    content: UI_STRINGS[lang].chat.greeting,
    timestamp: formatTimeNow(),
    isGreeting: true,
  };
}

function readLocalJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEYS.language) : null;
    if (saved === 'en' || saved === 'kn' || saved === 'hi') return saved;
    return 'en';
  });

  const [activeView, setActiveView] = useState<ViewId>('home');
  const [profileOpen, setProfileOpen] = useState(false);
  const [activeTopic, setActiveTopic] = useState<string | undefined>(undefined);

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (typeof window === 'undefined') return [createGreetingMessage('en')];
    const saved = readLocalJson<ChatMessage[]>(STORAGE_KEYS.messages, []);
    return saved.length > 0
      ? saved.map((msg) =>
          msg.isGreeting ? { ...msg, content: UI_STRINGS[language].chat.greeting } : msg,
        )
      : [createGreetingMessage(language)];
  });

  const [grievances, setGrievances] = useState<GrievanceRecord[]>(() => {
    if (typeof window === 'undefined') return [];
    return readLocalJson<GrievanceRecord[]>(STORAGE_KEYS.grievances, []);
  });

  const [profile, setProfile] = useState<UserProfile>(() => {
    if (typeof window === 'undefined') {
      return { fullName: '', state: 'Karnataka', district: '', societyName: '' };
    }
    return readLocalJson<UserProfile>(STORAGE_KEYS.profile, {
      fullName: '',
      state: 'Karnataka',
      district: '',
      societyName: '',
    });
  });

  const [isLoading, setIsLoading] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.language, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messages.slice(-60)));
    } catch {
      // Ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.grievances, JSON.stringify(grievances));
    } catch {
      // Ignore storage errors
    }
  }, [grievances]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  }, [profile]);

  const handleLanguageChange = (nextLang: Language) => {
    setLanguage(nextLang);
    // Keep entire conversation history intact while updating only the initial greeting text
    setMessages((prev) =>
      prev.map((msg) =>
        msg.isGreeting ? { ...msg, content: UI_STRINGS[nextLang].chat.greeting } : msg,
      ),
    );
  };

  const navigateTo = (view: ViewId) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sendMessage = async (rawText: string, topicOverride?: string) => {
    const text = rawText.trim();
    if (!text) return;

    const currentTopic = topicOverride ?? activeTopic;
    if (topicOverride) {
      setActiveTopic(topicOverride);
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: formatTimeNow(),
    };

    const nextHistory = [...messages.filter((m) => !m.error), userMsg];
    setMessages(nextHistory);
    setIsLoading(true);
    setLastFailedPrompt(null);

    try {
      const apiPayload = {
        language,
        topic: currentTopic,
        messages: nextHistory
          .filter((m) => !m.isGreeting)
          .map((m) => ({ role: m.role, content: m.content })),
      };

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(apiPayload),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        sources?: SourceCitation[];
        grounded?: boolean;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        throw new Error(data.error || UI_STRINGS[language].chat.errorNetwork);
      }

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        timestamp: formatTimeNow(),
        sources: data.sources,
        grounded: data.grounded,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: unknown) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : UI_STRINGS[language].chat.errorNetwork;
      setLastFailedPrompt(text);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: message,
          timestamp: formatTimeNow(),
          error: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetryLast = () => {
    if (!lastFailedPrompt || isLoading) return;
    const retryText = lastFailedPrompt;
    // Remove trailing error bubble and duplicate user prompt cleanly before resending
    setMessages((prev) => {
      const withoutErr = prev.filter((m) => !m.error);
      const last = withoutErr[withoutErr.length - 1];
      if (last && last.role === 'user' && last.content === retryText) {
        return withoutErr.slice(0, -1);
      }
      return withoutErr;
    });
    void sendMessage(retryText);
  };

  const handleClearChat = () => {
    setMessages([createGreetingMessage(language)]);
    setActiveTopic(undefined);
    setLastFailedPrompt(null);
  };

  const handleLoadSampleConversation = (sample: SampleConversation) => {
    const stamp = formatTimeNow();
    setActiveTopic(pickText(sample.topic, language));
    const loaded: ChatMessage[] = [
      createGreetingMessage(language),
      ...sample.messages.map((m, idx) => ({
        id: `sample-${sample.id}-${idx}-${Date.now()}`,
        role: m.role,
        content: pickText(m.content, language),
        timestamp: stamp,
        sources: m.sources,
        isSample: true,
      })),
    ];
    setMessages(loaded);
    setLastFailedPrompt(null);
  };

  const handleStartChatWithPrompt = (prompt?: string, topic?: string) => {
    setActiveView('chat');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (prompt) {
      void sendMessage(prompt, topic);
    } else if (topic) {
      setActiveTopic(topic);
    }
  };

  const handleAddGrievance = (record: GrievanceRecord) => {
    setGrievances((prev) => [record, ...prev]);
  };

  const handleDeleteGrievance = (refId: string) => {
    setGrievances((prev) => prev.filter((g) => g.referenceId !== refId));
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar
        activeView={activeView}
        onNavigate={navigateTo}
        language={language}
        onLanguageChange={handleLanguageChange}
        onOpenProfile={() => setProfileOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView
            language={language}
            grievanceCount={grievances.length}
            onStartChat={handleStartChatWithPrompt}
            onNavigate={navigateTo}
          />
        )}

        {activeView === 'chat' && (
          <ChatWorkspace
            language={language}
            onLanguageChange={handleLanguageChange}
            messages={messages}
            onSendMessage={(text) => sendMessage(text)}
            onClearChat={handleClearChat}
            onLoadSampleConversation={handleLoadSampleConversation}
            onRetryLast={handleRetryLast}
            isLoading={isLoading}
            activeTopic={activeTopic}
          />
        )}

        {activeView === 'schemes' && (
          <SchemesView
            language={language}
            onAskAboutScheme={(prompt, topic) => handleStartChatWithPrompt(prompt, topic)}
          />
        )}

        {activeView === 'grievance' && (
          <GrievanceSection
            language={language}
            grievances={grievances}
            profile={profile}
            onAddGrievance={handleAddGrievance}
            onDeleteGrievance={handleDeleteGrievance}
          />
        )}

        {activeView === 'resources' && <ResourcesView language={language} />}
      </main>

      <Footer language={language} onNavigate={navigateTo} />

      <ProfileDrawer
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        language={language}
        onLanguageChange={handleLanguageChange}
        profile={profile}
        onSaveProfile={setProfile}
        grievances={grievances}
        onGoToGrievance={() => navigateTo('grievance')}
      />
    </div>
  );
}
