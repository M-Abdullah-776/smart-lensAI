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
    <div className="w-full bg-accent-soft border-b border-line px-4 py-2.5 flex items-center justify-between text-xs text-ink transition-colors">
      <div className="flex items-center gap-2 max-w-5xl mx-auto min-w-0">
        <Bell className="w-3.5 h-3.5 text-accent flex-shrink-0" />
        <span className="font-bold text-accent flex-shrink-0">Notice:</span>
        <span className="truncate">{latest.message}</span>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="p-1 rounded-lg hover:bg-surface text-muted hover:text-ink transition-colors flex-shrink-0 ml-2"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
