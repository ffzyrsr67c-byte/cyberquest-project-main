import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { GlassPanel } from '@/components/ui/GlassPanel';

interface AnimatedStatCardProps {
  icon: LucideIcon;
  label: string;
  value: number | string;
  accent?: string;
  delay?: number;
}

export function AnimatedStatCard({
  icon: Icon,
  label,
  value,
  accent = 'text-cyber-cyan',
  delay = 0,
}: AnimatedStatCardProps) {
  const numeric = typeof value === 'number' ? value : parseInt(String(value), 10);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (typeof value !== 'number' || Number.isNaN(numeric)) return;
    let start = 0;
    const end = numeric;
    const duration = 800;
    const startTime = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      start = Math.floor(end * t);
      setDisplay(start);
      if (t < 1) requestAnimationFrame(tick);
    };
    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [numeric, value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <GlassPanel className="relative overflow-hidden group cursor-default">
        <div className="absolute inset-0 bg-gradient-to-br from-cyber-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <Icon className={`w-8 h-8 mb-3 ${accent} group-hover:drop-shadow-[0_0_8px_currentColor]`} />
        <p className="font-display text-3xl tabular-nums">
          {typeof value === 'number' ? display : value}
        </p>
        <p className="text-gray-500 text-sm mt-1">{label}</p>
      </GlassPanel>
    </motion.div>
  );
}
