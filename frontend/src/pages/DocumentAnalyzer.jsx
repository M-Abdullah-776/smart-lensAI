import React, { useState } from 'react';
import { AppShell } from '../components/layout/AppShell';
import { PageHeader } from '../components/layout/PageHeader';
import { UploadZone } from '../components/UploadZone';
import { ResultCard } from '../components/ResultCard';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';
import { Badge } from '../components/ui/Badge';
import api from '../services/api';
import { FileText, RefreshCw, CheckCircle } from 'lucide-react';

export const DocumentAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [keyPoints, setKeyPoints] = useState(true);
  const [detailed, setDetailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please select a document file to analyze.');
      return;
    }

    setError('');
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await api.post(
        `/api/document/analyze?key_points=${keyPoints}&detailed=${detailed}`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      );
      setResult(res.data);
    } catch (err) {
      const data = err.response?.data;
      if (data?.detail) {
        if (Array.isArray(data.detail)) {
          setError(data.detail.map((d) => d.msg || JSON.stringify(d)).join('. '));
        } else if (typeof data.detail === 'string') {
          setError(data.detail);
        } else {
          setError(JSON.stringify(data.detail));
        }
      } else if (!err.response) {
        setError('Cannot reach server. The backend may be waking up or the file upload timed out — please try again.');
      } else {
        setError('An error occurred during document analysis. Please check the file and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setResult(null);
    setError('');
  };

  return (
    <AppShell maxWidth="max-w-5xl">
      <PageHeader
        icon={<FileText className="w-5 h-5" />}
        tone="blue"
        title="Document Analyzer"
        description="Deep text extraction and hierarchical summarization for PDF, DOCX, and TXT files."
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
        <GlassCard variant="elevated" padding="p-6 sm:p-8" className="space-y-6 rounded-3xl">
          <UploadZone
            onFileSelect={(f) => setFile(f)}
            accept=".pdf,.docx,.txt"
            maxSizeMB={10}
            label="Drop your document here or click to browse"
            hint="Supported formats: PDF, DOCX, TXT (Maximum 10MB • Processed strictly in memory)"
          />

          {/* OPTIONS */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-4 border-t border-line">
            <label className="flex items-center gap-2.5 cursor-pointer text-xs sm:text-sm font-medium text-ink-secondary">
              <input
                type="checkbox"
                checked={keyPoints}
                onChange={(e) => setKeyPoints(e.target.checked)}
                className="rounded border-line-strong text-[#4F8CFF] focus:ring-[#4F8CFF]"
              />
              <span>Extract Bulleted Key Points</span>
            </label>

            <label className="flex items-center gap-2.5 cursor-pointer text-xs sm:text-sm font-medium text-ink-secondary">
              <input
                type="checkbox"
                checked={detailed}
                onChange={(e) => setDetailed(e.target.checked)}
                className="rounded border-line-strong text-[#4F8CFF] focus:ring-[#4F8CFF]"
              />
              <span>Detailed Executive Synthesis</span>
            </label>
          </div>

          {error && <Alert variant="error">{error}</Alert>}

          <Button
            onClick={handleAnalyze}
            disabled={!file}
            loading={loading}
            size="lg"
            className="w-full"
          >
            <span>{loading ? 'Extracting & Summarizing...' : 'Analyze Document'}</span>
          </Button>
        </GlassCard>
      ) : (
        <div className="space-y-6">
          {result.is_duplicate && (
            <Alert variant="warning">
              Note: An identical document was analyzed earlier in this session.
            </Alert>
          )}

          {/* DOCUMENT METRICS BAR */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            <GlassCard padding="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Word Count</p>
              <p className="text-lg font-extrabold text-ink font-display mt-1 tabular-nums">
                {result.word_count.toLocaleString()} words
              </p>
            </GlassCard>
            <GlassCard padding="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Pages</p>
              <p className="text-lg font-extrabold text-[#3B7BF6] dark:text-[#4F8CFF] font-display mt-1 tabular-nums">
                {result.page_count} pages
              </p>
            </GlassCard>
            <GlassCard padding="p-4" className="col-span-2 sm:col-span-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Source File</p>
              <p className="text-sm font-bold text-ink mt-1.5 truncate">{result.filename}</p>
            </GlassCard>
          </div>

          <ResultCard title={`Analysis: ${result.filename}`} rawContent={result.summary}>
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
                  Executive Summary
                </h4>
                <p className="text-sm text-ink-secondary leading-relaxed whitespace-pre-line">
                  {result.summary}
                </p>
              </div>

              {result.key_points && result.key_points.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2.5">
                    Key Points &amp; Findings
                  </h4>
                  <ul className="space-y-2.5">
                    {result.key_points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                        <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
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
                      <Badge key={idx} tone="blue">{t}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ResultCard>

          <div className="flex justify-end">
            <Button variant="secondary" size="sm" onClick={handleReset}>
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Upload Another Document</span>
            </Button>
          </div>
        </div>
      )}
    </AppShell>
  );
};
