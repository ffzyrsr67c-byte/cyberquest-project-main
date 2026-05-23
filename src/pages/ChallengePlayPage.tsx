import { useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Lock } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { PhishingDetector } from '@/components/games/PhishingDetector';
import { PasswordAnalyzer } from '@/components/games/PasswordAnalyzer';
import { FakeWebsiteSpotter } from '@/components/games/FakeWebsiteSpotter';
import { NetworkSimulator } from '@/components/games/NetworkSimulator';
import { getChallengeBySlug, getChallengeById, isChallengeUnlocked } from '@/data/challenges';
import { GhostHelpButton } from '@/components/ghost/GhostHelpButton';
import { MissionCompleteScreen } from '@/components/gamification/MissionCompleteScreen';
import { useProgress } from '@/context/ProgressContext';

type GameProps = {
  onComplete?: () => void;
  onFortress?: () => void;
  difficulty?: 'beginner' | 'intermediate' | 'expert' | 'advanced';
};

const gameComponents: Record<string, React.ComponentType<GameProps>> = {
  'phishing-detector': PhishingDetector,
  'password-analyzer': PasswordAnalyzer,
  'fake-website-spotter': FakeWebsiteSpotter,
  'network-simulator': NetworkSimulator,
};

export function ChallengePlayPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const { completeChallenge, unlockAchievement, progress } = useProgress();
  const [finished, setFinished] = useState(false);

  const challengeId = searchParams.get('id');
  const challenge =
    (challengeId ? getChallengeById(challengeId) : undefined) ??
    (slug ? getChallengeBySlug(slug) : undefined);

  const GameComponent = slug ? gameComponents[slug] : undefined;
  const unlocked = challenge ? isChallengeUnlocked(challenge, progress) : false;

  const handleComplete = () => {
    if (!challenge || finished) return;
    setFinished(true);
    completeChallenge(challenge.id, challenge.xpReward, challenge.title);
    if (challenge.category === 'phishing') {
      unlockAchievement('phish-hunter', 100);
    }
    if (progress.completedChallengeIds.length === 0) {
      unlockAchievement('first-blood', 50);
    }
  };

  if (!challenge || !GameComponent) {
    return (
      <Layout showSidebar>
        <div className="max-w-xl mx-auto px-4 py-20 text-center">
          <GlassPanel>
            <p className="mb-4">Challenge not found.</p>
            <Link to="/challenges">
              <Button>Back to Challenges</Button>
            </Link>
          </GlassPanel>
        </div>
      </Layout>
    );
  }

  if (!unlocked) {
    return (
      <Layout showSidebar>
        <div className="max-w-xl mx-auto px-4 py-20 text-center">
          <GlassPanel>
            <Lock className="w-12 h-12 text-gray-500 mx-auto mb-4" />
            <h2 className="font-display text-xl mb-2">Mission Locked</h2>
            <p className="text-gray-500 mb-6">Level up to unlock {challenge.difficulty} missions.</p>
            <Link to="/challenges">
              <Button>Back to Arena</Button>
            </Link>
          </GlassPanel>
        </div>
      </Layout>
    );
  }

  return (
    <Layout showSidebar>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Link
          to="/challenges"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-cyber-cyan mb-6 text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Arena
        </Link>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant="purple">{challenge.difficulty}</Badge>
              <Badge variant="cyan">+{challenge.xpReward} XP</Badge>
            </div>
            <h1 className="font-display text-3xl text-cyber-cyan mb-2">{challenge.title}</h1>
            <p className="text-gray-400">{challenge.description}</p>
          </div>

          {!finished && <GhostHelpButton variant="banner" className="mb-6" />}

          {finished ? (
            <MissionCompleteScreen
              title={challenge.title}
              xpEarned={challenge.xpReward}
              totalXp={progress.xp}
            />
          ) : (
            <GameComponent
              onComplete={handleComplete}
              onFortress={() => unlockAchievement('password-master', 75)}
              difficulty={challenge.difficulty}
            />
          )}
        </motion.div>
      </div>
    </Layout>
  );
}
