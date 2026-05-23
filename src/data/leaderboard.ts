import type { LeaderboardEntry } from '@/types';

/** Mock leaderboard — replace with Firestore query in production */
export const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, displayName: 'ZeroDayZara', xp: 12450, level: 18, avatar: '🦊', streak: 21 },
  { rank: 2, displayName: 'PacketPunk', xp: 11200, level: 16, avatar: '⚡', streak: 14 },
  { rank: 3, displayName: 'CipherKid', xp: 9800, level: 15, avatar: '🛡️', streak: 9 },
  { rank: 4, displayName: 'SubnetSam', xp: 8750, level: 14, avatar: '🔮', streak: 7 },
  { rank: 5, displayName: 'HashHero', xp: 7200, level: 12, avatar: '💀', streak: 5 },
  { rank: 6, displayName: 'FirewallFox', xp: 6100, level: 11, avatar: '🦊', streak: 12 },
  { rank: 7, displayName: 'TLS_Tina', xp: 5400, level: 10, avatar: '🔒', streak: 3 },
  { rank: 8, displayName: 'You (Demo)', xp: 0, level: 1, avatar: '🚀', streak: 0 },
];
