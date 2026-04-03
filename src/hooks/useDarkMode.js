/**
 * Dark mode theme hook
 * Manages theme state and persistence
 */

import { useState, useEffect, useCallback } from 'react';

export function useDarkMode() {
  const [isDarkMode, setIsDarkModeState] = useState(() => {
    // Initialize with saved theme immediately
    const savedTheme = localStorage.getItem('finance_dashboard_theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    // Check system preference
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });
  
  const [mounted, setMounted] = useState(false);

  // Apply initial theme on mount
  useEffect(() => {
    setMounted(true);
    const htmlElement = document.documentElement;
    
    // Get the current mode
    const savedTheme = localStorage.getItem('finance_dashboard_theme');
    const isCurrentlyDark = savedTheme ? savedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Apply immediately
    if (isCurrentlyDark) {
      htmlElement.classList.add('dark-mode');
      htmlElement.setAttribute('data-theme', 'dark');
    } else {
      htmlElement.classList.remove('dark-mode');
      htmlElement.setAttribute('data-theme', 'light');
    }
  }, []);

  // Apply theme changes when isDarkMode updates
  useEffect(() => {
    const htmlElement = document.documentElement;
    const bodyElement = document.body;
    
    if (isDarkMode) {
      htmlElement.classList.add('dark-mode');
      htmlElement.setAttribute('data-theme', 'dark');
      bodyElement.style.background = 'linear-gradient(135deg, #111827 0%, #1f2937 100%)';
      bodyElement.style.color = '#f0f0f0';
    } else {
      htmlElement.classList.remove('dark-mode');
      htmlElement.setAttribute('data-theme', 'light');
      bodyElement.style.background = 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)';
      bodyElement.style.color = '#111827';
    }
    
    localStorage.setItem('finance_dashboard_theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleDarkMode = useCallback(() => {
    setIsDarkModeState(prev => !prev);
  }, []);

  return {
    isDarkMode,
    toggleDarkMode
  };
}
