import React from 'react';
import { AlertCircle, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

const styles = {
  error: {
    wrap: 'bg-accent-soft border-accent text-ink',
    icon: <AlertCircle className="w-4 h-4 flex-shrink-0 text-accent" />,
  },
  success: {
    wrap: 'bg-accent-soft border-line text-ink',
    icon: <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-accent" />,
  },
  warning: {
    wrap: 'bg-surface border-line text-ink',
    icon: <AlertTriangle className="w-4 h-4 flex-shrink-0 text-accent" />,
  },
  info: {
    wrap: 'bg-accent-soft border-line text-ink',
    icon: <Info className="w-4 h-4 flex-shrink-0 text-accent" />,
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
