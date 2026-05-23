import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react';
import { useLocation } from 'react-router-dom';
import type { GhostMessage, GhostMistakeContext, GhostSessionContext, GhostPageContext } from '@/services/ghost/types';
import {
  askGhost,
  getInitialGhostReply,
  requestGhostHint,
  reportGhostMistake,
} from '@/services/ghost/ghostService';
import { getDefaultSuggestions } from '@/services/ghost/responseLibrary';
import { getChallengeBySlug } from '@/data/challenges';
import { useAuth } from '@/context/AuthContext';
import { useSettings } from '@/context/SettingsContext';

interface GhostContextValue {
  isOpen: boolean;
  isTyping: boolean;
  messages: GhostMessage[];
  suggestions: string[];
  sessionContext: GhostSessionContext;
  open: () => void;
  close: () => void;
  toggle: () => void;
  sendMessage: (text: string) => Promise<void>;
  sendSuggestion: (text: string) => Promise<void>;
  requestHint: () => Promise<void>;
  reportMistake: (mistake: GhostMistakeContext) => Promise<void>;
  clearMistake: () => void;
  hintIndex: number;
}

const GhostContext = createContext<GhostContextValue | undefined>(undefined);

const GHOST_SEEN_KEY = 'cyberquest_ghost_seen';

function uid(): string {
  return `g-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function resolvePage(pathname: string): GhostPageContext {
  if (pathname === '/' || pathname.startsWith('/#')) return 'landing';
  if (pathname.startsWith('/dashboard')) return 'dashboard';
  if (pathname.startsWith('/challenges/')) return 'challenge';
  if (pathname.startsWith('/challenges')) return 'challenges';
  if (pathname.startsWith('/scam-check')) return 'scam-check';
  if (pathname.startsWith('/leaderboard')) return 'leaderboard';
  if (pathname.startsWith('/profile')) return 'profile';
  if (pathname.startsWith('/login') || pathname.startsWith('/signup')) return 'auth';
  return 'unknown';
}

export function GhostProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const { user, profile } = useAuth();
  const { incrementGhostQuestions } = useSettings();

  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<GhostMessage[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [mistake, setMistake] = useState<GhostMistakeContext | undefined>();
  const [hintIndex, setHintIndex] = useState(0);
  const [questionsAsked, setQuestionsAsked] = useState(0);
  const [initialized, setInitialized] = useState(false);

  const challengeSlug = location.pathname.startsWith('/challenges/')
    ? location.pathname.split('/challenges/')[1]?.split('/')[0]
    : undefined;
  const challenge = challengeSlug ? getChallengeBySlug(challengeSlug) : undefined;

  const sessionContext: GhostSessionContext = useMemo(
    () => ({
      page: resolvePage(location.pathname),
      challengeSlug,
      challengeTitle: challenge?.title,
      mistake,
      isNewUser: !localStorage.getItem(GHOST_SEEN_KEY) && !profile?.progress?.completedChallengeIds?.length,
      questionsAsked,
    }),
    [location.pathname, challengeSlug, challenge?.title, mistake, questionsAsked, profile]
  );

  useEffect(() => {
    if (initialized) return;
    const welcome = getInitialGhostReply(sessionContext);
    setMessages([
      {
        id: uid(),
        role: 'assistant',
        content: welcome.content,
        timestamp: Date.now(),
        intent: welcome.intent,
      },
    ]);
    setSuggestions(welcome.suggestions ?? getDefaultSuggestions(sessionContext));
    setInitialized(true);
  }, [initialized, sessionContext]);

  useEffect(() => {
    if (user) localStorage.setItem(GHOST_SEEN_KEY, '1');
  }, [user]);

  const appendAssistant = useCallback((content: string, intent?: GhostMessage['intent'], newSuggestions?: string[]) => {
    setMessages((m) => [
      ...m,
      { id: uid(), role: 'assistant', content, timestamp: Date.now(), intent },
    ]);
    if (newSuggestions?.length) setSuggestions(newSuggestions);
  }, []);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isTyping) return;

      setMessages((m) => [
        ...m,
        { id: uid(), role: 'user', content: trimmed, timestamp: Date.now() },
      ]);
      setQuestionsAsked((q) => q + 1);
      incrementGhostQuestions();
      setIsTyping(true);

      try {
        const reply = await askGhost(trimmed, sessionContext, messages);
        appendAssistant(reply.content, reply.intent, reply.suggestions);
      } catch {
        appendAssistant(
          'Signal interference detected. Try again, operative — I\'m still here.',
          'unknown',
          getDefaultSuggestions(sessionContext)
        );
      } finally {
        setIsTyping(false);
      }
    },
    [isTyping, sessionContext, messages, incrementGhostQuestions, appendAssistant]
  );

  const requestHint = useCallback(async () => {
    setIsOpen(true);
    setIsTyping(true);
    setMessages((m) => [
      ...m,
      { id: uid(), role: 'user', content: 'I need a hint', timestamp: Date.now() },
    ]);
    incrementGhostQuestions();
    try {
      const reply = await requestGhostHint(sessionContext, hintIndex);
      setHintIndex((i) => i + 1);
      appendAssistant(reply.content, reply.intent, reply.suggestions);
    } finally {
      setIsTyping(false);
    }
  }, [sessionContext, hintIndex, incrementGhostQuestions, appendAssistant]);

  const reportMistake = useCallback(
    async (m: GhostMistakeContext) => {
      setMistake(m);
      setIsOpen(true);
      setIsTyping(true);
      try {
        const reply = await reportGhostMistake(m, { ...sessionContext, mistake: m });
        appendAssistant(reply.content, reply.intent, reply.suggestions);
      } finally {
        setIsTyping(false);
      }
    },
    [sessionContext, appendAssistant]
  );

  return (
    <GhostContext.Provider
      value={{
        isOpen,
        isTyping,
        messages,
        suggestions,
        sessionContext,
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
        toggle: () => setIsOpen((o) => !o),
        sendMessage,
        sendSuggestion: sendMessage,
        requestHint,
        reportMistake,
        clearMistake: () => setMistake(undefined),
        hintIndex,
      }}
    >
      {children}
    </GhostContext.Provider>
  );
}

export function useGhost() {
  const ctx = useContext(GhostContext);
  if (!ctx) throw new Error('useGhost must be used within GhostProvider');
  return ctx;
}
