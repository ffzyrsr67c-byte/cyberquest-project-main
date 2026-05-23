import { motion } from 'framer-motion';
import { CyberQuestLogo } from '@/components/brand/CyberQuestLogo';

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-cyber-bg overflow-hidden">
      <div className="absolute inset-0 cyber-grid-bg opacity-40" />
      <motion.div
        className="absolute w-96 h-96 rounded-full bg-cyber-cyan/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mb-8"
      >
        <CyberQuestLogo size="lg" linkToHome={false} />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="font-display text-cyber-cyan tracking-[0.4em] text-xs relative z-10"
      >
        INITIALIZING SYSTEMS
      </motion.p>

      <div className="mt-8 w-56 h-1 bg-cyber-surface rounded-full overflow-hidden relative z-10">
        <motion.div
          className="h-full bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-cyan"
          initial={{ width: '0%', x: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
}
