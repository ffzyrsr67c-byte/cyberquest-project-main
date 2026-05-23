import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Chrome } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Button } from '@/components/ui/Button';
import { signInWithEmail, signInWithGoogle } from '@/lib/firebase/authService';
import { useAuth } from '@/context/AuthContext';
import { getOrCreateLocalProgress } from '@/lib/firebase/userService';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { setProfile, setUser } = useAuth();

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? '/dashboard';

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await signInWithEmail(email, password);
      const profile = getOrCreateLocalProgress(
        user.uid,
        user.displayName ?? 'Agent',
        user.email ?? email
      );
      setUser(user);
      setProfile(profile);
      navigate(from, { replace: true });
    } catch {
      setError('Login failed. In demo mode, any email/password works.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      const user = await signInWithGoogle();
      const profile = getOrCreateLocalProgress(
        user.uid,
        user.displayName ?? 'Agent',
        user.email ?? ''
      );
      setUser(user);
      setProfile(profile);
      navigate(from, { replace: true });
    } catch {
      setError('Google sign-in failed. Check Firebase configuration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout showGhost={false}>
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <GlassPanel>
            <h1 className="font-display text-2xl text-center mb-2 neon-text">Access Terminal</h1>
            <p className="text-gray-500 text-center text-sm mb-8">Authenticate to enter CyberQuest</p>

            {error && (
              <p className="text-cyber-danger text-sm mb-4 text-center bg-cyber-danger/10 py-2 rounded-lg">
                {error}
              </p>
            )}

            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider">Email</label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-cyber-bg border border-cyber-border rounded-xl focus:border-cyber-cyan focus:outline-none"
                    placeholder="agent@cyberquest.app"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider">Password</label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-cyber-bg border border-cyber-border rounded-xl focus:border-cyber-cyan focus:outline-none"
                  />
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={loading} glow>
                {loading ? 'Authenticating...' : 'Login'}
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-cyber-border" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-cyber-surface text-gray-500">OR</span>
              </div>
            </div>

            <Button variant="secondary" className="w-full" onClick={handleGoogle} disabled={loading}>
              <Chrome className="w-5 h-5" />
              Continue with Google
            </Button>

            <p className="text-center text-sm text-gray-500 mt-6">
              New operative?{' '}
              <Link to="/signup" className="text-cyber-cyan hover:underline">
                Sign up
              </Link>
            </p>
          </GlassPanel>
        </motion.div>
      </div>
    </Layout>
  );
}
