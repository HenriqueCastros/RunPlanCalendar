import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeMode = 'default' | 'taylor-swift';

export type TaylorEra = 
  | 'lover'
  | 'folklore'
  | 'evermore'
  | 'midnights'
  | 'reputation'
  | '1989'
  | 'red'
  | 'speak-now'
  | 'fearless';

export const eraConfig: Record<TaylorEra, { name: string; appName: string; emoji: string }> = {
  'lover': { name: 'Lover', appName: 'LoverRun 💖', emoji: '💖' },
  'folklore': { name: 'Folklore', appName: 'FolkloreRun 🍂', emoji: '🍂' },
  'evermore': { name: 'Evermore', appName: 'EvermoreRun 🌲', emoji: '🌲' },
  'midnights': { name: 'Midnights', appName: 'MidnightRun 🌙', emoji: '🌙' },
  'reputation': { name: 'Reputation', appName: 'RepRun 🖤', emoji: '🖤' },
  '1989': { name: '1989', appName: '1989Run 🌊', emoji: '🌊' },
  'red': { name: 'Red', appName: 'RedRun ❤️', emoji: '❤️' },
  'speak-now': { name: 'Speak Now', appName: 'SpeakNowRun 💜', emoji: '💜' },
  'fearless': { name: 'Fearless', appName: 'FearlessRun ✨', emoji: '✨' },
};

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  era: TaylorEra;
  setEra: (era: TaylorEra) => void;
}

const THEME_STORAGE_KEY = 'runtracker-theme';
const ERA_STORAGE_KEY = 'runtracker-era';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return (stored as ThemeMode) || 'default';
  });

  const [era, setEraState] = useState<TaylorEra>(() => {
    const stored = localStorage.getItem(ERA_STORAGE_KEY);
    return (stored as TaylorEra) || 'lover';
  });

  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    localStorage.setItem(ERA_STORAGE_KEY, era);
    
    // Remove all theme classes
    const themeClasses = ['theme-default', 'theme-taylor-swift'];
    const eraClasses = Object.keys(eraConfig).map(e => `era-${e}`);
    document.documentElement.classList.remove(...themeClasses, ...eraClasses);
    
    // Apply current theme
    document.documentElement.classList.add(`theme-${theme}`);
    
    // Apply era class if Taylor Swift theme
    if (theme === 'taylor-swift') {
      document.documentElement.classList.add(`era-${era}`);
    }
  }, [theme, era]);

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
  };

  const setEra = (newEra: TaylorEra) => {
    setEraState(newEra);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, era, setEra }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
