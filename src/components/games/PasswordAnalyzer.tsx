import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Key } from 'lucide-react';
import { analyzePassword } from '@/utils/gamification';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { GhostHelpButton } from '@/components/ghost/GhostHelpButton';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';

interface PasswordAnalyzerProps {
  onFortress?: () => void;
}

export function PasswordAnalyzer({ onFortress }: PasswordAnalyzerProps) {
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);

  const analysis = useMemo(() => analyzePassword(password), [password]);

  useEffect(() => {
    if (analysis.label === 'Fortress' && password.length > 0) {
      onFortress?.();
    }
  }, [analysis.label, password.length, onFortress]);

  const scoreColor =
    analysis.score >= 80 ? 'green' : analysis.score >= 50 ? 'cyan' : 'purple';

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <GhostHelpButton />
      </div>
      <GhostHelpButton variant="banner" />
      <GlassPanel>
        <label className="flex items-center gap-2 text-cyber-cyan text-sm mb-3">
          <Key className="w-4 h-4" />
          Enter a password to analyze
        </label>
        <div className="relative">
          <input
            type={visible ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Try: Tr0ub4dor&3 or a long passphrase..."
            className="w-full bg-cyber-bg/80 border border-cyber-border rounded-xl px-4 py-3 pr-12 font-mono text-lg focus:outline-none focus:border-cyber-cyan focus:shadow-neon transition-all"
          />
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-cyber-cyan"
            aria-label="Toggle visibility"
          >
            {visible ? <EyeOff /> : <Eye />}
          </button>
        </div>
      </GlassPanel>

      {password && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <GlassPanel>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-gray-500 text-sm">Strength Rating</p>
                <p className="font-display text-3xl text-cyber-cyan">{analysis.label}</p>
              </div>
              <Badge variant={analysis.score >= 80 ? 'green' : 'warning'}>
                Security Score: {analysis.score}/100
              </Badge>
            </div>
            <ProgressBar percent={analysis.score} color={scoreColor} label="Strength Meter" />
            <p className="mt-4 text-sm text-gray-400">
              Estimated crack time:{' '}
              <span className="text-cyber-purple font-mono">{analysis.crackTime}</span>
            </p>
          </GlassPanel>

          {analysis.vulnerabilities.length > 0 && (
            <GlassPanel className="border-cyber-danger/30">
              <h4 className="text-cyber-danger font-semibold mb-2">Vulnerabilities</h4>
              <ul className="text-sm text-gray-400 space-y-1">
                {analysis.vulnerabilities.map((v, i) => (
                  <li key={i}>• {v}</li>
                ))}
              </ul>
            </GlassPanel>
          )}

          {analysis.suggestions.length > 0 && (
            <GlassPanel className="border-cyber-green/30">
              <h4 className="text-cyber-green font-semibold mb-2">Suggestions</h4>
              <ul className="text-sm text-gray-400 space-y-1">
                {analysis.suggestions.map((s, i) => (
                  <li key={i}>→ {s}</li>
                ))}
              </ul>
            </GlassPanel>
          )}
        </motion.div>
      )}
    </div>
  );
}
