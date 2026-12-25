import React from 'react';

const iconTones = {
  blue: 'bg-blue-50 border-blue-200/90 text-[#3B7BF6] dark:bg-[#4F8CFF]/15 dark:border-[#4F8CFF]/30 dark:text-[#4F8CFF]',
  violet: 'bg-violet-50 border-violet-200/90 text-[#7461E8] dark:bg-[#8B7CFF]/15 dark:border-[#8B7CFF]/30 dark:text-[#8B7CFF]',
  emerald: 'bg-emerald-50 border-emerald-200/90 text-emerald-600 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-400',
  amber: 'bg-amber-50 border-amber-200/90 text-amber-600 dark:bg-amber-500/15 dark:border-amber-500/30 dark:text-amber-400',
  rose: 'bg-rose-50 border-rose-200/90 text-rose-600 dark:bg-rose-500/15 dark:border-rose-500/30 dark:text-rose-400',
  cyan: 'bg-cyan-50 border-cyan-200/90 text-cyan-600 dark:bg-cyan-500/15 dark:border-cyan-500/30 dark:text-cyan-400',
};

export const PageHeader = ({ icon, tone = 'blue', title, description, right = null }) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
      <div className="flex items-start sm:items-center gap-3.5 min-w-0">
        {icon && (
          <div
            className={`w-11 h-11 rounded-2xl border flex items-center justify-center flex-shrink-0 shadow-glass-sm ${
              iconTones[tone] || iconTones.blue
            }`}
          >
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold font-display tracking-tight text-ink">
            {title}
          </h1>
          {description && (
            <p className="text-xs sm:text-sm text-ink-muted mt-0.5 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
      {right && <div className="flex items-center gap-2.5 flex-shrink-0">{right}</div>}
    </div>
  );
};
