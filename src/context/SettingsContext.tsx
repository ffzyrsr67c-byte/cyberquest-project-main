import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { CYBER_THEMES } from '@/data/themes';

export type ThemeId = string;

interface SettingsContextValue {
  soundEnabled: boolean;
  setSoundEnabled: (v: boolean) => void;
  theme: ThemeId;
  setTheme: (t: ThemeId) => void;
  ghostQuestionCount: number;
  incrementGhostQuestions: () => void;
}

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

const STORAGE_KEY = 'cyberquest_settings';

function applyThemeVars(themeId: string) {
  const theme = CYBER_THEMES.find((t) => t.id === themeId) ?? CYBER_THEMES[0];
  const root = document.documentElement;
  root.dataset.cyberTheme = themeId;
  Object.entries(theme.vars).forEach(([key, val]) => {
    root.style.setProperty(key, val);
  });
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [theme, setThemeState] = useState<ThemeId>('neon-default');
  const [ghostQuestionCount, setGhostQuestionCount] = useState(0);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      setSoundEnabled(s.soundEnabled ?? true);
      const savedTheme = s.theme ?? 'neon-default';
      setThemeState(savedTheme);
      applyThemeVars(savedTheme);
      setGhostQuestionCount(s.ghostQuestionCount ?? 0);
    } else {
      applyThemeVars('neon-default');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ soundEnabled, theme, ghostQuestionCount })
    );
    applyThemeVars(theme);
  }, [soundEnabled, theme, ghostQuestionCount]);

  const setTheme = (t: ThemeId) => setThemeState(t);

  const incrementGhostQuestions = () => setGhostQuestionCount((c) => c + 1);

  return (
    <SettingsContext.Provider
      value={{
        soundEnabled,
        setSoundEnabled,
        theme,
        setTheme,
        ghostQuestionCount,
        incrementGhostQuestions,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
