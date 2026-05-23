import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Trophy, Flame, Star, Award, Target, X } from 'lucide-react';
import { useGamification } from '@/context/GamificationContext';
import { UNLOCKABLE_TITLES } from '@/data/titles';
import { CYBER_THEMES } from '@/data/themes';

function XpFloater({ amount }: { amount: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.6 }}
      animate={{ opacity: 1, y: -60, scale: 1.2 }}
      exit={{ opacity: 0, y: -100 }}
      className="fixed top-1/3 left-1/2 -translate-x-1/2 z-[200] pointer-events-none"
    >
      <div className="flex items-center gap-2 px-6 py-3 rounded-2xl glass-panel border-cyber-cyan shadow-neon">
        <Zap className="w-7 h-7 text-cyber-warning fill-cyber-warning" />
        <span className="font-display text-3xl text-cyber-cyan">+{amount} XP</span>
      </div>
    </motion.div>
  );
}

function LevelUpModal({
  level,
  rankName,
  onClose,
}: {
  level: number;
  rankName: string;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[210] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.5, rotate: -5 }}
        animate={{ scale: 1, rotate: 0 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: 'spring', damping: 15 }}
        onClick={(e) => e.stopPropagation()}
        className="text-center max-w-sm w-full glass-panel border-cyber-cyan/50 p-10 shadow-neon"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyber-cyan to-cyber-purple flex items-center justify-center"
        >
          <Star className="w-10 h-10 text-white" />
        </motion.div>
        <p className="font-display text-cyber-cyan tracking-widest text-sm mb-2">LEVEL UP</p>
        <p className="font-display text-6xl text-white mb-2">{level}</p>
        <p className="text-cyber-purple font-semibold mb-6">Rank: {rankName}</p>
        <button
          type="button"
          onClick={onClose}
          className="px-6 py-2 rounded-xl bg-cyber-cyan text-cyber-bg font-semibold hover:shadow-neon"
        >
          Continue
        </button>
      </motion.div>
    </motion.div>
  );
}

function Toast({
  children,
  onClose,
  accent = 'cyan',
}: {
  children: React.ReactNode;
  onClose: () => void;
  accent?: 'cyan' | 'purple' | 'warning' | 'green';
}) {
  const borders = {
    cyan: 'border-cyber-cyan/40 shadow-neon',
    purple: 'border-cyber-purple/40 shadow-neon-purple',
    warning: 'border-cyber-warning/40',
    green: 'border-cyber-green/40',
  };
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 80 }}
      className={`fixed top-20 right-4 z-[205] max-w-sm w-full glass-panel p-4 ${borders[accent]}`}
    >
      <button type="button" onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-white">
        <X className="w-4 h-4" />
      </button>
      {children}
    </motion.div>
  );
}

export function GamificationOverlay() {
  const { queue, dismiss } = useGamification();

  useEffect(() => {
    const xpEvents = queue.filter((e) => e.type === 'xp');
    xpEvents.forEach((e) => {
      const t = setTimeout(() => dismiss(e.id), 2200);
      return () => clearTimeout(t);
    });
  }, [queue, dismiss]);

  useEffect(() => {
    queue.forEach((e) => {
      if (e.type === 'achievement' || e.type === 'streak' || e.type === 'milestone' || e.type === 'unlock') {
        const t = setTimeout(() => dismiss(e.id), 5000);
        return () => clearTimeout(t);
      }
    });
  }, [queue, dismiss]);

  const xpEvent = queue.find((e) => e.type === 'xp');
  const levelEvent = queue.find((e) => e.type === 'levelUp');
  const toasts = queue.filter(
    (e) =>
      e.type === 'achievement' ||
      e.type === 'streak' ||
      e.type === 'milestone' ||
      e.type === 'unlock' ||
      e.type === 'missionComplete'
  );

  return (
    <>
      <AnimatePresence>
        {xpEvent && xpEvent.type === 'xp' && <XpFloater key={xpEvent.id} amount={xpEvent.amount} />}
      </AnimatePresence>

      <AnimatePresence>
        {levelEvent && levelEvent.type === 'levelUp' && (
          <LevelUpModal
            key={levelEvent.id}
            level={levelEvent.level}
            rankName={levelEvent.rank.name}
            onClose={() => dismiss(levelEvent.id)}
          />
        )}
      </AnimatePresence>

      <div className="fixed top-20 right-4 z-[205] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((e) => (
            <div key={e.id} className="pointer-events-auto">
              {e.type === 'achievement' && (
                <Toast accent="purple" onClose={() => dismiss(e.id)}>
                  <div className="flex gap-3 pr-6">
                    <span className="text-3xl">{e.achievement.icon}</span>
                    <div>
                      <p className="text-xs text-cyber-purple uppercase tracking-wider">Achievement</p>
                      <p className="font-display text-lg">{e.achievement.title}</p>
                      <p className="text-xs text-gray-500">{e.achievement.description}</p>
                    </div>
                  </div>
                </Toast>
              )}
              {e.type === 'streak' && (
                <Toast accent="warning" onClose={() => dismiss(e.id)}>
                  <div className="flex gap-3 pr-6">
                    <Flame className="w-8 h-8 text-orange-400" />
                    <div>
                      <p className="font-display text-lg">{e.days}-Day Streak!</p>
                      <p className="text-sm text-gray-400">+{e.bonusXp} bonus XP</p>
                    </div>
                  </div>
                </Toast>
              )}
              {e.type === 'milestone' && (
                <Toast accent="green" onClose={() => dismiss(e.id)}>
                  <div className="flex gap-3 pr-6">
                    <Target className="w-8 h-8 text-cyber-green" />
                    <div>
                      <p className="text-xs text-cyber-green uppercase">Milestone</p>
                      <p className="font-semibold">{e.milestone.label}</p>
                      <p className="text-xs text-cyber-cyan">+{e.milestone.xpBonus} XP</p>
                    </div>
                  </div>
                </Toast>
              )}
              {e.type === 'unlock' && (
                <Toast accent="cyan" onClose={() => dismiss(e.id)}>
                  <div className="flex gap-3 pr-6">
                    <Award className="w-8 h-8 text-cyber-cyan" />
                    <div>
                      <p className="text-xs uppercase text-cyber-cyan">Unlocked</p>
                      <p className="font-semibold">
                        {e.subtype === 'theme'
                          ? CYBER_THEMES.find((t) => t.id === e.label)?.name ?? e.label
                          : UNLOCKABLE_TITLES.find((t) => t.id === e.label)?.label ?? e.label}
                      </p>
                    </div>
                  </div>
                </Toast>
              )}
              {e.type === 'missionComplete' && (
                <Toast accent="cyan" onClose={() => dismiss(e.id)}>
                  <div className="flex gap-3 pr-6">
                    <Trophy className="w-8 h-8 text-cyber-warning" />
                    <div>
                      <p className="font-display">{e.title}</p>
                      <p className="text-sm text-cyber-cyan">+{e.xp} XP earned</p>
                    </div>
                  </div>
                </Toast>
              )}
            </div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
