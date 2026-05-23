import { motion } from 'framer-motion';
import {
  Copy,
  Check,
  ShieldAlert,
  Link2,
  MessageSquareWarning,
  Brain,
  ListChecks,
} from 'lucide-react';
import { useState } from 'react';
import type { ScamAnalysisResult } from '@/types/scamCheck';
import { getRiskTheme } from '@/utils/scamRiskTheme';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { RiskMeter } from './RiskMeter';
import { HighlightedMessage } from './HighlightedMessage';

interface ScamResultsPanelProps {
  result: ScamAnalysisResult;
  originalText: string;
}

function formatResultForCopy(result: ScamAnalysisResult, text: string): string {
  return [
    'CyberQuest Scam Check Report',
    `Risk Score: ${result.score}% (${result.riskLevel.toUpperCase()})`,
    '',
    'Explanation:',
    result.explanation,
    '',
    'Detected Threats:',
    ...result.detectedThreats.map((t) => `- [${t.severity}] ${t.category}: ${t.description}`),
    '',
    'Manipulation Tactics:',
    ...result.manipulationTactics.map((t) => `- ${t}`),
    '',
    'Safety Actions:',
    ...result.safetyActions.map((a) => `- ${a}`),
    '',
    'Original Message:',
    text,
  ].join('\n');
}

const severityVariant = {
  low: 'green' as const,
  medium: 'warning' as const,
  high: 'warning' as const,
};

export function ScamResultsPanel({ result, originalText }: ScamResultsPanelProps) {
  const [copied, setCopied] = useState(false);
  const theme = getRiskTheme(result.riskLevel);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(formatResultForCopy(result, originalText));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <h2 className="font-display text-2xl text-cyber-cyan flex items-center gap-2">
            <ShieldAlert className="w-7 h-7" />
            Threat Analysis Complete
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Mock AI scan · {new Date(result.analyzedAt).toLocaleString()}
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={handleCopy}>
          {copied ? <Check className="w-4 h-4 text-cyber-green" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied!' : 'Copy Report'}
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <RiskMeter score={result.score} riskLevel={result.riskLevel} />
        </div>

        <GlassPanel className={`lg:col-span-2 ${theme.border}`}>
          <h3 className="font-display text-lg mb-2 flex items-center gap-2">
            <Brain className={`w-5 h-5 ${theme.color}`} />
            Assessment
          </h3>
          <p className="text-gray-300 leading-relaxed">{result.explanation}</p>
        </GlassPanel>
      </div>

      {result.detectedThreats.length > 0 && (
        <GlassPanel>
          <h3 className="font-display text-lg text-cyber-danger mb-4">Detected Threats</h3>
          <ul className="grid sm:grid-cols-2 gap-3">
            {result.detectedThreats.map((t) => (
              <li
                key={t.id}
                className="p-3 rounded-xl border border-cyber-border bg-cyber-bg/40"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant={severityVariant[t.severity] ?? 'warning'}>{t.severity}</Badge>
                  <span className="text-sm font-medium text-gray-200">{t.category}</span>
                </div>
                <p className="text-xs text-gray-500">{t.description}</p>
              </li>
            ))}
          </ul>
        </GlassPanel>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {result.manipulationTactics.length > 0 && (
          <GlassPanel>
            <h3 className="text-sm font-semibold text-cyber-purple mb-3 flex items-center gap-2">
              <MessageSquareWarning className="w-4 h-4" />
              Manipulation Tactics
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {result.manipulationTactics.map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="text-cyber-purple">▸</span> {t}
                </li>
              ))}
            </ul>
          </GlassPanel>
        )}

        {(result.urgencyIndicators.length > 0 || result.authorityPatterns.length > 0) && (
          <GlassPanel>
            <h3 className="text-sm font-semibold text-cyber-warning mb-3">Pressure & Authority</h3>
            {result.urgencyIndicators.length > 0 && (
              <div className="mb-3">
                <p className="text-xs text-gray-500 uppercase mb-1">Urgency / Fear</p>
                <div className="flex flex-wrap gap-1">
                  {result.urgencyIndicators.map((u) => (
                    <Badge key={u} variant="warning">
                      {u}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            {result.authorityPatterns.length > 0 && (
              <div>
                <p className="text-xs text-gray-500 uppercase mb-1">Fake Authority</p>
                <div className="flex flex-wrap gap-1">
                  {result.authorityPatterns.map((a) => (
                    <Badge key={a} variant="purple">
                      {a}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </GlassPanel>
        )}
      </div>

      {result.suspiciousUrls.length > 0 && (
        <GlassPanel className="border-cyber-danger/30">
          <h3 className="text-sm font-semibold text-cyber-danger mb-3 flex items-center gap-2">
            <Link2 className="w-4 h-4" />
            Suspicious URLs / Domains
          </h3>
          <ul className="space-y-3">
            {result.suspiciousUrls.map((u) => (
              <li key={u.url} className="p-3 rounded-lg bg-cyber-danger/5 border border-cyber-danger/20">
                <p className="font-mono text-xs text-cyber-danger break-all">{u.url}</p>
                <p className="text-xs text-gray-500 mt-1">Domain: {u.domain}</p>
                <p className="text-xs text-gray-400 mt-1">{u.reason}</p>
              </li>
            ))}
          </ul>
        </GlassPanel>
      )}

      {result.grammarFlags.length > 0 && (
        <GlassPanel>
          <h3 className="text-sm font-semibold text-gray-400 mb-2">Grammar / Style Red Flags</h3>
          <ul className="text-sm text-gray-500 space-y-1">
            {result.grammarFlags.map((g) => (
              <li key={g}>• {g}</li>
            ))}
          </ul>
        </GlassPanel>
      )}

      {result.suspiciousPhrases.length > 0 && (
        <GlassPanel>
          <h3 className="font-display text-lg text-cyber-cyan mb-3">
            Highlighted Suspicious Phrases
          </h3>
          <div className="p-4 rounded-xl bg-cyber-bg/60 border border-cyber-border max-h-64 overflow-y-auto">
            <HighlightedMessage text={originalText} phrases={result.suspiciousPhrases} />
          </div>
          <ul className="mt-3 space-y-1 text-xs text-gray-500">
            {result.suspiciousPhrases.slice(0, 8).map((p, i) => (
              <li key={i}>
                &ldquo;{p.text}&rdquo; — {p.reason}
              </li>
            ))}
          </ul>
        </GlassPanel>
      )}

      <GlassPanel className="border-cyber-green/30">
        <h3 className="font-display text-lg text-cyber-green mb-4 flex items-center gap-2">
          <ListChecks className="w-5 h-5" />
          Recommended Safety Actions
        </h3>
        <ol className="space-y-2 text-sm text-gray-300 list-decimal list-inside">
          {result.safetyActions.map((action) => (
            <li key={action} className="leading-relaxed">
              {action}
            </li>
          ))}
        </ol>
      </GlassPanel>
    </motion.div>
  );
}
