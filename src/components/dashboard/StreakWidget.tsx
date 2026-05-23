import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import { GlassPanel } from '@/components/ui/GlassPanel';

interface StreakWidgetProps {
  streak: number;
}

export function StreakWidget({ streak }: StreakWidgetProps) {
  const intensity = Math.min(streak, 7);

  return (
    <GlassPanel className="border-orange-400/20 bg-gradient-to-br from-orange-500/5 to-transparent">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wider">Daily Streak</p>
          <p className="font-display text-4xl text-orange-400">{streak}</p>
          <p className="text-xs text-gray-500 mt-1">
            {streak >= 7 ? 'Max weekly bonus active' : streak >= 3 ? '+50 XP daily bonus' : 'Keep logging in!'}
          </p>
        </div>
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <Flame
            className={`w-12 h-12 ${intensity >= 3 ? 'text-orange-400' : 'text-gray-600'}`}
            style={{
              filter: intensity >= 3 ? 'drop-shadow(0 0 12px rgba(251,146,60,0.6))' : undefined,
            }}
          />
        </motion.div>
      </div>
      <div className="flex gap-1 mt-4">
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-full transition-all ${
              i < streak ? 'bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.5)]' : 'bg-cyber-surface'
            }`}
          />
        ))}
      </div>
    </GlassPanel>
  );
}
