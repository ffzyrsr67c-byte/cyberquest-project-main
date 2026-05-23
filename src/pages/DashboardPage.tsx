import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Award, CheckCircle, Zap } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { XPBar } from '@/components/dashboard/XPBar';
import { AnimatedStatCard } from '@/components/dashboard/AnimatedStatCard';
import { MissionCard } from '@/components/dashboard/MissionCard';
import { ProgressChart } from '@/components/dashboard/ProgressChart';
import { AchievementGrid } from '@/components/dashboard/AchievementGrid';
import { ScamCheckPromo } from '@/components/dashboard/ScamCheckPromo';
import { RankBadge } from '@/components/dashboard/RankBadge';
import { MilestonesPanel } from '@/components/dashboard/MilestonesPanel';
import { StreakWidget } from '@/components/dashboard/StreakWidget';
import { useAuth } from '@/context/AuthContext';
import { useProgress } from '@/context/ProgressContext';
import { getRecommendedChallenges } from '@/data/challenges';
import { rankFromXp } from '@/data/ranks';
import { UNLOCKABLE_TITLES } from '@/data/titles';
import { Button } from '@/components/ui/Button';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';

const dailyMissions = [
  { id: 'd0', title: 'Run Scam Check on a suspicious message', xp: 25, href: '/scam-check' },
  { id: 'd1', title: 'Complete 1 phishing scenario', xp: 50, href: '/challenges/phishing-detector' },
  { id: 'd2', title: 'Test a fortress-level password', xp: 40, href: '/challenges/password-analyzer' },
  { id: 'd3', title: 'Finish a networking mission', xp: 60, href: '/challenges/network-simulator' },
];

export function DashboardPage() {
  const { profile, user } = useAuth();
  const { progress, updateStreak } = useProgress();

  useEffect(() => {
    updateStreak();
  }, [updateStreak]);

  const recommended = getRecommendedChallenges(progress, 3);
  const completedCount = progress.completedChallengeIds.length;
  const rank = rankFromXp(progress.xp);
  const activeTitle = UNLOCKABLE_TITLES.find((t) => t.id === progress.activeTitleId);

  return (
    <Layout showSidebar>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <div className="mb-2">
            <Badge variant="purple">
              {rank.icon} {rank.name}
            </Badge>
            </div>
            <h1 className="font-display text-3xl md:text-4xl mb-1">
              Welcome,{' '}
              <span className="neon-text">{profile?.displayName ?? user?.displayName ?? 'Agent'}</span>
            </h1>
            {activeTitle && (
              <p className="text-cyber-purple text-sm">{activeTitle.label}</p>
            )}
            <p className="text-gray-500 mt-1">Command center · {progress.xp.toLocaleString()} XP total</p>
          </div>
          <Link to="/challenges">
            <Button glow className="w-full md:w-auto">
              <Zap className="w-4 h-4" /> Start Mission
            </Button>
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 space-y-6">
            <XPBar xp={progress.xp} level={progress.level} streak={progress.streak} />
            <RankBadge xp={progress.xp} />
          </div>
          <div className="space-y-4">
            <StreakWidget streak={progress.streak} />
            <div className="grid grid-cols-2 gap-4">
              <AnimatedStatCard icon={CheckCircle} label="Missions" value={completedCount} accent="text-cyber-green" delay={0.1} />
              <AnimatedStatCard icon={Award} label="Badges" value={progress.achievementIds.length} accent="text-cyber-purple" delay={0.15} />
              <AnimatedStatCard icon={Target} label="Daily" value={`${progress.dailyMissionsCompleted}/4`} delay={0.2} />
              <AnimatedStatCard icon={Zap} label="Level" value={progress.level} accent="text-cyber-cyan" delay={0.25} />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 space-y-6">
            <ScamCheckPromo />
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-display text-xl text-cyber-cyan">Recommended For You</h2>
                <Link to="/challenges">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {recommended.map((c, i) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <MissionCard
                      challenge={c}
                      completed={progress.completedChallengeIds.includes(c.id)}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
            <ProgressChart xp={progress.xp} />
          </div>

          <div className="space-y-6">
            <GlassPanel>
              <h3 className="font-display text-lg text-cyber-warning mb-4">Daily Missions</h3>
              <ul className="space-y-3">
                {dailyMissions.map((m) => (
                  <li
                    key={m.id}
                    className="flex justify-between items-center text-sm border-b border-cyber-border/50 pb-3 last:border-0 hover:bg-white/5 -mx-2 px-2 rounded-lg transition-colors"
                  >
                    <span className="text-gray-300">{m.title}</span>
                    <Link to={m.href} className="text-cyber-cyan font-mono text-xs hover:underline">
                      +{m.xp} XP
                    </Link>
                  </li>
                ))}
              </ul>
            </GlassPanel>
            <MilestonesPanel progress={progress} />
            <AchievementGrid />
          </div>
        </div>
      </div>
    </Layout>
  );
}
