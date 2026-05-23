import type { UserProgress } from '@/types';
import { defaultProgress } from '@/lib/firebase/userService';

/** Backfill new progress fields for existing localStorage profiles */
export function normalizeProgress(raw: Partial<UserProgress>): UserProgress {
  const base = defaultProgress();
  return {
    ...base,
    ...raw,
    unlockedThemeIds: raw.unlockedThemeIds?.length ? raw.unlockedThemeIds : base.unlockedThemeIds,
    unlockedTitleIds: raw.unlockedTitleIds?.length ? raw.unlockedTitleIds : base.unlockedTitleIds,
    activeTitleId: raw.activeTitleId ?? base.activeTitleId,
    completedMilestoneIds: raw.completedMilestoneIds ?? [],
  };
}
