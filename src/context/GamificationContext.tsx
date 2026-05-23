import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import type { Achievement } from '@/types';
import type { Milestone } from '@/data/milestones';
import type { PlayerRank } from '@/data/ranks';
import { useSettings } from '@/context/SettingsContext';
import { sounds } from '@/utils/sound';

export type CelebrationEvent =
  | { id: string; type: 'xp'; amount: number }
  | { id: string; type: 'levelUp'; level: number; rank: PlayerRank }
  | { id: string; type: 'achievement'; achievement: Achievement }
  | { id: string; type: 'streak'; days: number; bonusXp: number }
  | { id: string; type: 'unlock'; label: string; subtype: 'title' | 'theme' }
  | { id: string; type: 'milestone'; milestone: Milestone }
  | { id: string; type: 'missionComplete'; title: string; xp: number };

interface GamificationContextValue {
  queue: CelebrationEvent[];
  push: (event: CelebrationEvent | Omit<CelebrationEvent, 'id'>) => void;
  dismiss: (id: string) => void;
  playSound: (key: keyof typeof sounds) => void;
}

const GamificationContext = createContext<GamificationContextValue | undefined>(undefined);

function uid() {
  return `cel-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function GamificationProvider({ children }: { children: ReactNode }) {
  const [queue, setQueue] = useState<CelebrationEvent[]>([]);
  const { soundEnabled } = useSettings();

  const playSound = useCallback(
    (key: keyof typeof sounds) => {
      if (soundEnabled) sounds[key]();
    },
    [soundEnabled]
  );

  const push = useCallback(
    (event: CelebrationEvent | Omit<CelebrationEvent, 'id'>) => {
      const full = ('id' in event && event.id
        ? event
        : { ...event, id: uid() }) as CelebrationEvent;
      setQueue((q) => [...q, full]);

      if (event.type === 'xp') playSound('xp');
      if (event.type === 'levelUp') playSound('levelUp');
      if (event.type === 'achievement') playSound('achievement');
      if (event.type === 'missionComplete') playSound('success');
    },
    [playSound]
  );

  const dismiss = useCallback((id: string) => {
    setQueue((q) => q.filter((e) => e.id !== id));
  }, []);

  return (
    <GamificationContext.Provider value={{ queue, push, dismiss, playSound }}>
      {children}
    </GamificationContext.Provider>
  );
}

export function useGamification() {
  const ctx = useContext(GamificationContext);
  if (!ctx) throw new Error('useGamification must be used within GamificationProvider');
  return ctx;
}
