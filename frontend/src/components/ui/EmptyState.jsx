import React from 'react';

export const EmptyState = ({ icon, title, description, action = null, className = '' }) => {
  return (
    <div className={`py-12 px-6 text-center flex flex-col items-center justify-center ${className}`}>
      {icon && (
        <div className="w-12 h-12 rounded-2xl bg-[#EDF2FA] border border-slate-200/80 text-[#3B7BF6] dark:bg-white/5 dark:border-white/10 dark:text-[#4F8CFF] flex items-center justify-center mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-sm sm:text-base font-bold text-ink font-display">{title}</h3>
      {description && (
        <p className="text-xs sm:text-sm text-ink-muted mt-1.5 max-w-sm leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
};
