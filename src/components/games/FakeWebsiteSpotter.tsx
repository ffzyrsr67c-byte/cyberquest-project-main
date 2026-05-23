import { useState, useEffect } from 'react';
import { GhostHelpButton } from '@/components/ghost/GhostHelpButton';
import { useGhost } from '@/context/GhostContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ShieldCheck, ShieldX } from 'lucide-react';
import { getFakeWebsiteScenarios } from '@/data/fakeWebsites';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

interface FakeWebsiteSpotterProps {
  onComplete?: () => void;
  difficulty?: 'beginner' | 'intermediate' | 'expert' | 'advanced';
}

export function FakeWebsiteSpotter({ onComplete, difficulty = 'beginner' }: FakeWebsiteSpotterProps) {
  const sites = getFakeWebsiteScenarios(difficulty).slice(0, 5);
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<'real' | 'fake' | null>(null);
  const [showResult, setShowResult] = useState(false);
  const { reportMistake, clearMistake } = useGhost();

  const site = sites[index];
  const isCorrect =
    (choice === 'fake' && site.isFake) || (choice === 'real' && !site.isFake);

  useEffect(() => {
    clearMistake();
  }, [index, clearMistake]);

  const submit = (c: 'real' | 'fake') => {
    if (showResult) return;
    setChoice(c);
    setShowResult(true);
    const correct = (c === 'fake' && site.isFake) || (c === 'real' && !site.isFake);
    if (!correct) {
      reportMistake({
        challengeSlug: 'fake-website-spotter',
        userChoice: c,
        correctChoice: site.isFake ? 'fake' : 'real',
        detail: site.explanation,
      });
    }
  };

  const next = () => {
    if (index < sites.length - 1) {
      setIndex((i) => i + 1);
      setChoice(null);
      setShowResult(false);
    } else {
      onComplete?.();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge variant="cyan">
          Site {index + 1}/{sites.length} — {site.brand}
        </Badge>
        <GhostHelpButton />
      </div>
      <GhostHelpButton variant="banner" />

      <GlassPanel className="relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-10 bg-cyber-surface/80 border-b border-cyber-border flex items-center px-4 gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="flex-1 mx-4 bg-cyber-bg rounded-lg px-3 py-1 font-mono text-xs truncate text-gray-400">
            {site.url}
          </div>
        </div>
        <div className="pt-14 pb-8 px-6 text-center">
          <Globe className="w-16 h-16 mx-auto text-cyber-cyan/50 mb-4" />
          <p className="font-display text-xl mb-2">{site.brand} Sign In</p>
          <p className="text-gray-500 text-sm">Simulated browser preview</p>
          <p className="mt-6 font-mono text-sm break-all text-cyber-purple">{site.url}</p>
        </div>
      </GlassPanel>

      <div className="grid grid-cols-2 gap-4">
        <Button
          variant="secondary"
          className="border-cyber-green/50"
          onClick={() => submit('real')}
          disabled={showResult}
        >
          <ShieldCheck className="w-5 h-5 text-cyber-green" />
          Legitimate
        </Button>
        <Button
          variant="secondary"
          className="border-cyber-danger/50"
          onClick={() => submit('fake')}
          disabled={showResult}
        >
          <ShieldX className="w-5 h-5 text-cyber-danger" />
          Fake / Scam
        </Button>
      </div>

      <AnimatePresence>
        {showResult && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <GlassPanel className={isCorrect ? 'border-cyber-green/40' : 'border-cyber-danger/40'}>
              <p className="font-display mb-2">
                {isCorrect ? '✓ Correct' : '✗ Incorrect'} — This site is{' '}
                {site.isFake ? 'FAKE' : 'LEGITIMATE'}
              </p>
              <p className="text-gray-300 mb-3">{site.explanation}</p>
              {site.redFlags.length > 0 && (
                <>
                  <h4 className="text-cyber-danger text-sm font-semibold mb-2">Red Flags</h4>
                  <ul className="text-sm text-gray-400 space-y-1">
                    {site.redFlags.map((f, i) => (
                      <li key={i}>⚠ {f}</li>
                    ))}
                  </ul>
                </>
              )}
            </GlassPanel>
            <Button onClick={next} className="mt-4" glow>
              {index < sites.length - 1 ? 'Next Site' : 'Complete'}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
