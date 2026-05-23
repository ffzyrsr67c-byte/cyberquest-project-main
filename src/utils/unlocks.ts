import type { UserProgress } from '@/types';
import { CYBER_THEMES } from '@/data/themes';
import { UNLOCKABLE_TITLES } from '@/data/titles';
import { rankFromXp, type PlayerRankId } from '@/data/ranks';
import { MILESTONES, isMilestoneComplete } from '@/data/milestones';
import { levelFromXp } from '@/utils/gamification';

export function computeUnlockedThemes(progress: UserProgress): string[] {
  const unlocked = new Set(progress.unlockedThemeIds);
  const level = levelFromXp(progress.xp);
  for (const theme of CYBER_THEMES) {
    if (theme.unlockAtLevel && level >= theme.unlockAtLevel) unlocked.add(theme.id);
    if (theme.unlockAtXp && progress.xp >= theme.unlockAtXp) unlocked.add(theme.id);
  }
  return [...unlocked];
}

export function computeUnlockedTitles(progress: UserProgress): string[] {
  const unlocked = new Set(progress.unlockedTitleIds);
  const rank = rankFromXp(progress.xp).id;
  for (const title of UNLOCKABLE_TITLES) {
    if (title.unlockRank && rankMeets(rank, title.unlockRank)) unlocked.add(title.id);
    if (title.unlockAchievement && progress.achievementIds.includes(title.unlockAchievement)) {
      unlocked.add(title.id);
    }
  }
  unlocked.add('rookie');
  return [...unlocked];
}

function rankMeets(current: PlayerRankId, required: PlayerRankId): boolean {
  const order: PlayerRankId[] = ['rookie', 'analyst', 'hunter', 'sentinel', 'ghost', 'cyber-elite'];
  return order.indexOf(current) >= order.indexOf(required);
}

export function getNewlyCompletedMilestones(progress: UserProgress): typeof MILESTONES {
  const stats = {
    xp: progress.xp,
    level: progress.level,
    challenges: progress.completedChallengeIds.length,
    streak: progress.streak,
    achievements: progress.achievementIds.length,
  };
  return MILESTONES.filter(
    (m) => isMilestoneComplete(m, stats) && !progress.completedMilestoneIds.includes(m.id)
  );
}

export function streakBonusXp(streak: number): number {
  if (streak >= 7) return 150;
  if (streak >= 3) return 50;
  return 0;
}
