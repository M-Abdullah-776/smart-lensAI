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
    <div className="w-full bg-gradient-to-r from-[#4F8CFF]/15 via-[#8B7CFF]/10 to-[#4F8CFF]/15 dark:from-[#4F8CFF]/20 dark:via-[#111A2E] dark:to-[#8B7CFF]/20 border-b border-line px-4 py-2.5 flex items-center justify-between text-xs text-ink dark:text-slate-200 transition-colors">
      <div className="flex items-center gap-2 max-w-5xl mx-auto min-w-0">
        <Bell className="w-3.5 h-3.5 text-[#3B7BF6] dark:text-[#4F8CFF] flex-shrink-0" />
        <span className="font-bold text-[#2B66D9] dark:text-[#8BB4FF] flex-shrink-0">Notice:</span>
        <span className="truncate">{latest.message}</span>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-ink-muted hover:text-ink transition-colors flex-shrink-0 ml-2"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
