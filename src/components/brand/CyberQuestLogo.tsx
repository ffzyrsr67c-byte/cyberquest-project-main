import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface CyberQuestLogoProps {
  size?: 'sm' | 'md' | 'lg';
  linkToHome?: boolean;
  showText?: boolean;
}

const sizes = {
  sm: { icon: 'w-8 h-8', text: 'text-lg' },
  md: { icon: 'w-10 h-10', text: 'text-xl' },
  lg: { icon: 'w-14 h-14', text: 'text-2xl' },
};

export function CyberQuestLogo({ size = 'md', linkToHome = true, showText = true }: CyberQuestLogoProps) {
  const s = sizes[size];

  const content = (
    <motion.div
      className="flex items-center gap-2.5 group"
      whileHover={{ scale: 1.02 }}
    >
      <div className={`relative ${s.icon} shrink-0`}>
        <span className="absolute inset-0 rounded-xl bg-cyber-cyan/20 blur-md group-hover:bg-cyber-cyan/30 transition-all" />
        <svg viewBox="0 0 48 48" className={`relative ${s.icon}`} aria-hidden>
          <defs>
            <linearGradient id="cq-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <path
            d="M24 4L42 14v20L24 44 6 34V14L24 4z"
            fill="rgba(10,14,23,0.9)"
            stroke="url(#cq-grad)"
            strokeWidth="2"
          />
          <circle cx="24" cy="24" r="6" fill="url(#cq-grad)" className="group-hover:opacity-90" />
          <path d="M24 18v12M18 24h12" stroke="#0a0e17" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      {showText && (
        <span className={`font-display font-bold tracking-wider ${s.text}`}>
          CYBER<span className="text-cyber-cyan">QUEST</span>
        </span>
      )}
    </motion.div>
  );

  if (linkToHome) {
    return <Link to="/">{content}</Link>;
  }
  return content;
}
