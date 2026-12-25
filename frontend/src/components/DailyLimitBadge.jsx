import React from 'react';
import { useAuthStore } from '../stores/authStore';
import { Zap } from 'lucide-react';

export const DailyLimitBadge = () => {
  const { user } = useAuthStore();
  if (!user) return null;

  const used = user.daily_requests_used ?? 0;
  const limit = 50;
  const pct = Math.min(100, Math.round((used / limit) * 100));

  return (
    <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl glass-panel text-xs">
      <div className="w-6 h-6 rounded-lg bg-amber-50 border border-amber-200/80 dark:bg-amber-500/15 dark:border-amber-500/25 flex items-center justify-center">
        <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
      </div>
      <span className="text-ink-muted font-medium">Daily Quota</span>
      <span className="font-bold text-ink tabular-nums">{used} / {limit}</span>
      <div className="w-16 h-1.5 rounded-full bg-surface-secondary dark:bg-white/10 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            pct > 85
              ? 'bg-rose-500'
              : pct > 60
              ? 'bg-amber-500'
              : 'bg-gradient-to-r from-[#4F8CFF] to-[#8B7CFF]'
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
