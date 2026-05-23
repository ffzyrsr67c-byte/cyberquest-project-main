import { motion, type HTMLMotionProps } from 'framer-motion';
import { forwardRef } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: Variant;
  size?: Size;
  glow?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-cyber-cyan to-cyber-blue text-cyber-bg font-semibold hover:shadow-neon',
  secondary:
    'glass-panel text-cyber-cyan border-cyber-cyan/40 hover:border-cyber-cyan',
  ghost: 'text-gray-300 hover:text-cyber-cyan hover:bg-white/5',
  danger: 'bg-cyber-danger/20 text-cyber-danger border border-cyber-danger/40',
};

const sizes: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-5 py-2.5 text-base rounded-xl',
  lg: 'px-8 py-3.5 text-lg rounded-xl',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', glow, className = '', children, ...props }, ref) => (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`btn-glow inline-flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${glow ? 'shadow-neon' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
);

Button.displayName = 'Button';
