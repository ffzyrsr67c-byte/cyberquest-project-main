import { motion } from 'framer-motion';
import { rankFromXp, nextRank } from '@/data/ranks';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { ProgressBar } from '@/components/ui/ProgressBar';

interface RankBadgeProps {
  xp: number;
}

export function RankBadge({ xp }: RankBadgeProps) {
  const rank = rankFromXp(xp);
  const next = nextRank(xp);
  const progressToNext = next
    ? ((xp - rank.minXp) / (next.minXp - rank.minXp)) * 100
    : 100;

  return (
    <GlassPanel className={`${rank.glow} border-cyber-border`} hover>
      <div className="flex items-center gap-4">
        <motion.span
          className="text-4xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {rank.icon}
        </motion.span>
        <div className="flex-1">
          <p className="text-xs text-gray-500 uppercase tracking-widest">Operative Rank</p>
          <p className={`font-display text-2xl ${rank.color}`}>{rank.name}</p>
          {next && (
            <p className="text-xs text-gray-500 mt-1">
              Next: {next.name} at {next.minXp.toLocaleString()} XP
            </p>
          )}
        </div>
      </div>
      {next && (
        <div className="mt-4">
          <ProgressBar percent={progressToNext} label={`Progress to ${next.name}`} color="purple" />
        </div>
      )}
    </GlassPanel>
  );
}
