import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassPanelProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  hover?: boolean;
}

export function GlassPanel({ children, className = '', hover = false, ...props }: GlassPanelProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, boxShadow: '0 0 30px rgba(34, 211, 238, 0.15)' } : undefined}
      className={`glass-panel p-6 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
