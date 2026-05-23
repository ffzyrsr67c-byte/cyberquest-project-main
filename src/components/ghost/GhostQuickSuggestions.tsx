import { motion } from 'framer-motion';

interface GhostQuickSuggestionsProps {
  suggestions: string[];
  onSelect: (message: string) => void;
  disabled?: boolean;
}

export function GhostQuickSuggestions({ suggestions, onSelect, disabled }: GhostQuickSuggestionsProps) {
  if (!suggestions.length) return null;

  return (
    <div className="flex flex-wrap gap-2 px-3 pb-2">
      {suggestions.map((s, i) => (
        <motion.button
          key={s}
          type="button"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
          disabled={disabled}
          onClick={() => onSelect(s)}
          className="text-xs px-3 py-1.5 rounded-full border border-cyber-cyan/30 text-cyber-cyan/90 bg-cyber-cyan/5 hover:bg-cyber-cyan/15 hover:border-cyber-cyan/50 transition-all disabled:opacity-40"
        >
          {s}
        </motion.button>
      ))}
    </div>
  );
}
