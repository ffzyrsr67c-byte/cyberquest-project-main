import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { GlassPanel } from '@/components/ui/GlassPanel';

interface ProgressChartProps {
  xp: number;
}

export function ProgressChart({ xp }: ProgressChartProps) {
  const weeklyData = useMemo(() => {
    const base = Math.max(50, Math.floor(xp / 7));
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map((day, i) => ({
      day,
      xp: Math.round(base * (0.6 + ((i * 17 + xp) % 50) / 100)),
    }));
  }, [xp]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
      <GlassPanel className="overflow-hidden">
        <h3 className="font-display text-lg text-cyber-cyan mb-4">Weekly Activity</h3>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="xpGradDynamic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--cq-accent, #22d3ee)" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="var(--cq-accent, #22d3ee)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#6b7280" fontSize={12} tickLine={false} />
              <YAxis stroke="#6b7280" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: '#111827',
                  border: '1px solid rgba(34,211,238,0.3)',
                  borderRadius: '8px',
                }}
              />
              <Area
                type="monotone"
                dataKey="xp"
                stroke="var(--cq-accent, #22d3ee)"
                fill="url(#xpGradDynamic)"
                strokeWidth={2}
                animationDuration={1200}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassPanel>
    </motion.div>
  );
}
