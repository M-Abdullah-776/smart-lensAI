import React, { useState } from 'react';
import { Bell, X } from 'lucide-react';
import { useSettingsStore } from '../stores/settingsStore';

export const AnnouncementBanner = () => {
  const { announcements } = useSettingsStore();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || !announcements || announcements.length === 0) {
    return null;
  }

  const latest = announcements[0];

  return (
    <div className="w-full bg-indigo-50 dark:bg-gradient-to-r dark:from-indigo-950/90 dark:via-slate-900 dark:to-cyan-950/80 border-b border-indigo-200 dark:border-indigo-500/25 px-4 py-2.5 flex items-center justify-between text-xs text-indigo-900 dark:text-indigo-200 transition-colors">
      <div className="flex items-center gap-2 max-w-4xl mx-auto">
        <Bell className="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0 animate-pulse" />
        <span className="font-semibold text-indigo-700 dark:text-indigo-300">Announcement:</span>
        <span className="truncate">{latest.message}</span>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="p-1 rounded-lg hover:bg-indigo-100 text-indigo-600 dark:hover:bg-white/10 dark:text-slate-400 dark:hover:text-white transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
