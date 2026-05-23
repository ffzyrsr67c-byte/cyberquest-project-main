import type { Challenge } from '@/types';
import type { UserProgress } from '@/types';
import { levelFromXp } from '@/utils/gamification';

export const challenges: Challenge[] = [
  {
    id: 'ch-phish-1',
    title: 'Phishing Detector',
    description: 'Spot dangerous emails, texts, and social DMs before you click.',
    category: 'phishing',
    difficulty: 'beginner',
    xpReward: 150,
    estimatedMinutes: 8,
    icon: 'mail-warning',
    unlocked: true,
    slug: 'phishing-detector',
  },
  {
    id: 'ch-pass-1',
    title: 'Password Strength Lab',
    description: 'Build unbreakable passwords and learn what makes them weak.',
    category: 'password',
    difficulty: 'beginner',
    xpReward: 120,
    estimatedMinutes: 5,
    icon: 'key',
    unlocked: true,
    slug: 'password-analyzer',
  },
  {
    id: 'ch-web-1',
    title: 'Fake Website Spotter',
    description: 'Train your eye to catch scam URLs and cloned login pages.',
    category: 'websites',
    difficulty: 'beginner',
    xpReward: 180,
    estimatedMinutes: 10,
    icon: 'globe',
    unlocked: true,
    slug: 'fake-website-spotter',
  },
  {
    id: 'ch-net-1',
    title: 'Networking Basics Simulator',
    description: 'Connect devices, trace packets, and learn IP addressing.',
    category: 'networking',
    difficulty: 'beginner',
    xpReward: 200,
    estimatedMinutes: 15,
    icon: 'network',
    unlocked: true,
    slug: 'network-simulator',
  },
  {
    id: 'ch-phish-2',
    title: 'Phishing Gauntlet',
    description: 'Intermediate spear-phishing and HR impersonation scenarios.',
    category: 'phishing',
    difficulty: 'intermediate',
    xpReward: 250,
    estimatedMinutes: 12,
    icon: 'shield-alert',
    unlocked: false,
    slug: 'phishing-detector',
  },
  {
    id: 'ch-web-2',
    title: 'URL Forensics',
    description: 'Expert-level OAuth and subdomain deception drills.',
    category: 'websites',
    difficulty: 'expert',
    xpReward: 300,
    estimatedMinutes: 12,
    icon: 'globe',
    unlocked: false,
    slug: 'fake-website-spotter',
  },
  {
    id: 'ch-phish-3',
    title: 'Executive Spear Phish',
    description: 'Expert IT policy and MFA reset attack simulations.',
    category: 'phishing',
    difficulty: 'expert',
    xpReward: 350,
    estimatedMinutes: 15,
    icon: 'shield-alert',
    unlocked: false,
    slug: 'phishing-detector',
  },
  {
    id: 'ch-net-2',
    title: 'Subnet Routing Drill',
    description: 'Intermediate packet routing and gateway missions.',
    category: 'networking',
    difficulty: 'intermediate',
    xpReward: 280,
    estimatedMinutes: 18,
    icon: 'network',
    unlocked: false,
    slug: 'network-simulator',
  },
];

/** Unlock missions by player level */
export function isChallengeUnlocked(challenge: Challenge, progress: UserProgress): boolean {
  if (challenge.unlocked) return true;
  const level = levelFromXp(progress.xp);
  if (challenge.difficulty === 'intermediate') return level >= 4;
  if (challenge.difficulty === 'expert' || challenge.difficulty === 'advanced')
    return level >= 7;
  return level >= 2;
}

export function getChallengesWithUnlockState(progress: UserProgress): Challenge[] {
  return challenges.map((c) => ({ ...c, unlocked: isChallengeUnlocked(c, progress) }));
}

export function getChallengeBySlug(slug: string): Challenge | undefined {
  return challenges.find((c) => c.slug === slug);
}

export function getChallengeById(id: string): Challenge | undefined {
  return challenges.find((c) => c.id === id);
}

export function getRecommendedChallenges(progress: UserProgress, limit = 3): Challenge[] {
  const all = getChallengesWithUnlockState(progress);
  const incomplete = all.filter((c) => !progress.completedChallengeIds.includes(c.id));
  const byDiff = (d: string) => incomplete.filter((c) => c.difficulty === d);
  const level = levelFromXp(progress.xp);
  if (level <= 3) return [...byDiff('beginner'), ...byDiff('intermediate')].slice(0, limit);
  if (level <= 6) return [...byDiff('intermediate'), ...byDiff('beginner')].slice(0, limit);
  return [...byDiff('expert'), ...byDiff('intermediate')].slice(0, limit);
}
