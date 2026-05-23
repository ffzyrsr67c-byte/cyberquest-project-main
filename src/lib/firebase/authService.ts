import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from './config';

const googleProvider = new GoogleAuthProvider();

export async function signUpWithEmail(
  email: string,
  password: string,
  displayName: string
): Promise<User> {
  if (!isFirebaseConfigured || !auth) {
    return createDemoUser(email, displayName);
  }
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName });
  return cred.user;
}

export async function signInWithEmail(email: string, password: string): Promise<User> {
  if (!isFirebaseConfigured || !auth) {
    return createDemoUser(email, 'Demo User');
  }
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function signInWithGoogle(): Promise<User> {
  if (!isFirebaseConfigured || !auth) {
    return createDemoUser('demo@cyberquest.app', 'Ghost Operative');
  }
  const cred = await signInWithPopup(auth, googleProvider);
  return cred.user;
}

export async function signOut(): Promise<void> {
  if (auth) await firebaseSignOut(auth);
  localStorage.removeItem('cyberquest_demo_user');
}

/** Demo mode user when Firebase is not configured */
function createDemoUser(email: string, displayName: string): User {
  const demo = {
    uid: 'demo-' + btoa(email).slice(0, 12),
    email,
    displayName,
    photoURL: null,
  };
  localStorage.setItem('cyberquest_demo_user', JSON.stringify(demo));
  return demo as unknown as User;
}

export function getDemoUser(): User | null {
  const raw = localStorage.getItem('cyberquest_demo_user');
  if (!raw) return null;
  return JSON.parse(raw) as User;
}
