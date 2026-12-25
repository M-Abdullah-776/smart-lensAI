import { create } from 'zustand';
import api from '../services/api';

const applyThemeClass = (isDark) => {
  const root = document.documentElement;
  if (isDark) {
    root.classList.add('dark');
    root.style.colorScheme = 'dark';
  } else {
    root.classList.remove('dark');
    root.style.colorScheme = 'light';
  }
  // Clean up any legacy light-mode body class
  document.body.classList.remove('light-mode');
};

const savedTheme = localStorage.getItem('smartlens_theme');
const initialDark = savedTheme ? savedTheme === 'dark' : true;
applyThemeClass(initialDark);

export const useSettingsStore = create((set) => ({
  particlesEnabled: localStorage.getItem('smartlens_particles') !== 'false',
  darkMode: initialDark,
  announcements: [],

  toggleParticles: () => {
    set((state) => {
      const next = !state.particlesEnabled;
      localStorage.setItem('smartlens_particles', String(next));
      return { particlesEnabled: next };
    });
  },

  toggleTheme: () => {
    set((state) => {
      const nextDark = !state.darkMode;
      localStorage.setItem('smartlens_theme', nextDark ? 'dark' : 'light');
      applyThemeClass(nextDark);
      return { darkMode: nextDark };
    });
  },

  setTheme: (mode) => {
    const isDark = mode === 'dark';
    localStorage.setItem('smartlens_theme', isDark ? 'dark' : 'light');
    applyThemeClass(isDark);
    set({ darkMode: isDark });
  },

  fetchAnnouncements: async () => {
    try {
      const res = await api.get('/api/announcements/active');
      set({ announcements: res.data });
    } catch (err) {
      // Announcements non-blocking
    }
  }
}));
