import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import type { UserProfile, UserProgress } from '@/types';
import { normalizeProgress } from '@/utils/progressMigration';
import { db, isFirebaseConfigured } from './config';

const PROGRESS_KEY = 'cyberquest_progress';

export const defaultProgress = (): UserProgress => ({
  xp: 0,
  level: 1,
  streak: 0,
  lastActiveDate: new Date().toISOString().split('T')[0],
  completedChallengeIds: [],
  achievementIds: [],
  dailyMissionsCompleted: 0,
  unlockedThemeIds: ['neon-default'],
  activeTitleId: 'rookie',
  unlockedTitleIds: ['rookie'],
  completedMilestoneIds: [],
});

export async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  if (!isFirebaseConfigured || !db) {
    return loadLocalProfile(uid);
  }
  const ref = doc(db, 'users', uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return snap.data() as UserProfile;
}

export async function createUserProfile(
  uid: string,
  email: string,
  displayName: string,
  photoURL?: string
): Promise<UserProfile> {
  const profile: UserProfile = {
    uid,
    email,
    displayName,
    photoURL,
    bio: '',
    avatarTheme: 'neon-default',
    createdAt: new Date().toISOString(),
    progress: defaultProgress(),
  };

  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'users', uid), profile);
  } else {
    saveLocalProfile(profile);
  }
  return profile;
}

export async function saveUserProgress(uid: string, progress: UserProgress): Promise<void> {
  if (isFirebaseConfigured && db) {
    await updateDoc(doc(db, 'users', uid), { progress });
  } else {
    const profile = loadLocalProfile(uid);
    if (profile) {
      profile.progress = progress;
      saveLocalProfile(profile);
    }
  }
}

function loadLocalProfile(uid: string): UserProfile | null {
  const raw = localStorage.getItem(`${PROGRESS_KEY}_${uid}`);
  if (!raw) return null;
  const profile = JSON.parse(raw) as UserProfile;
  profile.progress = normalizeProgress(profile.progress);
  return profile;
}

function saveLocalProfile(profile: UserProfile): void {
  localStorage.setItem(`${PROGRESS_KEY}_${profile.uid}`, JSON.stringify(profile));
}

export function getOrCreateLocalProgress(uid: string, displayName: string, email: string): UserProfile {
  let profile = loadLocalProfile(uid);
  if (!profile) {
    profile = {
      uid,
      email,
      displayName,
      avatarTheme: 'neon-default',
      createdAt: new Date().toISOString(),
      progress: defaultProgress(),
    };
    saveLocalProfile(profile);
  } else {
    profile.progress = normalizeProgress(profile.progress);
    saveLocalProfile(profile);
  }
  return profile;
}
