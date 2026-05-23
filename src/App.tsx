import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { ProgressProvider } from '@/context/ProgressContext';
import { SettingsProvider } from '@/context/SettingsContext';
import { GamificationProvider } from '@/context/GamificationContext';
import { GhostProvider } from '@/context/GhostContext';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { GamificationOverlay } from '@/components/gamification/GamificationOverlay';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage } from '@/pages/LoginPage';
import { SignupPage } from '@/pages/SignupPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { ChallengesPage } from '@/pages/ChallengesPage';
import { ChallengePlayPage } from '@/pages/ChallengePlayPage';
import { LeaderboardPage } from '@/pages/LeaderboardPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { ScamCheckPage } from '@/pages/ScamCheckPage';

export default function App() {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 1600);
    return () => clearTimeout(t);
  }, []);

  if (booting) {
    return <LoadingScreen />;
  }

  return (
    <BrowserRouter>
      <AuthProvider>
        <SettingsProvider>
          <GamificationProvider>
            <ProgressProvider>
              <GhostProvider>
                <GamificationOverlay />
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/signup" element={<SignupPage />} />
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <DashboardPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="/scam-check" element={<ScamCheckPage />} />
                  <Route path="/challenges" element={<ChallengesPage />} />
                  <Route path="/challenges/:slug" element={<ChallengePlayPage />} />
                  <Route path="/leaderboard" element={<LeaderboardPage />} />
                  <Route
                    path="/profile"
                    element={
                      <ProtectedRoute>
                        <ProfilePage />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </GhostProvider>
            </ProgressProvider>
          </GamificationProvider>
        </SettingsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
