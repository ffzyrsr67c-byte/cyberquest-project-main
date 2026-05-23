import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '@/lib/firebase/config';
import { getDemoUser } from '@/lib/firebase/authService';
import {
  createUserProfile,
  fetchUserProfile,
  getOrCreateLocalProgress,
} from '@/lib/firebase/userService';
import type { UserProfile } from '@/types';

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  setProfile: (profile: UserProfile | null) => void;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = async (u: User) => {
    let p = await fetchUserProfile(u.uid);
    if (!p) {
      if (isFirebaseConfigured) {
        p = await createUserProfile(u.uid, u.email ?? '', u.displayName ?? 'Agent');
      } else {
        p = getOrCreateLocalProgress(u.uid, u.displayName ?? 'Agent', u.email ?? '');
      }
    }
    setProfile(p);
  };

  const refreshProfile = async () => {
    if (user) await loadProfile(user);
  };

  useEffect(() => {
    if (!isFirebaseConfigured) {
      const demo = getDemoUser();
      if (demo) {
        setUser(demo);
        loadProfile(demo).finally(() => setLoading(false));
      } else {
        setLoading(false);
      }
      return;
    }

    if (!auth) {
      setLoading(false);
      return;
    }

    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) await loadProfile(u);
      else setProfile(null);
      setLoading(false);
    });
    return unsub;
  }, []);

  return (
    <AuthContext.Provider value={{ user, profile, loading, setUser, setProfile, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
