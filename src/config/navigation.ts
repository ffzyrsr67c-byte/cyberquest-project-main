import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  Gamepad2,
  ScanSearch,
  Trophy,
  User,
  Home,
} from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  /** Show in top navbar */
  navbar?: boolean;
  /** Show in sidebar */
  sidebar?: boolean;
  /** Highlight as new feature */
  badge?: string;
}

/** Shared navigation config for navbar + sidebar */
export const appNavItems: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, navbar: true, sidebar: true },
  { to: '/scam-check', label: 'Scam Check', icon: ScanSearch, navbar: true, sidebar: true, badge: 'NEW' },
  { to: '/challenges', label: 'Challenges', icon: Gamepad2, navbar: true, sidebar: true },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy, navbar: true, sidebar: true },
  { to: '/profile', label: 'Profile', icon: User, navbar: false, sidebar: true },
];

export const publicNavItems: NavItem[] = [
  { to: '/#features', label: 'Features', icon: Home, navbar: true },
  { to: '/scam-check', label: 'Scam Check', icon: ScanSearch, navbar: true, badge: 'NEW' },
  { to: '/#stats', label: 'Stats', icon: Home, navbar: true },
  { to: '/#testimonials', label: 'Reviews', icon: Home, navbar: true },
];
