import React from 'react';
import { AlertCircle } from 'lucide-react';

export const AiDisclaimer = ({ resume = false }) => {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap gap-2 my-3">
      <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-accent bg-accent-soft border border-line px-3 py-1.5 rounded-xl w-fit">
        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 text-accent" />
        <span>AI-generated output — verify critical details independently.</span>
      </div>
      {resume && (
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-accent bg-accent-soft border border-line px-3 py-1.5 rounded-xl w-fit">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 text-accent" />
          <span>Advisory diagnostics only — no guarantee of interview selection.</span>
        </div>
      )}
    </div>
  );
};
