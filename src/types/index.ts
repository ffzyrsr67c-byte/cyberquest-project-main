/** Core domain types — structured for future multiplayer, CTF, and community features */

export type ChallengeCategory =
  | 'phishing'
  | 'password'
  | 'websites'
  | 'networking';

export type Verdict = 'safe' | 'suspicious' | 'phishing';

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: ChallengeCategory;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  xpReward: number;
  estimatedMinutes: number;
  icon: string;
  unlocked: boolean;
  /** Route slug for the challenge mini-game */
  slug: string;
}

export interface UserProgress {
  xp: number;
  level: number;
  streak: number;
  lastActiveDate: string;
  completedChallengeIds: string[];
  achievementIds: string[];
  dailyMissionsCompleted: number;
  unlockedThemeIds: string[];
  activeTitleId: string;
  unlockedTitleIds: string[];
  completedMilestoneIds: string[];
  /** Highest streak reward claimed */
  streakRewardClaimedAt?: number;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  bio?: string;
  avatarTheme: string;
  createdAt: string;
  progress: UserProgress;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpBonus: number;
  unlocked: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  displayName: string;
  xp: number;
  level: number;
  avatar: string;
  streak: number;
}

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  completed: boolean;
  challengeSlug?: string;
}

export interface PhishingScenario {
  id: string;
  difficulty?: 'beginner' | 'intermediate' | 'expert';
  type: 'email' | 'sms' | 'website' | 'social';
  from: string;
  subject?: string;
  body: string;
  highlights: { start: number; end: number; label: string }[];
  correctVerdict: Verdict;
  explanation: string;
  tips: string[];
}

export interface FakeWebsiteScenario {
  id: string;
  difficulty?: 'beginner' | 'intermediate' | 'expert';
  url: string;
  isFake: boolean;
  brand: string;
  redFlags: string[];
  explanation: string;
}

export interface NetworkDevice {
  id: string;
  type: 'router' | 'switch' | 'pc' | 'server';
  label: string;
  ip?: string;
  x: number;
  y: number;
  connectedTo: string[];
}

export interface NetworkMission {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  hint: string;
}

export interface GhostMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

/** Future: multiplayer / CTF room metadata */
export interface GameRoom {
  id: string;
  mode: 'solo' | 'multiplayer' | 'ctf';
  participants: string[];
  status: 'waiting' | 'active' | 'completed';
}
