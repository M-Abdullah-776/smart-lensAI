import React from 'react';

const iconTones = {
  blue: 'bg-accent-soft border-line text-accent',
  violet: 'bg-accent-soft border-line text-accent',
  emerald: 'bg-accent-soft border-line text-accent',
  amber: 'bg-accent-soft border-line text-accent',
  rose: 'bg-accent-soft border-line text-accent',
  cyan: 'bg-accent-soft border-line text-accent',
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
