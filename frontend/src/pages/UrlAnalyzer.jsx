import React, { useState } from 'react';
import { AppShell } from '../components/layout/AppShell';
import { PageHeader } from '../components/layout/PageHeader';
import { ResultCard } from '../components/ResultCard';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';
import { Badge } from '../components/ui/Badge';
import api from '../services/api';
import {
  Globe,
  Search,
  RefreshCw,
  CheckCircle,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';

export const UrlAnalyzer = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('Please provide a valid webpage URL.');
      return;
    }

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      setError('URL must start with http:// or https://');
      return;
    }

    setError('');
    setLoading(true);
    setResult(null);

    try {
      const res = await api.post('/api/url/analyze', { url: url.trim() });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to analyze webpage content.');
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
        icon={<Globe className="w-5 h-5" />}
        tone="cyan"
        title="URL Content Analyzer"
        description="Extract readable text from any public website, strip ads and clutter, and synthesize executive briefs."
        right={
          result && (
            <Button variant="secondary" size="sm" onClick={handleReset}>
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Analyze Another</span>
            </Button>
          )
        }
      />

      {!result ? (
        <GlassCard variant="elevated" padding="p-6 sm:p-8" className="rounded-3xl">
          <form onSubmit={handleAnalyze} className="space-y-5">
            <div>
              <label htmlFor="target-url" className="block text-xs font-semibold text-ink-secondary mb-2">
                Webpage or Article URL
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="target-url"
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com/article-name"
                  required
                  className="w-full glass-input rounded-xl pl-11 pr-4 py-3 text-sm"
                />
              </div>
              <div className="flex items-center gap-2 mt-2 text-[11px] text-ink-muted">
                <ShieldAlert className="w-3.5 h-3.5 text-[#3B7BF6] dark:text-[#4F8CFF] flex-shrink-0" />
                <span>Protected by server-side SSRF validation (internal/private IPs strictly blocked).</span>
              </div>
            </div>

            {error && <Alert variant="error">{error}</Alert>}

            <Button type="submit" loading={loading} disabled={!url} size="lg" className="w-full">
              <span>{loading ? 'Fetching Live Page & Analyzing...' : 'Analyze Webpage'}</span>
            </Button>
          </form>
        </GlassCard>
      ) : (
        <div className="space-y-6">
          {/* WEBPAGE METADATA BAR */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <GlassCard padding="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">HTTP Status</p>
              <p className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 font-display mt-1">
                {result.status_code} OK
              </p>
            </GlassCard>
            <GlassCard padding="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Word Count</p>
              <p className="text-base font-extrabold text-ink font-display mt-1 tabular-nums">
                {result.word_count.toLocaleString()} words
              </p>
            </GlassCard>
            <GlassCard padding="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Reading Time</p>
              <p className="text-base font-extrabold text-[#3B7BF6] dark:text-[#4F8CFF] font-display mt-1">
                ~{result.reading_time_minutes} min
              </p>
            </GlassCard>
            <GlassCard padding="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Domain</p>
              <p className="text-xs font-bold text-ink mt-1.5 truncate">{result.domain}</p>
            </GlassCard>
          </div>

          <ResultCard title={`Page Synthesis: ${result.title}`} rawContent={result.summary}>
            <div className="space-y-6">
              <div className="pb-4 border-b border-line">
                <h3 className="text-base font-bold text-ink font-display">{result.title}</h3>
                <a
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#3B7BF6] hover:text-[#2B66D9] dark:text-[#4F8CFF] dark:hover:text-[#8BB4FF] inline-flex items-center gap-1 mt-1 font-mono max-w-full"
                >
                  <span className="truncate max-w-md">{result.url}</span>
                  <ExternalLink className="w-3 h-3 flex-shrink-0" />
                </a>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
                  Synthesized Summary
                </h4>
                <p className="text-sm text-ink-secondary leading-relaxed whitespace-pre-line">
                  {result.summary}
                </p>
              </div>

              {result.key_points && result.key_points.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2.5">
                    Key Points &amp; Takeaways
                  </h4>
                  <ul className="space-y-2.5">
                    {result.key_points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                        <CheckCircle className="w-4 h-4 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.main_topics && result.main_topics.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2.5">
                    Identified Topics
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {result.main_topics.map((t, idx) => (
                      <Badge key={idx} tone="cyan">{t}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ResultCard>

          <div className="flex justify-end">
            <Button variant="secondary" size="sm" onClick={handleReset}>
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Analyze Another URL</span>
            </Button>
          </div>
        </div>
      )}
    </AppShell>
  );
};
