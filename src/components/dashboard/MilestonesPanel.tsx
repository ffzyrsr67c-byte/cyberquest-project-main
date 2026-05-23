import { motion } from 'framer-motion';
import { Target } from 'lucide-react';
import { MILESTONES, getMilestoneProgress } from '@/data/milestones';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { ProgressBar } from '@/components/ui/ProgressBar';
import type { UserProgress } from '@/types';

interface MilestonesPanelProps {
  progress: UserProgress;
}

export function MilestonesPanel({ progress }: MilestonesPanelProps) {
  const stats = {
    xp: progress.xp,
    level: progress.level,
    challenges: progress.completedChallengeIds.length,
    streak: progress.streak,
    achievements: progress.achievementIds.length,
  };

  const upcoming = MILESTONES.filter((m) => !progress.completedMilestoneIds.includes(m.id)).slice(
    0,
    4
  );

  return (
    <GlassPanel>
      <h3 className="font-display text-lg text-cyber-green mb-4 flex items-center gap-2">
        <Target className="w-5 h-5" /> Milestones
      </h3>
      <ul className="space-y-4">
        {upcoming.map((m, i) => {
          const pct = getMilestoneProgress(m, stats);
          const done = progress.completedMilestoneIds.includes(m.id);
          return (
            <motion.li
              key={m.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="flex justify-between text-sm mb-1">
                <span className={done ? 'text-cyber-green' : 'text-gray-300'}>{m.label}</span>
                <span className="text-cyber-cyan font-mono text-xs">+{m.xpBonus} XP</span>
              </div>
              <ProgressBar percent={pct} showPercent={false} color="green" />
            </motion.li>
          );
        })}
      </ul>
    </GlassPanel>
  );
}
