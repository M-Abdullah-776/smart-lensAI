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
  ShieldAlert,
  ClipboardPaste
} from 'lucide-react';

export const UrlAnalyzer = () => {
  const [mode, setMode] = useState('url'); // 'url' | 'paste'
  const [url, setUrl] = useState('');
  const [rawText, setRawText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleAnalyze = async (e) => {
    e.preventDefault();

    if (mode === 'url') {
      if (!url.trim()) {
        setError('Please provide a valid webpage URL.');
        return;
      }
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        setError('URL must start with http:// or https://');
        return;
      }
    } else {
      if (!rawText.trim() || rawText.trim().split(/\s+/).length < 15) {
        setError('Please paste at least 15 words of article text to analyze.');
        return;
      }
    }

    setError('');
    setLoading(true);
    setResult(null);

    try {
      const payload =
        mode === 'paste'
          ? { url: url.trim(), raw_text: rawText.trim() }
          : { url: url.trim() };
      const res = await api.post('/api/url/analyze', payload);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to analyze webpage content.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setUrl('');
    setRawText('');
    setResult(null);
    setError('');
  };

  const isBlockedError =
    mode === 'url' &&
    Boolean(error) &&
    (error.includes('403') || error.includes('401') || error.includes('anti-bot') || error.includes('SPA'));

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
          {/* INPUT MODE SWITCHER */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('url');
                setError('');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-all border ${
                mode === 'url'
                  ? 'bg-accent text-on-accent border-accent shadow-brand'
                  : 'bg-paper text-muted hover:text-ink border-line'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Fetch from URL</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('paste');
                setError('');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-all border ${
                mode === 'paste'
                  ? 'bg-accent text-on-accent border-accent shadow-brand'
                  : 'bg-paper text-muted hover:text-ink border-line'
              }`}
            >
              <ClipboardPaste className="w-3.5 h-3.5" />
              <span>Paste Article Text</span>
            </button>
          </div>

          <form onSubmit={handleAnalyze} className="space-y-5">
            <div>
              <label htmlFor="target-url" className="block text-xs font-semibold text-ink mb-2">
                {mode === 'url' ? 'Webpage or Article URL' : 'Source URL (Optional)'}
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="target-url"
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com/article-name"
                  required={mode === 'url'}
                  className="w-full glass-input rounded-xl pl-11 pr-4 py-3 text-sm"
                />
              </div>
              {mode === 'url' && (
                <div className="flex items-center gap-2 mt-2 text-[11px] text-muted">
                  <ShieldAlert className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                  <span>Protected by server-side SSRF validation (internal/private IPs strictly blocked).</span>
                </div>
              )}
            </div>

            {mode === 'paste' && (
              <div>
                <label htmlFor="pasted-article" className="block text-xs font-semibold text-ink mb-2">
                  Article Text
                </label>
                <textarea
                  id="pasted-article"
                  rows={8}
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder="Copy the article text from your browser and paste it here (ideal for websites that block automated fetching)..."
                  required
                  className="w-full glass-input rounded-xl p-3.5 text-sm leading-relaxed resize-y"
                />
              </div>
            )}

            {error && (
              <div className="space-y-3">
                <Alert variant="error">{error}</Alert>
                {isBlockedError && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl glass-subtle">
                    <p className="text-xs text-muted">
                      This site blocks automated server requests. Open the page in your browser, copy the article text, and analyze it directly:
                    </p>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setMode('paste');
                        setError('');
                      }}
                      className="flex-shrink-0"
                    >
                      <ClipboardPaste className="w-3.5 h-3.5" />
                      <span>Paste Article Text Instead</span>
                    </Button>
                  </div>
                )}
              </div>
            )}

            <Button
              type="submit"
              loading={loading}
              disabled={mode === 'url' ? !url : !rawText.trim()}
              size="lg"
              className="w-full"
            >
              <span>
                {loading
                  ? mode === 'url'
                    ? 'Fetching Live Page & Analyzing...'
                    : 'Synthesizing Article Brief...'
                  : mode === 'url'
                  ? 'Analyze Webpage'
                  : 'Analyze Pasted Text'}
              </span>
            </Button>
          </form>
        </GlassCard>
      ) : (
        <div className="space-y-6">
          {/* WEBPAGE METADATA BAR */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <GlassCard padding="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">HTTP Status</p>
              <p className="text-base font-extrabold text-accent font-display mt-1">
                {result.status_code} OK
              </p>
            </GlassCard>
            <GlassCard padding="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Word Count</p>
              <p className="text-base font-extrabold text-ink font-display mt-1 tabular-nums">
                {result.word_count.toLocaleString()} words
              </p>
            </GlassCard>
            <GlassCard padding="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Reading Time</p>
              <p className="text-base font-extrabold text-accent font-display mt-1">
                ~{result.reading_time_minutes} min
              </p>
            </GlassCard>
            <GlassCard padding="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Domain</p>
              <p className="text-xs font-bold text-ink mt-1.5 truncate">{result.domain}</p>
            </GlassCard>
          </div>

          <ResultCard title={`Page Synthesis: ${result.title}`} rawContent={result.summary}>
            <div className="space-y-6">
              <div className="pb-4 border-b border-line">
                <h3 className="text-base font-bold text-ink font-display">{result.title}</h3>
                {result.url && (
                  <a
                    href={result.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-accent hover:opacity-80 inline-flex items-center gap-1 mt-1 font-mono max-w-full"
                  >
                    <span className="truncate max-w-md">{result.url}</span>
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                  </a>
                )}
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
                  Synthesized Summary
                </h4>
                <p className="text-sm text-ink leading-relaxed whitespace-pre-line">
                  {result.summary}
                </p>
              </div>

              {result.key_points && result.key_points.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-2.5">
                    Key Points &amp; Takeaways
                  </h4>
                  <ul className="space-y-2.5">
                    {result.key_points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-ink">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.main_topics && result.main_topics.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-2.5">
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
