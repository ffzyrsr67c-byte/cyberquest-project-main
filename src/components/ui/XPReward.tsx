import { motion, AnimatePresence } from 'framer-motion';
import { Zap } from 'lucide-react';

interface XPRewardProps {
  amount: number;
  show: boolean;
  onComplete?: () => void;
}

/** Celebratory XP popup after completing challenges */
export function XPReward({ amount, show, onComplete }: XPRewardProps) {
  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.2, y: -40 }}
          className="fixed top-1/3 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-2 px-6 py-3 rounded-2xl glass-panel border-cyber-cyan shadow-neon"
        >
          <Zap className="w-6 h-6 text-cyber-warning fill-cyber-warning" />
          <span className="font-display text-2xl text-cyber-cyan">+{amount} XP</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
