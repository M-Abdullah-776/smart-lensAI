import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useSettingsStore } from '../stores/settingsStore';

export const ThemeToggle = ({ compact = false }) => {
  const { darkMode, toggleTheme } = useSettingsStore();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
      title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-line bg-surface-secondary/80 hover:bg-surface-secondary text-ink dark:bg-white/5 dark:hover:bg-white/10 dark:border-white/10 transition-all"
    >
      {darkMode ? (
        <Sun className="w-4 h-4 text-amber-300 transition-transform duration-200" />
      ) : (
        <Moon className="w-4 h-4 text-[#3B7BF6] transition-transform duration-200" />
      )}
      {!compact && (
        <span className="hidden lg:inline text-xs font-semibold text-ink-secondary">
          {darkMode ? 'Light' : 'Dark'}
        </span>
      )}
    </button>
  );
};
