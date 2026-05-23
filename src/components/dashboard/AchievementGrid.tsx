import { achievements as allAchievements } from '@/data/achievements';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { useProgress } from '@/context/ProgressContext';

export function AchievementGrid() {
  const { progress } = useProgress();

  return (
    <GlassPanel>
      <h3 className="font-display text-lg text-cyber-purple mb-4">Achievements</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {allAchievements.map((a) => {
          const unlocked = progress.achievementIds.includes(a.id);
          return (
            <div
              key={a.id}
              title={a.description}
              className={`p-3 rounded-xl border text-center transition-all ${
                unlocked
                  ? 'border-cyber-green/40 bg-cyber-green/5 shadow-[0_0_15px_rgba(52,211,153,0.2)]'
                  : 'border-cyber-border bg-cyber-surface/50 grayscale opacity-50'
              }`}
            >
              <span className="text-2xl">{a.icon}</span>
              <p className="text-xs mt-2 font-medium truncate">{a.title}</p>
            </div>
          );
        })}
      </div>
    </GlassPanel>
  );
}
