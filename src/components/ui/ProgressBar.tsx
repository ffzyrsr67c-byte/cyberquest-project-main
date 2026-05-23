import { motion } from 'framer-motion';

interface ProgressBarProps {
  percent: number;
  color?: 'cyan' | 'purple' | 'green';
  label?: string;
  showPercent?: boolean;
}

const colors = {
  cyan: 'from-cyber-cyan to-cyber-blue',
  purple: 'from-cyber-purple to-cyber-pink',
  green: 'from-cyber-green to-cyber-cyan',
};

export function ProgressBar({
  percent,
  color = 'cyan',
  label,
  showPercent = true,
}: ProgressBarProps) {
  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex justify-between text-sm mb-1.5 text-gray-400">
          {label && <span>{label}</span>}
          {showPercent && <span className="font-mono text-cyber-cyan">{Math.round(percent)}%</span>}
        </div>
      )}
      <div className="h-2.5 rounded-full bg-cyber-surface overflow-hidden border border-cyber-border">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${colors[color]} shadow-neon`}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, percent)}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
