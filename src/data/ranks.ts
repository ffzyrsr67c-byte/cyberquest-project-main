/** Operative ranks — derived from total XP */

export type PlayerRankId =
  | 'rookie'
  | 'analyst'
  | 'hunter'
  | 'sentinel'
  | 'ghost'
  | 'cyber-elite';

export interface PlayerRank {
  id: PlayerRankId;
  name: string;
  minXp: number;
  color: string;
  glow: string;
  icon: string;
}

export const PLAYER_RANKS: PlayerRank[] = [
  { id: 'rookie', name: 'Rookie', minXp: 0, color: 'text-gray-400', glow: '', icon: '🌱' },
  { id: 'analyst', name: 'Analyst', minXp: 500, color: 'text-cyber-cyan', glow: 'shadow-neon', icon: '🔍' },
  { id: 'hunter', name: 'Hunter', minXp: 1500, color: 'text-cyber-green', glow: 'shadow-[0_0_20px_rgba(52,211,153,0.3)]', icon: '🎯' },
  { id: 'sentinel', name: 'Sentinel', minXp: 3500, color: 'text-cyber-blue', glow: 'shadow-neon', icon: '🛡️' },
  { id: 'ghost', name: 'Ghost', minXp: 7000, color: 'text-cyber-purple', glow: 'shadow-neon-purple', icon: '👻' },
  { id: 'cyber-elite', name: 'Cyber Elite', minXp: 12000, color: 'text-cyber-warning', glow: 'shadow-[0_0_25px_rgba(251,191,36,0.4)]', icon: '⚡' },
];

export function rankFromXp(xp: number): PlayerRank {
  let current = PLAYER_RANKS[0];
  for (const rank of PLAYER_RANKS) {
    if (xp >= rank.minXp) current = rank;
  }
  return current;
}

export function nextRank(xp: number): PlayerRank | null {
  const current = rankFromXp(xp);
  const idx = PLAYER_RANKS.findIndex((r) => r.id === current.id);
  return PLAYER_RANKS[idx + 1] ?? null;
}
