import React, { useState } from 'react';
import { AppShell } from '../components/layout/AppShell';
import { PageHeader } from '../components/layout/PageHeader';
import { ResultCard } from '../components/ResultCard';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';
import { Badge } from '../components/ui/Badge';
import api from '../services/api';
import { Youtube, Search, RefreshCw, Clock, CheckCircle } from 'lucide-react';

export const YouTubeSummarizer = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleSummarize = async (e) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('Please provide a valid YouTube link.');
      return;
    }

    setError('');
    setLoading(true);
    setResult(null);

    try {
      const res = await api.post('/api/youtube/summarize', { url: url.trim() });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to summarize YouTube video.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setUrl('');
    setResult(null);
    setError('');
  };

  return (
    <AppShell maxWidth="max-w-5xl">
      <PageHeader
        icon={<Youtube className="w-5 h-5" />}
        tone="rose"
        title="YouTube Summarizer"
        description="Extract transcripts and synthesize timestamped insights from lectures, talks, and tutorials."
        right={
          result && (
            <Button variant="secondary" size="sm" onClick={handleReset}>
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Summarize Another</span>
            </Button>
          )
        }
      />

      {!result ? (
        <GlassCard variant="elevated" padding="p-6 sm:p-8" className="rounded-3xl">
          <form onSubmit={handleSummarize} className="space-y-5">
            <div>
              <label htmlFor="yt-url" className="block text-xs font-semibold text-ink-secondary mb-2">
                YouTube Video URL
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="yt-url"
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                  required
                  className="w-full glass-input rounded-xl pl-11 pr-4 py-3 text-sm"
                />
              </div>
              <p className="text-[11px] text-ink-muted mt-2">
                Supports standard watch, youtu.be, shorts, and embed links with captions or multimodal fallback.
              </p>
            </div>

            {error && <Alert variant="error">{error}</Alert>}

            <Button type="submit" loading={loading} disabled={!url} size="lg" className="w-full">
              <span>{loading ? 'Fetching Captions & Analyzing...' : 'Summarize Video'}</span>
            </Button>
          </form>
        </GlassCard>
      ) : (
        <div className="space-y-6">
          {/* VIDEO HEADER CARD */}
          <GlassCard padding="p-4 sm:p-5" className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {result.thumbnail && (
              <img
                src={result.thumbnail}
                alt={result.title}
                className="w-full sm:w-48 h-28 object-cover rounded-xl border border-line shadow-glass-sm flex-shrink-0"
              />
            )}
            <div className="min-w-0">
              <Badge tone="rose">YouTube Source</Badge>
              <h2 className="text-base sm:text-lg font-bold text-ink mt-2 line-clamp-2 font-display">
                {result.title}
              </h2>
              <p className="text-xs text-ink-muted mt-1">Channel: {result.channel}</p>
            </div>
          </GlassCard>

          <ResultCard title="Video Insights & Summary" rawContent={result.summary}>
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
                  Overview
                </h4>
                <p className="text-sm text-ink-secondary leading-relaxed whitespace-pre-line">
                  {result.summary}
                </p>
              </div>

              {result.key_points_with_timestamps && result.key_points_with_timestamps.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-3 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#4F8CFF]" />
                    <span>Timestamped Key Moments</span>
                  </h4>
                  <div className="space-y-2">
                    {result.key_points_with_timestamps.map((pt, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-3 rounded-xl glass-subtle"
                      >
                        <span className="text-xs font-mono font-bold text-rose-700 bg-rose-50 border border-rose-200 dark:text-rose-300 dark:bg-rose-500/15 dark:border-rose-500/30 px-2 py-0.5 rounded-lg flex-shrink-0">
                          {pt.timestamp}
                        </span>
                        <span className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {pt.point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.takeaways && result.takeaways.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2.5">
                    Core Takeaways
                  </h4>
                  <ul className="space-y-2.5">
                    {result.takeaways.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                        <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </ResultCard>

          <div className="flex justify-end">
            <Button variant="secondary" size="sm" onClick={handleReset}>
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Summarize Another Video</span>
            </Button>
          </div>
        </div>
      )}
    </AppShell>
  );
};
