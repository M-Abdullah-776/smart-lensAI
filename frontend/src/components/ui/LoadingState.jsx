import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingState = ({ label = 'Loading...', rows = 3 }) => {
  return (
    <div className="py-10 px-6 flex flex-col items-center justify-center gap-4">
      <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-ink-muted">
        <Loader2 className="w-4 h-4 animate-spin text-[#4F8CFF]" />
        <span>{label}</span>
      </div>
      <div className="w-full max-w-xl space-y-2.5">
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="h-10 rounded-xl bg-[#EDF2FA]/90 dark:bg-white/5 animate-pulse"
            style={{ opacity: 1 - i * 0.2 }}
          />
        ))}
      </div>
    </div>
  );
};
