import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { MissionCard } from '@/components/dashboard/MissionCard';
import { getChallengesWithUnlockState } from '@/data/challenges';
import { useProgress } from '@/context/ProgressContext';
import { Badge } from '@/components/ui/Badge';
import { rankFromXp } from '@/data/ranks';

const categories = [
  { key: 'all', label: 'All Missions' },
  { key: 'phishing', label: 'Phishing' },
  { key: 'password', label: 'Passwords' },
  { key: 'websites', label: 'Websites' },
  { key: 'networking', label: 'Networking' },
];

const difficulties = [
  { key: 'all', label: 'All Levels' },
  { key: 'beginner', label: 'Beginner' },
  { key: 'intermediate', label: 'Intermediate' },
  { key: 'expert', label: 'Expert' },
];

export function ChallengesPage() {
  const { progress } = useProgress();
  const [filter, setFilter] = useState('all');
  const [diffFilter, setDiffFilter] = useState('all');

  const all = getChallengesWithUnlockState(progress);
  const rank = rankFromXp(progress.xp);

  const filtered = all.filter((c) => {
    const cat = filter === 'all' || c.category === filter;
    const diff = diffFilter === 'all' || c.difficulty === diffFilter;
    return cat && diff;
  });

  return (
    <Layout showSidebar>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h1 className="font-display text-4xl mb-2 neon-text">Challenge Arena</h1>
              <p className="text-gray-500">
                {rank.icon} {rank.name} · {progress.completedChallengeIds.length} missions cleared
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="green">{filtered.filter((c) => c.unlocked).length} unlocked</Badge>
              <Badge variant="purple">{progress.completedChallengeIds.length} completed</Badge>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setFilter(cat.key)}
                className={`px-4 py-2 rounded-full text-sm border transition-all ${
                  filter === cat.key
                    ? 'border-cyber-cyan bg-cyber-cyan/10 text-cyber-cyan'
                    : 'border-cyber-border text-gray-400 hover:border-cyber-cyan/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {difficulties.map((d) => (
              <button
                key={d.key}
                type="button"
                onClick={() => setDiffFilter(d.key)}
                className={`px-3 py-1.5 rounded-lg text-xs border transition-all ${
                  diffFilter === d.key
                    ? 'border-cyber-purple bg-cyber-purple/10 text-cyber-purple'
                    : 'border-cyber-border text-gray-500'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={!c.unlocked ? 'opacity-70' : ''}
              >
                {!c.unlocked && (
                  <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                    <Lock className="w-3 h-3" /> Level up to unlock
                  </div>
                )}
                <MissionCard
                  challenge={c}
                  completed={progress.completedChallengeIds.includes(c.id)}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
