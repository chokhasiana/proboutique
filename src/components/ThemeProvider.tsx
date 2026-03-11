import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeMode } from '../types';
import { siteConfig } from '../siteConfig';

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(siteConfig.theme);

  useEffect(() => {
    const root = window.document.documentElement;
    const themeClasses = ['theme-industrial', 'theme-minimalist', 'theme-obsidian', 'theme-ivory'];
    root.classList.remove(...themeClasses);
    root.classList.add(`theme-${theme}`);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};
