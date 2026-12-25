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
    <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shadow-sm text-xs">
      <Zap className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
      <span className="text-slate-500 dark:text-slate-400 font-medium">Daily Quota:</span>
      <span className="font-bold text-slate-900 dark:text-slate-100">{used} / {limit}</span>
      <div className="w-14 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden ml-0.5">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            pct > 85 ? 'bg-rose-500' : pct > 60 ? 'bg-amber-500' : 'bg-indigo-600 dark:bg-indigo-400'
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
