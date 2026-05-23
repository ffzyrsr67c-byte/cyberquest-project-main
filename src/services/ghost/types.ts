/** Ghost AI mentor — types for mock engine and future LLM providers */

export type GhostIntent =
  | 'greeting'
  | 'onboarding'
  | 'phishing'
  | 'password'
  | 'networking'
  | 'scam'
  | 'challenge_hint'
  | 'mistake_help'
  | 'motivation'
  | 'tip'
  | 'help'
  | 'thanks'
  | 'unknown';

export type GhostPageContext =
  | 'landing'
  | 'dashboard'
  | 'challenges'
  | 'challenge'
  | 'scam-check'
  | 'leaderboard'
  | 'profile'
  | 'auth'
  | 'unknown';

export interface GhostSessionContext {
  page: GhostPageContext;
  challengeSlug?: string;
  challengeTitle?: string;
  /** Last wrong answer context from a mini-game */
  mistake?: GhostMistakeContext;
  /** First-time user heuristic */
  isNewUser?: boolean;
  questionsAsked?: number;
}

export interface GhostMistakeContext {
  challengeSlug: string;
  userChoice?: string;
  correctChoice?: string;
  detail?: string;
}

export interface GhostMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  intent?: GhostIntent;
}

export interface GhostReply {
  content: string;
  intent: GhostIntent;
  suggestions?: string[];
  /** Simulated thinking delay (ms) */
  delayMs?: number;
}

export interface GhostProvider {
  readonly name: string;
  generateReply(userMessage: string, context: GhostSessionContext, history: GhostMessage[]): Promise<GhostReply>;
}

export interface QuickSuggestion {
  label: string;
  message: string;
}
