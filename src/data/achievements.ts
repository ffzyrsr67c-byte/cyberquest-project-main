import type { Achievement } from '@/types';

export const achievements: Achievement[] = [
  {
    id: 'first-blood',
    title: 'First Blood',
    description: 'Complete your first challenge',
    icon: '🎯',
    xpBonus: 50,
    unlocked: false,
  },
  {
    id: 'phish-hunter',
    title: 'Phish Hunter',
    description: 'Score 100% on Phishing Detector',
    icon: '🎣',
    xpBonus: 100,
    unlocked: false,
  },
  {
    id: 'password-master',
    title: 'Password Master',
    description: 'Create a password rated "Fortress"',
    icon: '🔐',
    xpBonus: 75,
    unlocked: false,
  },
  {
    id: 'network-novice',
    title: 'Network Novice',
    description: 'Finish all networking mini-missions',
    icon: '🌐',
    xpBonus: 150,
    unlocked: false,
  },
  {
    id: 'week-warrior',
    title: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    icon: '🔥',
    xpBonus: 200,
    unlocked: false,
  },
  {
    id: 'ghost-whisperer',
    title: 'Ghost Whisperer',
    description: 'Ask Ghost 10 questions',
    icon: '👻',
    xpBonus: 80,
    unlocked: false,
  },
];
