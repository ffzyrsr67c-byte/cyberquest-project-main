import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { GlassPanel } from '@/components/ui/GlassPanel';

export function ScamAnalysisLoading() {
  return (
    <GlassPanel className="border-cyber-purple/30 text-center py-12">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="inline-block mb-4"
      >
        <Shield className="w-14 h-14 text-cyber-cyan" />
      </motion.div>
      <p className="font-display text-cyber-cyan tracking-widest text-sm mb-4">
        SCANNING THREAT SIGNATURES...
      </p>
      <div className="max-w-xs mx-auto space-y-2">
        {['Pattern matching', 'URL analysis', 'Social engineering detection'].map((step, i) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.4 }}
            className="flex items-center gap-2 text-xs text-gray-500"
          >
            <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
            {step}
          </motion.div>
        ))}
      </div>
      <div className="mt-6 h-1 max-w-xs mx-auto bg-cyber-surface rounded overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-cyber-cyan to-cyber-purple"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />
      </div>
    </GlassPanel>
  );
}
