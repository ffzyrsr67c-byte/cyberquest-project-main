import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Lock } from 'lucide-react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import type { Challenge } from '@/types';

interface MissionCardProps {
  challenge: Challenge;
  completed?: boolean;
}

export function MissionCard({ challenge, completed }: MissionCardProps) {
  return (
    <GlassPanel hover={challenge.unlocked} className={!challenge.unlocked ? 'opacity-60' : ''}>
      <div className="flex justify-between items-start mb-3 flex-wrap gap-2">
        {completed && <Badge variant="green">Completed</Badge>}
        <Badge variant={challenge.difficulty === 'expert' ? 'warning' : challenge.difficulty === 'intermediate' ? 'purple' : 'green'}>
          {challenge.difficulty}
        </Badge>
        <span className="text-cyber-warning font-mono text-sm">+{challenge.xpReward} XP</span>
      </div>
      <h3 className="font-display text-lg mb-2">{challenge.title}</h3>
      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{challenge.description}</p>
      <p className="text-xs text-gray-500 mb-4">~{challenge.estimatedMinutes} min</p>
      {challenge.unlocked ? (
        <Link to={`/challenges/${challenge.slug}?id=${challenge.id}`}>
          <motion.span
            whileHover={{ x: 4 }}
            className="inline-flex items-center gap-2 text-cyber-cyan text-sm font-medium"
          >
            {completed ? 'Play Again' : 'Start Mission'}
            <ArrowRight className="w-4 h-4" />
          </motion.span>
        </Link>
      ) : (
        <span className="inline-flex items-center gap-2 text-gray-500 text-sm">
          <Lock className="w-4 h-4" /> Unlock at Level 5
        </span>
      )}
    </GlassPanel>
  );
}
