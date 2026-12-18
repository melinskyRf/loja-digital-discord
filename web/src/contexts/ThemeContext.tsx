import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'purple' | 'blue' | 'green' | 'red' | 'orange';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as Theme) || 'purple';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    
    // Apply theme classes to document
    const root = document.documentElement;
    root.classList.remove('theme-purple', 'theme-blue', 'theme-green', 'theme-red', 'theme-orange');
    root.classList.add(`theme-${theme}`);
  }, [theme]);

  const toggleTheme = () => {
    const themes: Theme[] = ['purple', 'blue', 'green', 'red', 'orange'];
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};