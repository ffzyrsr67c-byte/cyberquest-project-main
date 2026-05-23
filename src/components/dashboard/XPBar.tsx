import { GlassPanel } from '@/components/ui/GlassPanel';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { xpProgressInLevel } from '@/utils/gamification';
import { Zap, Flame } from 'lucide-react';

interface XPBarProps {
  xp: number;
  level: number;
  streak: number;
}

export function XPBar({ xp, level, streak }: XPBarProps) {
  const { current, max, percent } = xpProgressInLevel(xp);

  return (
    <GlassPanel className="col-span-full lg:col-span-2">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
        <div>
          <p className="text-gray-500 text-sm uppercase tracking-wider">Operative Level</p>
          <p className="font-display text-4xl text-cyber-cyan">{level}</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 glass-panel px-4 py-2 rounded-xl">
            <Zap className="w-5 h-5 text-cyber-warning" />
            <span className="font-mono text-lg">{xp.toLocaleString()} XP</span>
          </div>
          <div className="flex items-center gap-2 glass-panel px-4 py-2 rounded-xl">
            <Flame className="w-5 h-5 text-orange-400" />
            <span className="font-mono text-lg">{streak} day streak</span>
          </div>
        </div>
      </div>
      <ProgressBar
        percent={percent}
        label={`${current} / ${max} XP to Level ${level + 1}`}
      />
    </GlassPanel>
  );
}
