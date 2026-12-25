import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { ParticleBackground } from '../components/ParticleBackground';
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
  Lock
} from 'lucide-react';

export const Home = () => {
  const [stats, setStats] = useState({ total_analyses: 0, total_users: 0, tools_count: 5 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/api/stats/public');
        setStats(res.data);
      } catch (e) {
        // Fallback default
      }
    };
    fetchStats();
  }, []);

  const tools = [
    {
      title: 'Document Analyzer',
      desc: 'Deep multi-page text extraction and hierarchical summarization for PDF, DOCX, and TXT files.',
      icon: <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      iconBg: 'bg-blue-50 border-blue-200/80 dark:bg-blue-500/15 dark:border-blue-500/25',
      link: '/document-analyzer',
      tag: 'Hierarchical AI',
    },
    {
      title: 'YouTube Summarizer',
      desc: 'Automatic closed-caption extraction and time-coded key takeaways for long lectures and podcasts.',
      icon: <Youtube className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
      iconBg: 'bg-rose-50 border-rose-200/80 dark:bg-rose-500/15 dark:border-rose-500/25',
      link: '/youtube-summarizer',
      tag: 'Timestamped',
    },
    {
      title: 'PDF Interactive Q&A',
      desc: 'Fact-checked document retrieval chat powered by BM25 search. Strict page citations with zero hallucination.',
      icon: <MessageSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      iconBg: 'bg-emerald-50 border-emerald-200/80 dark:bg-emerald-500/15 dark:border-emerald-500/25',
      link: '/pdf-qa',
      tag: 'Page-Cited',
    },
    {
      title: 'Resume & Job Matcher',
      desc: 'Deterministic ATS scoring with four-pillar diagnostics and role-matching alignment.',
      icon: <FileCheck2 className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      iconBg: 'bg-amber-50 border-amber-200/80 dark:bg-amber-500/15 dark:border-amber-500/25',
      link: '/resume-analyzer',
      tag: 'Deterministic',
    },
    {
      title: 'URL Content Analyzer',
      desc: 'SSRF-protected web scraper with smart boilerplate removal and synthesized executive briefs.',
      icon: <Globe className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
      iconBg: 'bg-cyan-50 border-cyan-200/80 dark:bg-cyan-500/15 dark:border-cyan-500/25',
      link: '/url-analyzer',
      tag: 'SSRF-Safe',
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col bg-background">
      <ParticleBackground />
      <Navbar />

      <main className="relative z-10 flex-grow">
        {/* HERO SECTION */}
        <section className="pt-16 sm:pt-24 pb-16 px-4 text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/90 text-indigo-700 dark:bg-indigo-500/10 dark:border-indigo-500/30 dark:text-indigo-300 text-xs font-semibold mb-8 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>SmartLens AI Platform • Production Edition</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight leading-[1.12] text-slate-900 dark:text-white mb-6">
            Multi-Source Content Analysis,{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 dark:from-indigo-400 dark:via-violet-300 dark:to-cyan-400 bg-clip-text text-transparent">
              Powered by Precision AI
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Instantly synthesize documents, YouTube lectures, live websites, and resumes.
            Real metrics, verifiable page citations, and zero simulated responses.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/register"
              className="btn-primary w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base group"
            >
              <span>Start Free Analysis</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/login"
              className="btn-secondary w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base"
            >
              Sign In to Account
            </Link>
          </div>

          {/* REAL STATS COUNTER BAR */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-w-3xl mx-auto mt-14 p-3 rounded-2xl glass-panel">
            <div className="p-4 text-center">
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display">
                {stats.total_analyses}
              </p>
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
                Processed Items
              </p>
            </div>
            <div className="p-4 text-center border-l border-slate-200 dark:border-slate-800">
              <p className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 font-display">
                {stats.total_users}
              </p>
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
                Active Users
              </p>
            </div>
            <div className="p-4 text-center border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 col-span-2 md:col-span-1">
              <p className="text-2xl sm:text-3xl font-extrabold text-cyan-600 dark:text-cyan-400 font-display">
                5 Tools
              </p>
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
                Unified Workspace
              </p>
            </div>
          </div>
        </section>

        {/* 5 TOOL CARDS GRID */}
        <section className="py-16 px-4 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
              Five Specialized Analysis Engines
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-xl mx-auto">
              Engineered with genuine data scrapers, real text extraction, and strict guardrails.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, idx) => (
              <Link
                key={idx}
                to={tool.link}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${tool.iconBg}`}>
                      {tool.icon}
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700">
                      {tool.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>Open Tool</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-16 px-4 max-w-5xl mx-auto border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
              Transparent, Verifiable Processing
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              No canned answers. No hardcoded statistics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-panel p-6 rounded-2xl text-center">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-200/80 text-indigo-600 dark:bg-indigo-500/15 dark:border-indigo-500/25 dark:text-indigo-400 font-bold mx-auto flex items-center justify-center mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2 font-display">
                Real Input Extraction
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Raw byte parsing of PDF/DOCX, YouTube API caption streaming, and live SSRF-checked web fetching.
              </p>
            </div>
            <div className="glass-panel p-6 rounded-2xl text-center">
              <div className="w-11 h-11 rounded-xl bg-violet-50 border border-violet-200/80 text-violet-600 dark:bg-violet-500/15 dark:border-violet-500/25 dark:text-violet-400 font-bold mx-auto flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2 font-display">
                Deterministic Scoring & BM25
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Zero temperature resume scoring ensures repeatable ATS results; vector BM25 cites genuine page numbers.
              </p>
            </div>
            <div className="glass-panel p-6 rounded-2xl text-center">
              <div className="w-11 h-11 rounded-xl bg-cyan-50 border border-cyan-200/80 text-cyan-600 dark:bg-cyan-500/15 dark:border-cyan-500/25 dark:text-cyan-400 font-bold mx-auto flex items-center justify-center mb-4">
                <Lock className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2 font-display">
                Ephemeral Privacy
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Uploaded files are discarded from memory immediately upon completion. Only your personal history is preserved.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 bg-white/80 dark:bg-slate-900/80 border-t border-slate-200/90 dark:border-slate-800/90 py-6 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
        <p>© 2026 SmartLens AI Platform. All analytical models labelled with standard safety notices.</p>
      </footer>
    </div>
  );
};
