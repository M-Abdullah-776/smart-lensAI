import React from 'react';

const badgeStyles = {
  blue: 'bg-blue-50 text-blue-700 border-blue-200/90 dark:bg-[#4F8CFF]/15 dark:text-[#8BB4FF] dark:border-[#4F8CFF]/30',
  violet: 'bg-violet-50 text-violet-700 border-violet-200/90 dark:bg-[#8B7CFF]/15 dark:text-[#B9B0FF] dark:border-[#8B7CFF]/30',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200/90 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
  amber: 'bg-amber-50 text-amber-800 border-amber-200/90 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  rose: 'bg-rose-50 text-rose-700 border-rose-200/90 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
  cyan: 'bg-cyan-50 text-cyan-800 border-cyan-200/90 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-500/30',
  neutral: 'bg-[#EDF2FA] text-[#475569] border-slate-200/90 dark:bg-white/5 dark:text-slate-300 dark:border-white/10',
};

export const Badge = ({ children, tone = 'neutral', className = '' }) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
        badgeStyles[tone] || badgeStyles.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
};
