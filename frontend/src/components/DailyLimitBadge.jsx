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
      <div className="w-6 h-6 rounded-lg bg-accent-soft border border-line flex items-center justify-center">
        <Zap className="w-3.5 h-3.5 text-accent" />
      </div>
      <span className="text-muted font-medium">Daily Quota</span>
      <span className="font-bold text-ink tabular-nums">{used} / {limit}</span>
      <div className="w-16 h-1.5 rounded-full bg-paper border border-line overflow-hidden">
        <div
          className="h-full rounded-full bg-accent transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
