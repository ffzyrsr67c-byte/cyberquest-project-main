import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useGhost } from '@/context/GhostContext';

interface GhostHelpButtonProps {
  className?: string;
  variant?: 'inline' | 'banner';
}

/** In-game "Need Help?" — opens Ghost with contextual hint */
export function GhostHelpButton({ className = '', variant = 'inline' }: GhostHelpButtonProps) {
  const { requestHint, isTyping } = useGhost();

  if (variant === 'banner') {
    return (
      <motion.button
        type="button"
        onClick={() => requestHint()}
        disabled={isTyping}
        whileHover={{ scale: 1.01 }}
        className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-cyber-purple/40 bg-cyber-purple/10 text-cyber-purple text-sm font-medium hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-colors disabled:opacity-50 ${className}`}
      >
        <Sparkles className="w-4 h-4" />
        Need Help? Ask Ghost
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={() => requestHint()}
      disabled={isTyping}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-cyber-purple/40 text-cyber-purple hover:bg-cyber-purple/10 hover:text-cyber-cyan hover:border-cyber-cyan/40 transition-all disabled:opacity-50 ${className}`}
    >
      <Sparkles className="w-3.5 h-3.5" />
      Need Help?
    </motion.button>
  );
}
