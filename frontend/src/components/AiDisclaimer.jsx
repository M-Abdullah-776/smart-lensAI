import React from 'react';
import { AlertCircle } from 'lucide-react';

export const AiDisclaimer = ({ resume = false }) => {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap gap-2 my-3">
      <div className="flex items-center gap-1.5 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 dark:text-amber-300 dark:bg-amber-500/10 dark:border-amber-500/25 px-3 py-1.5 rounded-lg w-fit">
        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 text-amber-600 dark:text-amber-400" />
        <span>AI-generated, may not be 100% accurate.</span>
      </div>
      {resume && (
        <div className="flex items-center gap-1.5 text-xs font-medium text-sky-800 bg-sky-50 border border-sky-200 dark:text-sky-300 dark:bg-sky-500/10 dark:border-sky-500/25 px-3 py-1.5 rounded-lg w-fit">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 text-sky-600 dark:text-sky-400" />
          <span>Suggestions only, no guarantee of interview selection.</span>
        </div>
      )}
    </div>
  );
};
