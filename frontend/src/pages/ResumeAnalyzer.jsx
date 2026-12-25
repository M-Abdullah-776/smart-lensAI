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
import {
  FileCheck2,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Briefcase,
  RefreshCw
} from 'lucide-react';

export const ResumeAnalyzer = () => {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!resumeFile) {
      setError('Please upload your resume file (PDF or DOCX).');
      return;
    }

    setError('');
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append('resume_file', resumeFile);
    if (jobDescription.trim()) {
      formData.append('job_description', jobDescription.trim());
    }

    try {
      const res = await api.post('/api/resume/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to analyze resume.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResumeFile(null);
    setJobDescription('');
    setResult(null);
    setError('');
  };

  return (
    <AppShell maxWidth="max-w-6xl">
      <PageHeader
        icon={<FileCheck2 className="w-5 h-5" />}
        tone="amber"
        title="Resume Analyzer & Job Matcher"
        description="Deterministic ATS diagnostic scoring (temperature 0.0) and tailored role alignment recommendations."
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* RESUME UPLOAD */}
          <GlassCard variant="elevated" className="flex flex-col justify-between rounded-3xl">
            <div>
              <h2 className="text-base font-bold text-ink mb-1.5 font-display">1. Upload Resume</h2>
              <p className="text-xs text-ink-muted mb-5">
                PDF or DOCX format. Your document is processed in memory and never stored permanently.
              </p>
              <UploadZone
                onFileSelect={(f) => setResumeFile(f)}
                accept=".pdf,.docx,.txt"
                maxSizeMB={10}
                label="Choose Resume File"
                hint="PDF, DOCX, or TXT (Max 10MB)"
              />
            </div>
          </GlassCard>

          {/* OPTIONAL JOB DESCRIPTION */}
          <GlassCard variant="elevated" className="flex flex-col justify-between rounded-3xl">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <h2 className="text-base font-bold text-ink font-display">2. Job Description (Optional)</h2>
                <Badge tone="blue">Job Matcher</Badge>
              </div>
              <p className="text-xs text-ink-muted mb-4">
                Paste the target job posting to receive custom keyword alignment and missing skill diagnostics.
              </p>
              <textarea
                rows={7}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste job posting requirements, responsibilities, or skills here..."
                className="w-full glass-input rounded-xl p-3.5 text-xs font-mono leading-relaxed resize-none"
              />
            </div>

            {error && <Alert variant="error" className="mt-4">{error}</Alert>}

            <Button
              onClick={handleAnalyze}
              disabled={!resumeFile}
              loading={loading}
              size="lg"
              className="w-full mt-5"
            >
              <span>{loading ? 'Computing ATS Diagnostics...' : 'Analyze Resume'}</span>
            </Button>
          </GlassCard>
        </div>
      ) : (
        <div className="space-y-6">
          {/* TOP SCORE DISPLAY CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard variant="elevated" className="flex flex-col items-center justify-center text-center">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="stroke-slate-200 dark:stroke-slate-700/80"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="stroke-[#4F8CFF]"
                    strokeWidth="8"
                    strokeDasharray={251.2}
                    strokeDashoffset={251.2 - (251.2 * result.overall_score) / 100}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-extrabold text-ink font-display tabular-nums">
                    {result.overall_score}
                  </span>
                  <span className="text-[10px] font-semibold text-ink-muted uppercase tracking-wider">
                    out of 100
                  </span>
                </div>
              </div>
              <h3 className="text-sm font-bold text-ink mt-3 font-display">ATS Compatibility Score</h3>
              <p className="text-[11px] text-ink-muted mt-1">Deterministic standard measurement</p>
            </GlassCard>

            <GlassCard variant="elevated" className="md:col-span-2 flex flex-col justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-4">
                Four-Pillar Performance Breakdown
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(result.breakdown || {}).map(([key, val]) => (
                  <div key={key} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="capitalize font-semibold text-ink">{key}</span>
                      <span className="font-bold text-[#3B7BF6] dark:text-[#4F8CFF] tabular-nums">{val}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-secondary dark:bg-white/10 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#4F8CFF] to-[#8B7CFF] rounded-full transition-all duration-500"
                        style={{ width: `${val}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {result.job_match && (
                <div className="mt-5 pt-4 border-t border-line flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                    <span className="text-xs font-semibold text-ink">Job Description Match:</span>
                  </div>
                  <Badge tone="cyan" className="font-mono text-xs">
                    {result.job_match.match_percentage}% Match
                  </Badge>
                </div>
              )}
            </GlassCard>
          </div>

          <ResultCard title="Resume Diagnostic Report" rawContent={result} isResume={true}>
            <div className="space-y-6">
              {result.strengths && result.strengths.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Candidate Strengths</span>
                  </h4>
                  <ul className="space-y-2">
                    {result.strengths.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.weaknesses && result.weaknesses.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 mb-2.5 flex items-center gap-1.5">
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Areas for Improvement</span>
                  </h4>
                  <ul className="space-y-2">
                    {result.weaknesses.map((w, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                        <span className="text-rose-600 dark:text-rose-400 font-bold">•</span>
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.suggestions && result.suggestions.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-2.5 flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Actionable Rewrite Suggestions</span>
                  </h4>
                  <ul className="space-y-2">
                    {result.suggestions.map((sg, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                        <span className="text-amber-600 dark:text-amber-400 font-bold">•</span>
                        <span>{sg}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.job_match && (
                <div className="p-4 rounded-2xl glass-subtle space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Target Role Alignment</span>
                  </h4>
                  {result.job_match.missing_requirements && (
                    <div>
                      <p className="text-xs font-semibold text-ink-muted mb-2">Missing Requirements:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {result.job_match.missing_requirements.map((m, i) => (
                          <Badge key={i} tone="rose">{m}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  {result.job_match.tailoring_advice && (
                    <p className="text-xs sm:text-sm text-ink-secondary italic">
                      Advice: {result.job_match.tailoring_advice}
                    </p>
                  )}
                </div>
              )}
            </div>
          </ResultCard>

          <div className="flex justify-end">
            <Button variant="secondary" size="sm" onClick={handleReset}>
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Analyze Another Resume</span>
            </Button>
          </div>
        </div>
      )}
    </AppShell>
  );
};
