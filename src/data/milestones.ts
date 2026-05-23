export interface Milestone {
  id: string;
  label: string;
  description: string;
  target: number;
  metric: 'xp' | 'level' | 'challenges' | 'streak' | 'achievements';
  xpBonus: number;
}

export const MILESTONES: Milestone[] = [
  { id: 'm-xp-500', label: 'First 500 XP', description: 'Earn 500 total XP', target: 500, metric: 'xp', xpBonus: 50 },
  { id: 'm-xp-2k', label: '2K XP Club', description: 'Earn 2,000 total XP', target: 2000, metric: 'xp', xpBonus: 100 },
  { id: 'm-lvl-3', label: 'Level 3', description: 'Reach Level 3', target: 3, metric: 'level', xpBonus: 75 },
  { id: 'm-lvl-5', label: 'Level 5', description: 'Reach Level 5', target: 5, metric: 'level', xpBonus: 150 },
  { id: 'm-ch-1', label: 'First Mission', description: 'Complete 1 challenge', target: 1, metric: 'challenges', xpBonus: 25 },
  { id: 'm-ch-4', label: 'Mission Veteran', description: 'Complete 4 challenges', target: 4, metric: 'challenges', xpBonus: 200 },
  { id: 'm-streak-3', label: '3-Day Streak', description: '3-day login streak', target: 3, metric: 'streak', xpBonus: 60 },
  { id: 'm-streak-7', label: 'Week Warrior', description: '7-day login streak', target: 7, metric: 'streak', xpBonus: 150 },
  { id: 'm-ach-3', label: 'Badge Collector', description: 'Unlock 3 achievements', target: 3, metric: 'achievements', xpBonus: 100 },
];

export function getMilestoneProgress(
  milestone: Milestone,
  stats: { xp: number; level: number; challenges: number; streak: number; achievements: number }
): number {
  const val =
    milestone.metric === 'xp'
      ? stats.xp
      : milestone.metric === 'level'
        ? stats.level
        : milestone.metric === 'challenges'
          ? stats.challenges
          : milestone.metric === 'streak'
            ? stats.streak
            : stats.achievements;
  return Math.min(100, (val / milestone.target) * 100);
}

export function isMilestoneComplete(
  milestone: Milestone,
  stats: { xp: number; level: number; challenges: number; streak: number; achievements: number }
): boolean {
  const val =
    milestone.metric === 'xp'
      ? stats.xp
      : milestone.metric === 'level'
        ? stats.level
        : milestone.metric === 'challenges'
          ? stats.challenges
          : milestone.metric === 'streak'
            ? stats.streak
            : stats.achievements;
  return val >= milestone.target;
}
