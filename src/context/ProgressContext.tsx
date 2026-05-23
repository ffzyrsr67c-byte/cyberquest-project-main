import { createContext, useContext, useCallback, type ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { useGamification } from './GamificationContext';
import { saveUserProgress } from '@/lib/firebase/userService';
import { levelFromXp } from '@/utils/gamification';
import { rankFromXp } from '@/data/ranks';
import { achievements as ALL_ACHIEVEMENTS } from '@/data/achievements';
import {
  computeUnlockedThemes,
  computeUnlockedTitles,
  getNewlyCompletedMilestones,
  streakBonusXp,
} from '@/utils/unlocks';
import type { UserProgress } from '@/types';

interface ProgressContextValue {
  progress: UserProgress;
  addXp: (amount: number, opts?: { silent?: boolean }) => void;
  completeChallenge: (challengeId: string, xpReward: number, challengeTitle?: string) => void;
  unlockAchievement: (achievementId: string, xpBonus: number) => void;
  updateStreak: () => void;
  setActiveTitle: (titleId: string) => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

const defaultProg: UserProgress = {
  xp: 0,
  level: 1,
  streak: 0,
  lastActiveDate: '',
  completedChallengeIds: [],
  achievementIds: [],
  dailyMissionsCompleted: 0,
  unlockedThemeIds: ['neon-default'],
  activeTitleId: 'rookie',
  unlockedTitleIds: ['rookie'],
  completedMilestoneIds: [],
};

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { profile, setProfile, user } = useAuth();
  const { push } = useGamification();

  const progress = profile?.progress ?? defaultProg;

  const applyProgress = useCallback(
    async (next: UserProgress, prev: UserProgress) => {
      const withUnlocks: UserProgress = {
        ...next,
        unlockedThemeIds: computeUnlockedThemes(next),
        unlockedTitleIds: computeUnlockedTitles(next),
      };

      if (!profile || !user) return withUnlocks;

      const updated = { ...profile, progress: withUnlocks };
      setProfile(updated);
      await saveUserProgress(user.uid, withUnlocks);

      // Level up detection
      if (withUnlocks.level > prev.level) {
        push({ type: 'levelUp', level: withUnlocks.level, rank: rankFromXp(withUnlocks.xp) });
      }

      // New themes
      withUnlocks.unlockedThemeIds
        .filter((t) => !prev.unlockedThemeIds.includes(t))
        .forEach((t) => push({ type: 'unlock', subtype: 'theme', label: t }));

      // New titles
      withUnlocks.unlockedTitleIds
        .filter((t) => !prev.unlockedTitleIds.includes(t) && t !== 'rookie')
        .forEach((t) => push({ type: 'unlock', subtype: 'title', label: t }));

      // Milestones
      const newMilestones = getNewlyCompletedMilestones(withUnlocks);
      if (newMilestones.length) {
        let xp = withUnlocks.xp;
        const completedIds = [...withUnlocks.completedMilestoneIds];
        for (const m of newMilestones) {
          push({ type: 'milestone', milestone: m });
          xp += m.xpBonus;
          completedIds.push(m.id);
        }
        if (completedIds.length > withUnlocks.completedMilestoneIds.length) {
          const patched = {
            ...withUnlocks,
            xp,
            level: levelFromXp(xp),
            completedMilestoneIds: completedIds,
          };
          setProfile({ ...profile, progress: patched });
          await saveUserProgress(user.uid, patched);
        }
      }

      return withUnlocks;
    },
    [profile, setProfile, user, push]
  );

  const addXp = useCallback(
    (amount: number, opts?: { silent?: boolean }) => {
      const prev = progress;
      const nextXp = prev.xp + amount;
      const next: UserProgress = { ...prev, xp: nextXp, level: levelFromXp(nextXp) };
      if (!opts?.silent) push({ type: 'xp', amount });
      applyProgress(next, prev);
    },
    [progress, push, applyProgress]
  );

  const completeChallenge = useCallback(
    (challengeId: string, xpReward: number, challengeTitle?: string) => {
      if (progress.completedChallengeIds.includes(challengeId)) return;
      const prev = progress;
      const nextXp = prev.xp + xpReward;
      const next: UserProgress = {
        ...prev,
        xp: nextXp,
        level: levelFromXp(nextXp),
        completedChallengeIds: [...prev.completedChallengeIds, challengeId],
      };
      push({ type: 'xp', amount: xpReward });
      push({
        type: 'missionComplete',
        title: challengeTitle ?? 'Mission Complete',
        xp: xpReward,
      });
      applyProgress(next, prev);
    },
    [progress, push, applyProgress]
  );

  const unlockAchievement = useCallback(
    (achievementId: string, xpBonus: number) => {
      if (progress.achievementIds.includes(achievementId)) return;
      const ach = ALL_ACHIEVEMENTS.find((a) => a.id === achievementId);
      const prev = progress;
      const nextXp = prev.xp + xpBonus;
      const next: UserProgress = {
        ...prev,
        xp: nextXp,
        level: levelFromXp(nextXp),
        achievementIds: [...prev.achievementIds, achievementId],
      };
      if (ach) {
        push({
          type: 'achievement',
          achievement: { ...ach, unlocked: true },
        });
      }
      push({ type: 'xp', amount: xpBonus });
      applyProgress(next, prev);
    },
    [progress, push, applyProgress]
  );

  const updateStreak = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    if (progress.lastActiveDate === today) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yStr = yesterday.toISOString().split('T')[0];
    const streak = progress.lastActiveDate === yStr ? progress.streak + 1 : 1;
    const prev = progress;
    const bonus = streakBonusXp(streak);
    const next: UserProgress = {
      ...prev,
      streak,
      lastActiveDate: today,
      xp: prev.xp + bonus,
      level: levelFromXp(prev.xp + bonus),
    };

    if (bonus > 0 && streak > (prev.streakRewardClaimedAt ?? 0)) {
      push({ type: 'streak', days: streak, bonusXp: bonus });
      next.streakRewardClaimedAt = streak;
    }

    applyProgress(next, prev);
  }, [progress, push, applyProgress]);

  const setActiveTitle = useCallback(
    (titleId: string) => {
      if (!progress.unlockedTitleIds.includes(titleId)) return;
      const next = { ...progress, activeTitleId: titleId };
      if (profile && user) {
        setProfile({ ...profile, progress: next });
        saveUserProgress(user.uid, next);
      }
    },
    [progress, profile, user, setProfile]
  );

  return (
    <ProgressContext.Provider
      value={{ progress, addXp, completeChallenge, unlockAchievement, updateStreak, setActiveTitle }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
