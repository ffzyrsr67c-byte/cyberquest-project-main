import { motion } from 'framer-motion';
import { Trophy, Medal, Crown } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { mockLeaderboard } from '@/data/leaderboard';
import { rankFromXp, PLAYER_RANKS } from '@/data/ranks';
import { useAuth } from '@/context/AuthContext';
import { useProgress } from '@/context/ProgressContext';

export function LeaderboardPage() {
  const { profile } = useAuth();
  const { progress } = useProgress();
  const myRank = rankFromXp(progress.xp);

  const board = mockLeaderboard
    .map((entry, i) =>
      i === mockLeaderboard.length - 1
        ? {
            ...entry,
            displayName: profile?.displayName ?? 'You',
            xp: progress.xp,
            level: progress.level,
            streak: progress.streak,
          }
        : entry
    )
    .sort((a, b) => b.xp - a.xp)
    .map((entry, i) => ({ ...entry, rank: i + 1 }));

  const rankColors = ['text-yellow-400', 'text-gray-300', 'text-amber-600'];

  return (
    <Layout showSidebar>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-10">
            <Trophy className="w-12 h-12 text-cyber-warning mx-auto mb-3" />
            <h1 className="font-display text-4xl neon-text">Global Leaderboard</h1>
            <p className="text-gray-500 mt-2">Season rankings · mock operatives + you</p>
            <div className="mt-4 inline-flex items-center gap-2 glass-panel px-4 py-2 rounded-xl">
              <span className="text-2xl">{myRank.icon}</span>
              <span className={`font-display ${myRank.color}`}>{myRank.name}</span>
              <span className="text-gray-500 text-sm">· {progress.xp.toLocaleString()} XP</span>
            </div>
          </div>

          <GlassPanel className="mb-8">
            <h3 className="font-display text-sm text-cyber-cyan mb-4 uppercase tracking-wider">
              Rank Tiers
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PLAYER_RANKS.map((r) => (
                <div
                  key={r.id}
                  className={`text-center p-2 rounded-lg border text-xs ${
                    r.id === myRank.id
                      ? 'border-cyber-cyan bg-cyber-cyan/10'
                      : 'border-cyber-border'
                  }`}
                >
                  <span className="text-lg">{r.icon}</span>
                  <p className={`font-semibold ${r.color}`}>{r.name}</p>
                  <p className="text-gray-600">{r.minXp.toLocaleString()}+ XP</p>
                </div>
              ))}
            </div>
          </GlassPanel>

          <GlassPanel className="p-0 overflow-hidden">
            <ul>
              {board.map((entry, i) => {
                const entryRank = rankFromXp(entry.xp);
                const isYou = entry.displayName === (profile?.displayName ?? 'You');
                return (
                  <motion.li
                    key={`${entry.displayName}-${i}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className={`flex items-center gap-4 px-6 py-4 border-b border-cyber-border/50 last:border-0 transition-colors ${
                      isYou ? 'bg-cyber-cyan/5 border-l-2 border-l-cyber-cyan' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <span className={`font-display text-xl w-10 ${i < 3 ? rankColors[i] : 'text-gray-500'}`}>
                      {entry.rank === 1 ? (
                        <Crown className="w-6 h-6" />
                      ) : entry.rank <= 3 ? (
                        <Medal className="w-6 h-6" />
                      ) : (
                        `#${entry.rank}`
                      )}
                    </span>
                    <span className="text-2xl">{entry.avatar}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate flex items-center gap-2">
                        {entry.displayName}
                        {isYou && <Badge variant="cyan">YOU</Badge>}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entryRank.icon} {entryRank.name} · Lvl {entry.level} · 🔥 {entry.streak}
                      </p>
                    </div>
                    <span className="font-mono text-cyber-cyan shrink-0">
                      {entry.xp.toLocaleString()}
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          </GlassPanel>
        </motion.div>
      </div>
    </Layout>
  );
}
