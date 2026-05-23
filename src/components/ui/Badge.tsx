interface BadgeProps {
  children: React.ReactNode;
  variant?: 'cyan' | 'purple' | 'green' | 'warning';
}

const styles = {
  cyan: 'bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan/30',
  purple: 'bg-cyber-purple/10 text-cyber-purple border-cyber-purple/30',
  green: 'bg-cyber-green/10 text-cyber-green border-cyber-green/30',
  warning: 'bg-cyber-warning/10 text-cyber-warning border-cyber-warning/30',
};

export function Badge({ children, variant = 'cyan' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[variant]}`}
    >
      {children}
    </span>
  );
}
