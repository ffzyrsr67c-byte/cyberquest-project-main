import { GlassPanel } from '@/components/ui/GlassPanel';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  accent?: string;
}

export function StatCard({ icon: Icon, label, value, accent = 'text-cyber-cyan' }: StatCardProps) {
  return (
    <GlassPanel hover className="text-center">
      <Icon className={`w-8 h-8 mx-auto mb-3 ${accent}`} />
      <p className="font-display text-2xl">{value}</p>
      <p className="text-gray-500 text-sm mt-1">{label}</p>
    </GlassPanel>
  );
}
