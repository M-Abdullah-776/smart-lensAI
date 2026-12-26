import React from 'react';

const badgeStyles = {
  blue: 'bg-accent-soft text-accent border-line',
  violet: 'bg-accent-soft text-accent border-line',
  emerald: 'bg-accent-soft text-accent border-line',
  amber: 'bg-accent-soft text-accent border-line',
  rose: 'bg-accent-soft text-accent border-line',
  cyan: 'bg-accent-soft text-accent border-line',
  neutral: 'bg-surface text-muted border-line',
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
