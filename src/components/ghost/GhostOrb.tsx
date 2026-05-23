import { motion } from 'framer-motion';

interface GhostOrbProps {
  onClick: () => void;
  isOpen: boolean;
  hasNotification?: boolean;
}

/** Floating holographic orb — Ghost's physical presence */
export function GhostOrb({ onClick, isOpen, hasNotification }: GhostOrbProps) {
  if (isOpen) return null;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Open Ghost mentor"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Outer glow rings */}
      <span className="absolute inset-0 -m-3 rounded-full bg-cyber-cyan/20 blur-xl animate-pulse" />
      <span className="absolute inset-0 -m-1 rounded-full border border-cyber-purple/40 animate-ping opacity-30" />

      <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-cyber-purple via-cyber-blue to-cyber-cyan p-[2px] shadow-neon-purple animate-float">
        <div className="w-full h-full rounded-full bg-cyber-bg/90 flex items-center justify-center overflow-hidden">
          <motion.div
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyber-cyan/80 to-cyber-purple/80"
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.85, 1, 0.85],
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute w-20 h-1 bg-cyber-cyan/40 blur-sm"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </div>

      {hasNotification && (
        <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-cyber-danger border-2 border-cyber-bg flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        </span>
      )}

      <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-display text-cyber-cyan opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        GHOST
      </span>
    </motion.button>
  );
}
