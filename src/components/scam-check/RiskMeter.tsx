import { motion } from 'framer-motion';
import type { ScamRiskLevel } from '@/types/scamCheck';
import { getRiskTheme } from '@/utils/scamRiskTheme';

interface RiskMeterProps {
  score: number;
  riskLevel: ScamRiskLevel;
}

/** Animated circular + bar risk meter with level-based neon colors */
export function RiskMeter({ score, riskLevel }: RiskMeterProps) {
  const theme = getRiskTheme(riskLevel);
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className={`flex flex-col items-center p-6 rounded-2xl border ${theme.border} ${theme.bg} ${theme.glow}`}>
      <div className="relative w-36 h-36">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="8"
          />
          <motion.circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="url(#riskGrad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
          <defs>
            <linearGradient id="riskGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={riskLevel === 'low' ? '#34d399' : riskLevel === 'medium' ? '#fbbf24' : riskLevel === 'high' ? '#fb923c' : '#f87171'} />
              <stop offset="100%" stopColor={riskLevel === 'critical' ? '#dc2626' : '#22d3ee'} />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className={`font-display text-4xl ${theme.color}`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            {score}%
          </motion.span>
          <span className="text-xs text-gray-500 uppercase tracking-wider">Scam Score</span>
        </div>
      </div>
      <motion.p
        className={`font-display text-lg mt-4 ${theme.color}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {theme.label}
      </motion.p>
      <div className="w-full mt-4 h-2 rounded-full bg-cyber-bg/80 overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${theme.meterGradient}`}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
