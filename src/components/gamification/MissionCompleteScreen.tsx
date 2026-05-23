import { motion } from 'framer-motion';
import { Trophy, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { rankFromXp } from '@/data/ranks';

interface MissionCompleteScreenProps {
  title: string;
  xpEarned: number;
  totalXp: number;
  onContinue?: () => void;
}

export function MissionCompleteScreen({
  title,
  xpEarned,
  totalXp,
  onContinue,
}: MissionCompleteScreenProps) {
  const rank = rankFromXp(totalXp);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative text-center py-12 px-6 overflow-hidden rounded-2xl glass-panel border-cyber-cyan/30"
    >
      <div className="absolute inset-0 cyber-grid-bg opacity-30 pointer-events-none" />
      {[...Array(12)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute w-1 h-1 rounded-full bg-cyber-cyan"
          style={{ left: `${10 + (i * 7) % 80}%`, top: `${15 + (i * 11) % 70}%` }}
          animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', delay: 0.2 }}
      >
        <Trophy className="w-20 h-20 text-cyber-warning mx-auto mb-4 drop-shadow-[0_0_20px_rgba(251,191,36,0.5)]" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-display text-cyber-cyan tracking-[0.3em] text-xs mb-2"
      >
        MISSION COMPLETE
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="font-display text-3xl mb-4"
      >
        {title}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/40 mb-4"
      >
        <Star className="w-5 h-5 text-cyber-warning" />
        <span className="font-display text-2xl text-cyber-cyan">+{xpEarned} XP</span>
      </motion.div>

      <p className={`text-sm mb-8 ${rank.color}`}>
        {rank.icon} {rank.name} · {totalXp.toLocaleString()} total XP
      </p>

      <div className="flex flex-wrap gap-3 justify-center">
        {onContinue ? (
          <Button onClick={onContinue} glow>
            Continue <ArrowRight className="w-4 h-4" />
          </Button>
        ) : null}
        <Link to="/dashboard">
          <Button variant="secondary">Dashboard</Button>
        </Link>
        <Link to="/challenges">
          <Button variant="ghost">More Missions</Button>
        </Link>
      </div>
    </motion.div>
  );
}
