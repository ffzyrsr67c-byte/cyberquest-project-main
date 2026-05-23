import { useState, useEffect } from 'react';
import { GhostHelpButton } from '@/components/ghost/GhostHelpButton';
import { useGhost } from '@/context/GhostContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, Globe, CheckCircle, XCircle } from 'lucide-react';
import { getPhishingScenarios } from '@/data/phishingScenarios';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import type { Verdict } from '@/types';

const verdicts: { value: Verdict; label: string; color: string }[] = [
  { value: 'safe', label: 'Safe', color: 'border-cyber-green text-cyber-green' },
  { value: 'suspicious', label: 'Suspicious', color: 'border-cyber-warning text-cyber-warning' },
  { value: 'phishing', label: 'Phishing', color: 'border-cyber-danger text-cyber-danger' },
];

interface PhishingDetectorProps {
  onComplete?: (correct?: boolean) => void;
  difficulty?: 'beginner' | 'intermediate' | 'expert' | 'advanced';
}

export function PhishingDetector({ onComplete, difficulty = 'beginner' }: PhishingDetectorProps) {
  const scenarios = getPhishingScenarios(difficulty).slice(0, difficulty === 'expert' ? 6 : 5);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<Verdict | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const { reportMistake, clearMistake } = useGhost();

  const scenario = scenarios[index];
  const isCorrect = selected === scenario.correctVerdict;

  useEffect(() => {
    clearMistake();
  }, [index, clearMistake]);

  const handleVerdict = (v: Verdict) => {
    if (showResult) return;
    setSelected(v);
    setShowResult(true);
    if (v === scenario.correctVerdict) {
      setScore((s) => s + 1);
    } else {
      reportMistake({
        challengeSlug: 'phishing-detector',
        userChoice: v,
        correctChoice: scenario.correctVerdict,
        detail: scenario.explanation.slice(0, 120),
      });
    }
  };

  const next = () => {
    if (index < scenarios.length - 1) {
      setIndex((i) => i + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      onComplete?.(true);
    }
  };

  const TypeIcon =
    scenario.type === 'email' ? Mail : scenario.type === 'sms' ? MessageSquare : Globe;

  const highlightBody = () => {
    if (!showResult || scenario.highlights.length === 0) return scenario.body;
    let result = scenario.body;
    const parts: React.ReactNode[] = [];
    let lastEnd = 0;
    scenario.highlights.forEach((h, i) => {
      parts.push(result.slice(lastEnd, h.start));
      parts.push(
        <mark
          key={i}
          className="bg-cyber-danger/30 text-cyber-danger px-0.5 rounded"
          title={h.label}
        >
          {result.slice(h.start, h.end)}
        </mark>
      );
      lastEnd = h.end;
    });
    parts.push(result.slice(lastEnd));
    return <>{parts}</>;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge variant="purple">
          Scenario {index + 1}/{scenarios.length}
        </Badge>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400">Score: {score}</span>
          <GhostHelpButton />
        </div>
      </div>
      <GhostHelpButton variant="banner" />

      <GlassPanel>
        <div className="flex items-center gap-2 mb-4 text-cyber-cyan">
          <TypeIcon className="w-5 h-5" />
          <span className="uppercase text-xs tracking-widest">{scenario.type}</span>
        </div>
        <p className="text-sm text-gray-500 mb-1">From: {scenario.from}</p>
        {scenario.subject && (
          <p className="font-semibold mb-4">Subject: {scenario.subject}</p>
        )}
        <pre className="whitespace-pre-wrap font-sans text-gray-200 text-sm leading-relaxed">
          {showResult ? highlightBody() : scenario.body}
        </pre>
      </GlassPanel>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {verdicts.map((v) => (
          <Button
            key={v.value}
            variant={selected === v.value ? 'primary' : 'secondary'}
            className={`border-2 ${selected === v.value ? v.color : ''}`}
            onClick={() => handleVerdict(v.value)}
            disabled={showResult}
          >
            {v.label}
          </Button>
        ))}
      </div>

      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <GlassPanel
              className={
                isCorrect ? 'border-cyber-green/50' : 'border-cyber-danger/50'
              }
            >
              <div className="flex items-center gap-2 mb-3">
                {isCorrect ? (
                  <CheckCircle className="text-cyber-green" />
                ) : (
                  <XCircle className="text-cyber-danger" />
                )}
                <span className="font-display">
                  {isCorrect ? 'Correct!' : `Incorrect — answer was ${scenario.correctVerdict}`}
                </span>
              </div>
              <p className="text-gray-300 mb-4">{scenario.explanation}</p>
              <h4 className="text-cyber-cyan text-sm font-semibold mb-2">Security Tips</h4>
              <ul className="list-disc list-inside text-sm text-gray-400 space-y-1">
                {scenario.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
              {!isCorrect && (
                <p className="text-xs text-cyber-purple mt-3">
                  Ghost has a personalized breakdown — check the orb in the corner.
                </p>
              )}
            </GlassPanel>
            <Button onClick={next} glow className="w-full sm:w-auto">
              {index < scenarios.length - 1 ? 'Next Scenario' : 'Finish Challenge'}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
