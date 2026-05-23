import { ScanSearch, AlertTriangle } from 'lucide-react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Button } from '@/components/ui/Button';

const PLACEHOLDER = `Paste a suspicious message here...

Examples:
• "Your bank account will be locked in 24 hours — verify now: http://secure-bank-update.xyz"
• "Congratulations! You've won $5000. Click here to claim."
• "Share the OTP we just sent to complete your internship onboarding."
• WhatsApp job offers asking for registration fees`;

interface ScamInputPanelProps {
  value: string;
  onChange: (value: string) => void;
  onAnalyze: () => void;
  onReset: () => void;
  loading: boolean;
  disabled?: boolean;
}

export function ScamInputPanel({
  value,
  onChange,
  onAnalyze,
  onReset,
  loading,
  disabled,
}: ScamInputPanelProps) {
  return (
    <GlassPanel className="border-cyber-cyan/20">
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle className="w-5 h-5 text-cyber-warning" />
        <label htmlFor="scam-input" className="text-sm font-medium text-gray-300">
          Suspicious content
        </label>
      </div>
      <textarea
        id="scam-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={PLACEHOLDER}
        rows={10}
        disabled={loading || disabled}
        className="w-full bg-cyber-bg/70 border border-cyber-border rounded-xl px-4 py-3 font-mono text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:border-cyber-cyan focus:shadow-neon transition-all resize-y min-h-[200px] disabled:opacity-50"
      />
      <p className="text-xs text-gray-500 mt-2">
        Supports emails, WhatsApp/SMS, job offers, OTP scams, bank alerts, and phishing links.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 mt-6">
        <Button
          onClick={onAnalyze}
          disabled={loading || !value.trim() || disabled}
          glow
          className="flex-1 sm:flex-none"
        >
          <ScanSearch className="w-5 h-5" />
          {loading ? 'Analysing Threat...' : 'Analyse Threat'}
        </Button>
        <Button variant="secondary" onClick={onReset} disabled={loading}>
          Reset
        </Button>
      </div>
    </GlassPanel>
  );
}
