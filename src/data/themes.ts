export interface CyberTheme {
  id: string;
  name: string;
  description: string;
  unlockAtLevel?: number;
  unlockAtXp?: number;
  vars: Record<string, string>;
}

/** CSS variables applied to document.documentElement */
export const CYBER_THEMES: CyberTheme[] = [
  {
    id: 'neon-default',
    name: 'Neon Default',
    description: 'Classic cyan & purple cyber glow',
    vars: {
      '--cq-accent': '#22d3ee',
      '--cq-accent-2': '#a855f7',
      '--cq-glow': 'rgba(34, 211, 238, 0.35)',
    },
  },
  {
    id: 'matrix-green',
    name: 'Matrix Green',
    description: 'Unlock at Level 3',
    unlockAtLevel: 3,
    vars: {
      '--cq-accent': '#34d399',
      '--cq-accent-2': '#10b981',
      '--cq-glow': 'rgba(52, 211, 153, 0.35)',
    },
  },
  {
    id: 'purple-haze',
    name: 'Purple Haze',
    description: 'Unlock at Level 5',
    unlockAtLevel: 5,
    vars: {
      '--cq-accent': '#c084fc',
      '--cq-accent-2': '#e879f9',
      '--cq-glow': 'rgba(192, 132, 252, 0.4)',
    },
  },
  {
    id: 'blood-protocol',
    name: 'Blood Protocol',
    description: 'Unlock at Level 8',
    unlockAtLevel: 8,
    vars: {
      '--cq-accent': '#f87171',
      '--cq-accent-2': '#fb923c',
      '--cq-glow': 'rgba(248, 113, 113, 0.35)',
    },
  },
  {
    id: 'golden-ops',
    name: 'Golden Ops',
    description: 'Unlock at 5000 XP',
    unlockAtXp: 5000,
    vars: {
      '--cq-accent': '#fbbf24',
      '--cq-accent-2': '#f59e0b',
      '--cq-glow': 'rgba(251, 191, 36, 0.4)',
    },
  },
];

export function getThemeById(id: string): CyberTheme | undefined {
  return CYBER_THEMES.find((t) => t.id === id);
}
