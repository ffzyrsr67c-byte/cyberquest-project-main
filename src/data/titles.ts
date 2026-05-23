import type { PlayerRankId } from './ranks';

export interface UnlockableTitle {
  id: string;
  label: string;
  description: string;
  unlockAtXp?: number;
  unlockRank?: PlayerRankId;
  unlockAchievement?: string;
}

export const UNLOCKABLE_TITLES: UnlockableTitle[] = [
  { id: 'rookie', label: 'Rookie Operative', description: 'Default starter title' },
  { id: 'phish-slayer', label: 'Phish Slayer', description: 'Complete Phishing Detector', unlockAchievement: 'phish-hunter' },
  { id: 'vault-keeper', label: 'Vault Keeper', description: 'Craft a Fortress password', unlockAchievement: 'password-master' },
  { id: 'net-runner', label: 'Net Runner', description: 'Finish networking missions', unlockAchievement: 'network-novice' },
  { id: 'streak-ghost', label: 'Streak Phantom', description: '7-day login streak', unlockAchievement: 'week-warrior' },
  { id: 'analyst', label: 'Threat Analyst', description: 'Reach Analyst rank', unlockRank: 'analyst' },
  { id: 'hunter', label: 'Scam Hunter', description: 'Reach Hunter rank', unlockRank: 'hunter' },
  { id: 'sentinel', label: 'Digital Sentinel', description: 'Reach Sentinel rank', unlockRank: 'sentinel' },
  { id: 'ghost-title', label: 'Shadow Ghost', description: 'Reach Ghost rank', unlockRank: 'ghost' },
  { id: 'elite', label: 'Cyber Elite', description: 'Reach Cyber Elite rank', unlockRank: 'cyber-elite' },
];
