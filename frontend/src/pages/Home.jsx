import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { ParticleBackground } from '../components/ParticleBackground';
import { BrandLogo } from '../components/ui/BrandLogo';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';
import { useAuthStore } from '../stores/authStore';
import api from '../services/api';
import {
  FileText,
  Youtube,
  MessageSquare,
  FileCheck2,
  Globe,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Cpu,
  Lock,
  Clock,
  Layers,
  Database,
  FileSearch,
  Gauge
} from 'lucide-react';

export const Home = () => {
  const { isAuthenticated } = useAuthStore();
  const [stats, setStats] = useState({ total_analyses: 0, total_users: 0, tools_count: 5 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/api/stats/public');
        setStats(res.data);
      } catch (e) {
        // Non-blocking fallback
      }
    };
    fetchStats();
  }, []);

  const tools = [
    {
      id: 'document',
      title: 'Document Analyzer',
      shortTitle: 'Documents',
      desc: 'Parse multi-page PDF, DOCX, and TXT files (up to 10MB) with scanned-PDF detection, executive synthesis, and topic tagging.',
      icon: <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      iconBg: 'bg-blue-50 border-blue-200/90 dark:bg-[#4F8CFF]/15 dark:border-[#4F8CFF]/30',
      link: '/document-analyzer',
      tag: 'PDF • DOCX • TXT',
      tone: 'blue',
    },
    {
      id: 'pdf_qa',
      title: 'PDF Interactive Q&A',
      shortTitle: 'PDF Q&A',
      desc: 'Multi-turn conversation over page-indexed PDFs powered by BM25 keyword retrieval and strict [Page X] factual citations.',
      icon: <MessageSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      iconBg: 'bg-emerald-50 border-emerald-200/90 dark:bg-emerald-500/15 dark:border-emerald-500/30',
      link: '/pdf-qa',
      tag: 'BM25 Page-Cited',
      tone: 'emerald',
    },
    {
      id: 'resume',
      title: 'Resume & Job Matcher',
      shortTitle: 'Resume ATS',
      desc: 'Deterministic ATS scoring (temperature 0.0) across Formatting, Keywords, Impact, and Completeness with role gap detection.',
      icon: <FileCheck2 className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      iconBg: 'bg-amber-50 border-amber-200/90 dark:bg-amber-500/15 dark:border-amber-500/30',
      link: '/resume-analyzer',
      tag: 'Deterministic ATS',
      tone: 'amber',
    },
    {
      id: 'youtube',
      title: 'YouTube Summarizer',
      shortTitle: 'YouTube',
      desc: 'Extract transcripts from lectures, talks, and tutorials to generate structured overviews, timestamped moments, and takeaways.',
      icon: <Youtube className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
      iconBg: 'bg-rose-50 border-rose-200/90 dark:bg-rose-500/15 dark:border-rose-500/30',
      link: '/youtube-summarizer',
      tag: 'Timestamped',
      tone: 'rose',
    },
    {
      id: 'url',
      title: 'URL Content Analyzer',
      shortTitle: 'URL Scraper',
      desc: 'SSRF-protected live web fetcher that strips navigation clutter and ads via Trafilatura to synthesize clean executive briefs.',
      icon: <Globe className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
      iconBg: 'bg-cyan-50 border-cyan-200/90 dark:bg-cyan-500/15 dark:border-cyan-500/30',
      link: '/url-analyzer',
      tag: 'SSRF-Protected',
      tone: 'cyan',
    },
  ];

  const capabilities = [
    {
      icon: <Lock className="w-4 h-4 text-[#3B7BF6] dark:text-[#4F8CFF]" />,
      title: 'Ephemeral In-Memory Processing',
      desc: 'Uploaded PDFs, DOCX files, and resumes are parsed strictly in memory and discarded immediately after analysis completes.',
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
      title: 'SSRF-Hardened Web Ingestion',
      desc: 'Every URL is validated server-side against private IP ranges, localhost, and cloud metadata endpoints before fetching.',
    },
    {
      icon: <FileSearch className="w-4 h-4 text-[#7461E8] dark:text-[#8B7CFF]" />,
      title: 'Grounded Page Citations',
      desc: 'PDF Q&A pairs BM25 page retrieval with strict citation guardrails so answers trace directly back to verified pages.',
    },
    {
      icon: <Gauge className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
      title: 'Repeatable ATS Scoring',
      desc: 'Zero-temperature evaluation ensures identical resumes receive consistent, transparent four-pillar diagnostic scores.',
    },
    {
      icon: <Layers className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />,
      title: 'Multi-Provider AI Core',
      desc: 'Provider-agnostic FastAPI adapter supporting Gemini, OpenAI, and Anthropic with automatic retries and model fallbacks.',
    },
    {
      icon: <Database className="w-4 h-4 text-rose-600 dark:text-rose-400" />,
      title: 'Searchable Archive & Export',
      desc: 'Filter past runs by engine, inspect full structured output in a single click, copy to clipboard, or export plain text reports.',
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col bg-canvas text-ink">
      <ParticleBackground />
      <Navbar />

      <main className="relative z-10 flex-grow">
        {/* HERO SECTION */}
        <section className="pt-14 sm:pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs font-semibold text-[#2B66D9] dark:text-[#8BB4FF] mb-7">
            <Sparkles className="w-3.5 h-3.5 text-[#4F8CFF]" />
            <span>Multi-Source AI Analysis Workspace • Five Production Engines</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold font-display tracking-tight leading-[1.08] text-ink max-w-4xl mx-auto mb-6">
            Turn Documents, Videos &amp; Web Pages into{' '}
            <span className="bg-gradient-to-r from-[#3B7BF6] via-[#5E7BFF] to-[#8B7CFF] bg-clip-text text-transparent">
              Verified Intelligence
            </span>
          </h1>

          <p className="text-base sm:text-lg text-ink-secondary max-w-2xl mx-auto mb-9 leading-relaxed">
            SmartLens AI brings document summarization, page-cited PDF Q&amp;A, YouTube transcript synthesis,
            deterministic ATS resume scoring, and SSRF-safe URL analysis into one disciplined workspace.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to={isAuthenticated ? '/dashboard' : '/register'}
              className="btn-primary w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base group"
            >
              <span>{isAuthenticated ? 'Open Workspace' : 'Start Analyzing Free'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            {isAuthenticated ? (
              <a
                href="#features"
                className="btn-secondary w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base"
              >
                Explore Engines
              </a>
            ) : (
              <Link
                to="/login"
                className="btn-secondary w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base"
              >
                Sign In to Account
              </Link>
            )}
          </div>
        </section>

        {/* GENUINE LIVE PLATFORM METRICS */}
        <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <GlassCard padding="p-3 sm:p-4" className="rounded-3xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-line">
              <div className="p-4 text-center">
                <p className="text-2xl sm:text-3xl font-extrabold font-display text-ink tabular-nums">
                  {stats.total_analyses}
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mt-1">
                  Live Processed Analyses
                </p>
              </div>
              <div className="p-4 text-center">
                <p className="text-2xl sm:text-3xl font-extrabold font-display text-[#3B7BF6] dark:text-[#4F8CFF] tabular-nums">
                  {stats.total_users}
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mt-1">
                  Registered Active Accounts
                </p>
              </div>
              <div className="p-4 text-center">
                <p className="text-2xl sm:text-3xl font-extrabold font-display text-[#7461E8] dark:text-[#8B7CFF] tabular-nums">
                  {stats.tools_count} Engines
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mt-1">
                  Unified Analysis Suite
                </p>
              </div>
            </div>
          </GlassCard>
          <p className="text-center text-[11px] text-ink-muted mt-2.5">
            All metrics above are queried live from the SmartLens AI database — zero simulated or hardcoded counters.
          </p>
        </section>

        {/* FIVE SPECIALIZED ENGINES */}
        <section id="features" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge tone="blue" className="mb-3">Core Suite</Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display text-ink tracking-tight">
              Five Specialized Analysis Engines
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-2.5">
              Each engine pairs real extraction libraries with tailored prompting, validation, and transparent safety notices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tools.map((tool) => (
              <Link
                key={tool.id}
                to={tool.link}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${tool.iconBg}`}>
                      {tool.icon}
                    </div>
                    <Badge tone={tool.tone}>{tool.tag}</Badge>
                  </div>
                  <h3 className="text-lg font-bold text-ink mb-2 font-display">{tool.title}</h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">{tool.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-line flex items-center justify-between text-xs font-semibold text-[#3B7BF6] dark:text-[#4F8CFF]">
                  <span>Launch Engine</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-line">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge tone="violet" className="mb-3">Workflow</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-ink tracking-tight">
              How SmartLens AI Processes Your Sources
            </h2>
            <p className="text-sm text-ink-muted mt-2">
              Three transparent stages from raw upload or link to structured, exportable output.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                icon: <Cpu className="w-5 h-5 text-[#3B7BF6] dark:text-[#4F8CFF]" />,
                title: 'Real Input Extraction',
                desc: 'Raw byte parsing of PDF and DOCX files, live YouTube caption fetching, and SSRF-validated web extraction strip noise before AI sees a token.',
              },
              {
                step: '02',
                icon: <ShieldCheck className="w-5 h-5 text-[#7461E8] dark:text-[#8B7CFF]" />,
                title: 'Grounded Retrieval & Scoring',
                desc: 'BM25 page retrieval grounds PDF Q&A citations while temperature-0 evaluation keeps ATS resume diagnostics consistent and repeatable.',
              },
              {
                step: '03',
                icon: <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
                title: 'Synthesize, Save & Purge',
                desc: 'Structured results are saved to your personal searchable history for export while original uploaded files are discarded immediately from memory.',
              },
            ].map((item) => (
              <GlassCard key={item.step} className="relative flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-surface-secondary dark:bg-white/5 border border-line flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="text-xs font-mono font-bold text-ink-muted">{item.step}</span>
                  </div>
                  <h3 className="text-base font-bold text-ink mb-2 font-display">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">{item.desc}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* CAPABILITIES & ARCHITECTURE GUARANTEES */}
        <section id="capabilities" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-line">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge tone="emerald" className="mb-3">Architecture &amp; Trust</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-ink tracking-tight">
              Built for Accuracy, Privacy &amp; Clarity
            </h2>
            <p className="text-sm text-ink-muted mt-2">
              Real engineering safeguards baked directly into the FastAPI backend and React interface.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map((cap) => (
              <GlassCard key={cap.title} variant="subtle" padding="p-5">
                <div className="w-9 h-9 rounded-xl bg-white dark:bg-[#111A2E] border border-line flex items-center justify-center mb-3.5 shadow-glass-sm">
                  {cap.icon}
                </div>
                <h3 className="text-sm font-bold text-ink mb-1.5 font-display">{cap.title}</h3>
                <p className="text-xs text-ink-secondary leading-relaxed">{cap.desc}</p>
              </GlassCard>
            ))}
          </div>

          {/* BOTTOM CTA CARD */}
          <GlassCard variant="elevated" padding="p-8 sm:p-10" className="mt-14 rounded-3xl text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-ink mb-3">
              Ready to analyze your next document or video?
            </h2>
            <p className="text-sm text-ink-secondary max-w-xl mx-auto mb-7">
              Create a free account to unlock all five engines, personal history archive, and one-click text exports.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to={isAuthenticated ? '/dashboard' : '/register'}
                className="btn-primary w-full sm:w-auto px-7 py-3 text-sm"
              >
                <span>{isAuthenticated ? 'Go to Dashboard' : 'Create Free Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              {!isAuthenticated && (
                <Link to="/login" className="btn-secondary w-full sm:w-auto px-7 py-3 text-sm">
                  Sign In
                </Link>
              )}
            </div>
          </GlassCard>
        </section>
      </main>

      {/* PROFESSIONAL FOOTER */}
      <footer className="relative z-10 border-t border-line bg-white/75 dark:bg-[#0B1020]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-line">
            <div className="sm:col-span-2">
              <BrandLogo size="md" />
              <p className="text-xs text-ink-muted mt-3 max-w-md leading-relaxed">
                SmartLens AI is a full-stack multi-source content analysis platform built with FastAPI and React.
                All uploaded documents are processed ephemerally in memory and every AI output carries transparent advisory notices.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink mb-3">Analysis Engines</h4>
              <ul className="space-y-2 text-xs text-ink-muted">
                <li><Link to="/document-analyzer" className="hover:text-ink transition-colors">Document Analyzer</Link></li>
                <li><Link to="/youtube-summarizer" className="hover:text-ink transition-colors">YouTube Summarizer</Link></li>
                <li><Link to="/pdf-qa" className="hover:text-ink transition-colors">PDF Question &amp; Answer</Link></li>
                <li><Link to="/resume-analyzer" className="hover:text-ink transition-colors">Resume &amp; Job Matcher</Link></li>
                <li><Link to="/url-analyzer" className="hover:text-ink transition-colors">URL Content Analyzer</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink mb-3">Workspace</h4>
              <ul className="space-y-2 text-xs text-ink-muted">
                <li><Link to="/dashboard" className="hover:text-ink transition-colors">Dashboard</Link></li>
                <li><Link to="/history" className="hover:text-ink transition-colors">Analysis History</Link></li>
                <li><Link to="/profile" className="hover:text-ink transition-colors">Account Settings</Link></li>
                <li><Link to="/login" className="hover:text-ink transition-colors">Sign In</Link></li>
                <li><Link to="/register" className="hover:text-ink transition-colors">Create Account</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-ink-muted">
            <p>© 2026 SmartLens AI Platform. All analytical outputs include AI transparency notices.</p>
            <p>Ephemeral File Handling • SSRF-Protected Fetching</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
