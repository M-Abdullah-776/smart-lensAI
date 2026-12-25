import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { UploadZone } from '../components/UploadZone';
import { ResultCard } from '../components/ResultCard';
import api from '../services/api';
import { FileText, Loader2, RefreshCw, CheckCircle, AlertTriangle } from 'lucide-react';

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
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <div className="flex-grow flex">
        <Sidebar />

        <main className="flex-1 p-6 lg:p-8 max-w-5xl mx-auto w-full">
          <div className="flex items-center gap-3.5 mb-6">
            <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200/80 text-blue-600 dark:bg-blue-500/15 dark:border-blue-500/25 dark:text-blue-400 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold font-display text-slate-900 dark:text-white">
                Document Analyzer
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Deep text extraction & hierarchical summarization for PDF, DOCX, and TXT files.
              </p>
            </div>
          </div>

          {!result ? (
            <div className="glass-panel p-6 sm:p-8 rounded-2xl space-y-6">
              <UploadZone
                onFileSelect={(f) => setFile(f)}
                accept=".pdf,.docx,.txt"
                maxSizeMB={10}
                label="Drop your document here or click to browse"
                hint="Supported formats: PDF, DOCX, TXT (Maximum 10MB)"
              />

              {/* OPTIONS */}
              <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={keyPoints}
                    onChange={(e) => setKeyPoints(e.target.checked)}
                    className="rounded border-slate-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Extract Bulleted Key Points</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={detailed}
                    onChange={(e) => setDetailed(e.target.checked)}
                    className="rounded border-slate-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Detailed Executive Synthesis</span>
                </label>
              </div>

              {error && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 dark:bg-rose-500/10 dark:border-rose-500/25 dark:text-rose-300 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="button"
                onClick={handleAnalyze}
                disabled={!file || loading}
                className="btn-primary w-full py-3 text-sm"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Extracting & Summarizing (under 10s)...</span>
                  </>
                ) : (
                  <span>Analyze Document</span>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {result.is_duplicate && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 dark:bg-amber-500/10 dark:border-amber-500/25 dark:text-amber-300 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  <span>Note: An identical document was analyzed earlier in this session.</span>
                </div>
              )}

              {/* DOCUMENT METRICS BAR */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="glass-panel p-4 rounded-xl">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Total Word Count</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                    {result.word_count.toLocaleString()} words
                  </p>
                </div>
                <div className="glass-panel p-4 rounded-xl">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Page Count</p>
                  <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {result.page_count} pages
                  </p>
                </div>
                <div className="glass-panel p-4 rounded-xl col-span-2 sm:col-span-1">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Document Name</p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1 truncate">
                    {result.filename}
                  </p>
                </div>
              </div>

              <ResultCard title={`Analysis: ${result.filename}`} rawContent={result.summary}>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      Executive Summary
                    </h4>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                      {result.summary}
                    </p>
                  </div>

                  {result.key_points && result.key_points.length > 0 && (
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                        Key Points & Findings
                      </h4>
                      <ul className="space-y-2">
                        {result.key_points.map((pt, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                            <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {result.main_topics && result.main_topics.length > 0 && (
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                        Identified Topics
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {result.main_topics.map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:border-indigo-500/25 dark:text-indigo-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </ResultCard>

              <div className="flex justify-end">
                <button type="button" onClick={handleReset} className="btn-secondary px-5 py-2.5 text-xs">
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Upload Another Document</span>
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
