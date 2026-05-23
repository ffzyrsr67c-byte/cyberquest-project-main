import { motion } from 'framer-motion';
import { User, Volume2, VolumeX, Palette, Award, Lock } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { useAuth } from '@/context/AuthContext';
import { useProgress } from '@/context/ProgressContext';
import { useSettings } from '@/context/SettingsContext';
import { xpProgressInLevel } from '@/utils/gamification';
import { rankFromXp } from '@/data/ranks';
import { CYBER_THEMES } from '@/data/themes';
import { UNLOCKABLE_TITLES } from '@/data/titles';
import { isFirebaseConfigured } from '@/lib/firebase/config';
import { useGamification } from '@/context/GamificationContext';

export function ProfilePage() {
  const { profile, user } = useAuth();
  const { progress, setActiveTitle } = useProgress();
  const { soundEnabled, setSoundEnabled, theme, setTheme } = useSettings();
  const { playSound } = useGamification();
  const xpProg = xpProgressInLevel(progress.xp);
  const rank = rankFromXp(progress.xp);

  return (
    <Layout showSidebar>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <GlassPanel>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyber-cyan to-cyber-purple flex items-center justify-center shadow-neon">
                <User className="w-10 h-10" />
              </div>
              <div>
                <h1 className="font-display text-2xl">{profile?.displayName ?? user?.displayName}</h1>
                <p className="text-gray-500 text-sm">{profile?.email ?? user?.email}</p>
                <p className={`font-display text-sm mt-1 ${rank.color}`}>
                  {rank.icon} {rank.name} · Level {progress.level}
                </p>
              </div>
            </div>
            <ProgressBar
              percent={xpProg.percent}
              label={`Progress to Level ${progress.level + 1}`}
            />
          </GlassPanel>

          <GlassPanel>
            <h2 className="font-display text-lg text-cyber-warning mb-4 flex items-center gap-2">
              <Award className="w-5 h-5" /> Unlockable Titles
            </h2>
            <div className="grid sm:grid-cols-2 gap-2">
              {UNLOCKABLE_TITLES.map((t) => {
                const unlocked = progress.unlockedTitleIds.includes(t.id);
                const active = progress.activeTitleId === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => {
                      setActiveTitle(t.id);
                      playSound('click');
                    }}
                    className={`p-3 rounded-xl border text-left text-sm transition-all ${
                      active
                        ? 'border-cyber-cyan bg-cyber-cyan/10'
                        : unlocked
                          ? 'border-cyber-border hover:border-cyber-cyan/50'
                          : 'border-cyber-border/50 opacity-50'
                    }`}
                  >
                    <span className="font-semibold flex items-center gap-2">
                      {!unlocked && <Lock className="w-3 h-3" />}
                      {t.label}
                      {active && <Badge variant="cyan">Active</Badge>}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">{t.description}</p>
                  </button>
                );
              })}
            </div>
          </GlassPanel>

          <GlassPanel>
            <h2 className="font-display text-lg text-cyber-purple mb-4 flex items-center gap-2">
              <Palette className="w-5 h-5" /> Cyber Themes
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {CYBER_THEMES.map((t) => {
                const unlocked = progress.unlockedThemeIds.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => {
                      setTheme(t.id);
                      playSound('click');
                    }}
                    className={`p-3 rounded-xl border text-sm transition-all ${
                      theme === t.id
                        ? 'border-cyber-cyan bg-cyber-cyan/10 shadow-neon'
                        : unlocked
                          ? 'border-cyber-border hover:border-cyber-cyan/50'
                          : 'opacity-50'
                    }`}
                  >
                    {!unlocked && <Lock className="w-3 h-3 mb-1 text-gray-500" />}
                    {t.name}
                    <p className="text-[10px] text-gray-500 mt-1">{t.description}</p>
                  </button>
                );
              })}
            </div>
          </GlassPanel>

          <GlassPanel>
            <h2 className="font-display text-lg mb-4 flex items-center gap-2">
              {soundEnabled ? <Volume2 className="text-cyber-cyan" /> : <VolumeX />}
              Sound Effects
            </h2>
            <button
              type="button"
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                if (!soundEnabled) playSound('click');
              }}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                soundEnabled ? 'bg-cyber-cyan' : 'bg-gray-600'
              }`}
            >
              <span
                className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-all ${
                  soundEnabled ? 'left-8' : 'left-1'
                }`}
              />
            </button>
            <p className="text-xs text-gray-500 mt-2">XP gains, level-ups, and achievement sounds</p>
          </GlassPanel>

          <GlassPanel className="text-sm text-gray-500">
            <p>Firebase: {isFirebaseConfigured ? 'Connected' : 'Demo mode'}</p>
            <p className="mt-1">UID: {user?.uid ?? '—'}</p>
          </GlassPanel>
        </motion.div>
      </div>
    </Layout>
  );
}
