import type { ScamRiskLevel } from '@/types/scamCheck';

export interface RiskTheme {
  label: string;
  color: string;
  border: string;
  bg: string;
  glow: string;
  meterGradient: string;
}

export const riskThemes: Record<ScamRiskLevel, RiskTheme> = {
  low: {
    label: 'Low Risk',
    color: 'text-cyber-green',
    border: 'border-cyber-green/40',
    bg: 'bg-cyber-green/10',
    glow: 'shadow-[0_0_25px_rgba(52,211,153,0.25)]',
    meterGradient: 'from-cyber-green to-cyber-cyan',
  },
  medium: {
    label: 'Medium Risk',
    color: 'text-cyber-warning',
    border: 'border-cyber-warning/40',
    bg: 'bg-cyber-warning/10',
    glow: 'shadow-[0_0_25px_rgba(251,191,36,0.25)]',
    meterGradient: 'from-cyber-warning to-orange-400',
  },
  high: {
    label: 'High Risk',
    color: 'text-orange-400',
    border: 'border-orange-400/50',
    bg: 'bg-orange-500/10',
    glow: 'shadow-[0_0_30px_rgba(251,146,60,0.35)]',
    meterGradient: 'from-orange-400 to-cyber-danger',
  },
  critical: {
    label: 'Critical Threat',
    color: 'text-cyber-danger',
    border: 'border-cyber-danger/50',
    bg: 'bg-cyber-danger/10',
    glow: 'shadow-[0_0_35px_rgba(248,113,113,0.4)]',
    meterGradient: 'from-cyber-danger to-red-600',
  },
};

export function getRiskTheme(level: ScamRiskLevel): RiskTheme {
  return riskThemes[level];
}
