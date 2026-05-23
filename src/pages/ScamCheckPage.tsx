import { useState, useCallback } from 'react';
import { Layout } from '@/components/layout/Layout';
import {
  ScamCheckHero,
  ScamInputPanel,
  ScamResultsPanel,
  ScamAnalysisLoading,
  ScamCheckError,
} from '@/components/scam-check';
import { analyzeScamTextAsync } from '@/utils/scamAnalyzer';
import type { ScamAnalysisResult, ScamAnalysisStatus } from '@/types/scamCheck';
import { scamSampleMessages } from '@/data/scamSamples';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { GhostHelpButton } from '@/components/ghost/GhostHelpButton';
import { useProgress } from '@/context/ProgressContext';
import { useAuth } from '@/context/AuthContext';

export function ScamCheckPage() {
  const [text, setText] = useState('');
  const [status, setStatus] = useState<ScamAnalysisStatus>('idle');
  const [result, setResult] = useState<ScamAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scannedText, setScannedText] = useState('');
  const { addXp } = useProgress();
  const { user } = useAuth();
  const [hasRewarded, setHasRewarded] = useState(false);

  const handleAnalyze = useCallback(async () => {
    setError(null);
    setResult(null);
    setStatus('loading');

    try {
      const analysis = await analyzeScamTextAsync(text);
      setResult(analysis);
      setScannedText(text);
      setStatus('success');
      if (user && !hasRewarded) {
        addXp(25);
        setHasRewarded(true);
      }
    } catch (e) {
      setStatus('error');
      setError(e instanceof Error ? e.message : 'Analysis failed. Please try again.');
    }
  }, [text, addXp, hasRewarded, user]);

  const handleReset = () => {
    setText('');
    setResult(null);
    setError(null);
    setStatus('idle');
    setScannedText('');
  };

  const loadSample = (key: keyof typeof scamSampleMessages) => {
    setText(scamSampleMessages[key]);
    setStatus('idle');
    setResult(null);
    setError(null);
  };

  return (
    <Layout showSidebar>
      <div className="max-w-4xl mx-auto px-4 py-8 lg:py-12">
        <ScamCheckHero />

        <GhostHelpButton variant="banner" className="mb-4" />

        <ScamInputPanel
          value={text}
          onChange={setText}
          onAnalyze={handleAnalyze}
          onReset={handleReset}
          loading={status === 'loading'}
        />

        <GlassPanel className="mt-4 py-3 px-4">
          <p className="text-xs text-gray-500 mb-2">Quick load sample threat:</p>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['bankAlert', 'Fake Bank Alert'],
                ['otpScam', 'OTP / Internship'],
                ['jobOffer', 'Job Scam'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => loadSample(key)}
                className="text-xs px-3 py-1.5 rounded-lg border border-cyber-border text-gray-400 hover:text-cyber-cyan hover:border-cyber-cyan/50 transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        </GlassPanel>

        <div className="mt-8 space-y-6">
          {status === 'loading' && <ScamAnalysisLoading />}
          {status === 'error' && error && <ScamCheckError message={error} />}
          {status === 'success' && result && (
            <ScamResultsPanel result={result} originalText={scannedText} />
          )}
        </div>
      </div>
    </Layout>
  );
}
