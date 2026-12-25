import React, { useState } from 'react';
import { Copy, Check, Download, Sparkles } from 'lucide-react';
import { AiDisclaimer } from './AiDisclaimer';
import { GlassCard } from './ui/GlassCard';
import { Button } from './ui/Button';

export const ResultCard = ({ title, rawContent, children, isResume = false }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy = typeof rawContent === 'string' ? rawContent : JSON.stringify(rawContent, null, 2);
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const textToDownload = typeof rawContent === 'string' ? rawContent : JSON.stringify(rawContent, null, 2);
    const blob = new Blob([textToDownload], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_analysis.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <GlassCard variant="elevated" className="w-full mt-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-line gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4F8CFF]/15 to-[#8B7CFF]/15 border border-[#4F8CFF]/25 text-[#3B7BF6] dark:text-[#4F8CFF] flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-ink font-display truncate">{title}</h3>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <Button variant="secondary" size="sm" onClick={handleCopy} title="Copy Output">
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </Button>

          <Button variant="secondary" size="sm" onClick={handleDownload} title="Download TXT">
            <Download className="w-3.5 h-3.5" />
            <span>Export TXT</span>
          </Button>
        </div>
      </div>

      <AiDisclaimer resume={isResume} />

      <div className="mt-4 text-ink-secondary">{children}</div>
    </GlassCard>
  );
};
