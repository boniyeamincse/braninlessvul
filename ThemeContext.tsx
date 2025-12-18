
import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'dark' | 'light';

interface ThemeContextType {
  theme: Theme;
  isAuto: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  setAuto: (isAuto: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuto, setIsAutoState] = useState<boolean>(() => {
    return localStorage.getItem('theme-auto') === 'true';
  });

  const getSystemTheme = (): Theme => 
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  const [theme, setThemeState] = useState<Theme>(() => {
    if (isAuto) return getSystemTheme();
    const saved = localStorage.getItem('theme') as Theme;
    return saved || getSystemTheme();
  });

  // Handle system theme changes
  useEffect(() => {
    if (!isAuto) return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setThemeState(e.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', handleChange);
    // Sync immediately if auto is turned on
    setThemeState(mediaQuery.matches ? 'dark' : 'light');

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [isAuto]);

  // Apply theme to DOM
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Persist auto setting
  useEffect(() => {
    localStorage.setItem('theme-auto', String(isAuto));
  }, [isAuto]);

  const toggleTheme = () => {
    setIsAutoState(false);
    setThemeState(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (t: Theme) => {
    setIsAutoState(false);
    setThemeState(t);
  };

  const setAuto = (auto: boolean) => {
    setIsAutoState(auto);
    if (auto) {
      setThemeState(getSystemTheme());
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, isAuto, toggleTheme, setTheme, setAuto }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
