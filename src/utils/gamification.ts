/** XP and level calculations — single source of truth for progression */

export const XP_PER_LEVEL = 500;

export function xpForLevel(level: number): number {
  return level * XP_PER_LEVEL;
}

export function levelFromXp(xp: number): number {
  return Math.max(1, Math.floor(xp / XP_PER_LEVEL) + 1);
}

export function xpProgressInLevel(xp: number): { current: number; max: number; percent: number } {
  const level = levelFromXp(xp);
  const xpAtLevelStart = (level - 1) * XP_PER_LEVEL;
  const current = xp - xpAtLevelStart;
  return {
    current,
    max: XP_PER_LEVEL,
    percent: Math.min(100, (current / XP_PER_LEVEL) * 100),
  };
}

export function analyzePassword(password: string): {
  score: number;
  label: string;
  crackTime: string;
  vulnerabilities: string[];
  suggestions: string[];
} {
  let score = 0;
  const vulnerabilities: string[] = [];
  const suggestions: string[] = [];

  if (password.length >= 12) score += 25;
  else if (password.length >= 8) score += 15;
  else {
    vulnerabilities.push('Too short — aim for 12+ characters');
    suggestions.push('Add more characters to increase entropy');
  }

  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 15;
  else suggestions.push('Mix uppercase and lowercase letters');

  if (/\d/.test(password)) score += 15;
  else suggestions.push('Add numbers');

  if (/[^a-zA-Z0-9]/.test(password)) score += 15;
  else suggestions.push('Add symbols like ! @ # $');

  const common = ['password', '123456', 'qwerty', 'letmein', 'admin'];
  if (common.some((c) => password.toLowerCase().includes(c))) {
    score -= 30;
    vulnerabilities.push('Contains common dictionary word');
    suggestions.push('Avoid common words and patterns');
  }

  if (/(.)\1{2,}/.test(password)) {
    score -= 10;
    vulnerabilities.push('Repeated characters weaken entropy');
  }

  if (password.length >= 16) score += 20;

  score = Math.max(0, Math.min(100, score));

  const labels: [number, string][] = [
    [20, 'Critical'],
    [40, 'Weak'],
    [60, 'Fair'],
    [80, 'Strong'],
    [95, 'Fortress'],
    [100, 'Fortress'],
  ];
  const label = labels.find(([min]) => score <= min)?.[1] ?? 'Fortress';

  const crackTimes: [number, string][] = [
    [20, 'Instant — seconds'],
    [40, 'Minutes to hours'],
    [60, 'Days to weeks'],
    [80, 'Years to centuries'],
    [100, 'Heat-death of universe scale'],
  ];
  const crackTime = crackTimes.find(([min]) => score <= min)?.[1] ?? 'Centuries+';

  return { score, label, crackTime, vulnerabilities, suggestions };
}
