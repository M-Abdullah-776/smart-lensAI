import React from 'react';
import { AlertCircle, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

const styles = {
  error: {
    wrap: 'bg-rose-50/90 border-rose-200 text-rose-800 dark:bg-rose-500/15 dark:border-rose-500/30 dark:text-rose-200',
    icon: <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600 dark:text-rose-400" />,
  },
  success: {
    wrap: 'bg-emerald-50/90 border-emerald-200 text-emerald-800 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-200',
    icon: <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />,
  },
  warning: {
    wrap: 'bg-amber-50/90 border-amber-200 text-amber-900 dark:bg-amber-500/15 dark:border-amber-500/30 dark:text-amber-200',
    icon: <AlertTriangle className="w-4 h-4 flex-shrink-0 text-amber-600 dark:text-amber-400" />,
  },
  info: {
    wrap: 'bg-blue-50/90 border-blue-200 text-blue-900 dark:bg-[#4F8CFF]/15 dark:border-[#4F8CFF]/30 dark:text-blue-200',
    icon: <Info className="w-4 h-4 flex-shrink-0 text-[#3B7BF6] dark:text-[#4F8CFF]" />,
  },
};

export const Alert = ({ variant = 'error', children, className = '' }) => {
  const cfg = styles[variant] || styles.info;
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`p-3.5 rounded-xl border text-xs sm:text-[13px] leading-relaxed flex items-start gap-2.5 ${cfg.wrap} ${className}`}
    >
      <span className="mt-0.5">{cfg.icon}</span>
      <div className="flex-1">{children}</div>
    </div>
  );
};
