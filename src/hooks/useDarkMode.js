/**
 * Dark mode theme hook
 * Manages theme state and persistence
 */

import { useState, useEffect, useCallback } from 'react';

export function useDarkMode() {
  const [isDarkMode, setIsDarkModeState] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Load theme preference on mount
  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('finance_dashboard_theme');
    if (savedTheme) {
      setIsDarkModeState(savedTheme === 'dark');
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDarkModeState(prefersDark);
    }
  }, []);

  // Apply theme to DOM
  useEffect(() => {
    if (!mounted) return;
    
    if (isDarkMode) {
      document.documentElement.classList.add('dark-mode');
    } else {
      document.documentElement.classList.remove('dark-mode');
    }
    localStorage.setItem('finance_dashboard_theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode, mounted]);

  const toggleDarkMode = useCallback(() => {
    setIsDarkModeState(prev => !prev);
  }, []);

  return {
    isDarkMode,
    toggleDarkMode
  };
}
