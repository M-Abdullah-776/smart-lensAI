import React from 'react';
import { AlertCircle } from 'lucide-react';

export const AiDisclaimer = ({ resume = false }) => {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap gap-2 my-3">
      <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-800 bg-amber-50/90 border border-amber-200/90 dark:text-amber-300 dark:bg-amber-500/15 dark:border-amber-500/25 px-3 py-1.5 rounded-xl w-fit">
        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 text-amber-600 dark:text-amber-400" />
        <span>AI-generated output — verify critical details independently.</span>
      </div>
      {resume && (
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-800 bg-blue-50/90 border border-blue-200/90 dark:text-blue-200 dark:bg-[#4F8CFF]/15 dark:border-[#4F8CFF]/25 px-3 py-1.5 rounded-xl w-fit">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 text-[#3B7BF6] dark:text-[#4F8CFF]" />
          <span>Advisory diagnostics only — no guarantee of interview selection.</span>
        </div>
      )}
    </div>
  );
};
