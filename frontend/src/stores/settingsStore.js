import { create } from 'zustand';
import api from '../services/api';

const applyThemeClass = (isDark) => {
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (isDark) {
    root.classList.add('dark');
    root.setAttribute('data-mode', 'dark');
    root.style.colorScheme = 'dark';
    if (meta) meta.setAttribute('content', '#081212');
  } else {
    root.classList.remove('dark');
    root.setAttribute('data-mode', 'light');
    root.style.colorScheme = 'light';
    if (meta) meta.setAttribute('content', '#f7f9f7');
  }
  document.body.classList.remove('light-mode');
};

const savedTheme = localStorage.getItem('smartlens_theme');
const initialDark = savedTheme === 'dark';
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
