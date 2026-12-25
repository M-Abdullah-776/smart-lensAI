import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { PageHeader } from '../components/layout/PageHeader';
import { DailyLimitBadge } from '../components/DailyLimitBadge';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';
import { LoadingState } from '../components/ui/LoadingState';
import { EmptyState } from '../components/ui/EmptyState';
import { Alert } from '../components/ui/Alert';
import { useAuthStore } from '../stores/authStore';
import { useSettingsStore } from '../stores/settingsStore';
import api from '../services/api';
import {
  FileText,
  Youtube,
  MessageSquare,
  FileCheck2,
  Globe,
  ArrowRight,
  Clock,
  Sparkles,
  ChevronRight,
  Zap,
  Layers,
  History as HistoryIcon,
  ShieldCheck,
  LayoutDashboard
} from 'lucide-react';

export const Dashboard = () => {
  const { user, fetchProfile } = useAuthStore();
  const { fetchAnnouncements } = useSettingsStore();
  const [recentHistory, setRecentHistory] = useState([]);
  const [totalHistory, setTotalHistory] = useState(0);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [historyError, setHistoryError] = useState('');

  useEffect(() => {
    fetchProfile();
    fetchAnnouncements();

    const loadHistory = async () => {
      try {
        const res = await api.get('/api/history?limit=5');
        setRecentHistory(res.data.items || []);
        setTotalHistory(res.data.total ?? (res.data.items?.length || 0));
      } catch (err) {
        setHistoryError('Could not load recent activity right now.');
      } finally {
        setLoadingHistory(false);
      }
    };
    loadHistory();
  }, []);

  const usedToday = user?.daily_requests_used ?? 0;
  const dailyCap = 50;
  const remainingToday = Math.max(0, dailyCap - usedToday);

  const toolCards = [
    {
      title: 'Document Analyzer',
      desc: 'Summarize contracts, research papers, and reports in PDF, DOCX, or TXT.',
      icon: <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      iconBg: 'bg-blue-50 border-blue-200/90 dark:bg-[#4F8CFF]/15 dark:border-[#4F8CFF]/30',
      link: '/document-analyzer',
      tag: 'PDF • DOCX • TXT',
      tone: 'blue',
    },
    {
      title: 'YouTube Summarizer',
      desc: 'Extract video transcripts for structured summaries and timestamped highlights.',
      icon: <Youtube className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
      iconBg: 'bg-rose-50 border-rose-200/90 dark:bg-rose-500/15 dark:border-rose-500/30',
      link: '/youtube-summarizer',
      tag: 'Timestamped',
      tone: 'rose',
    },
    {
      title: 'PDF Question & Answer',
      desc: 'Ask multi-turn questions over any uploaded PDF with verifiable page citations.',
      icon: <MessageSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      iconBg: 'bg-emerald-50 border-emerald-200/90 dark:bg-emerald-500/15 dark:border-emerald-500/30',
      link: '/pdf-qa',
      tag: 'BM25 Grounded',
      tone: 'emerald',
    },
    {
      title: 'Resume Analyzer',
      desc: 'Deterministic four-pillar ATS scoring and optional job-description alignment.',
      icon: <FileCheck2 className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      iconBg: 'bg-amber-50 border-amber-200/90 dark:bg-amber-500/15 dark:border-amber-500/30',
      link: '/resume-analyzer',
      tag: 'Temp-0 ATS',
      tone: 'amber',
    },
    {
      title: 'URL Content Analyzer',
      desc: 'SSRF-protected web scraping that removes clutter to produce executive briefs.',
      icon: <Globe className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
      iconBg: 'bg-cyan-50 border-cyan-200/90 dark:bg-cyan-500/15 dark:border-cyan-500/30',
      link: '/url-analyzer',
      tag: 'SSRF-Safe',
      tone: 'cyan',
    },
  ];

  const getToolMeta = (tool) => {
    switch (tool) {
      case 'document':
        return { label: 'Document', tone: 'blue' };
      case 'youtube':
        return { label: 'YouTube', tone: 'rose' };
      case 'pdf_qa':
        return { label: 'PDF Q&A', tone: 'emerald' };
      case 'resume':
        return { label: 'Resume', tone: 'amber' };
      case 'url':
        return { label: 'URL', tone: 'cyan' };
      default:
        return { label: tool, tone: 'neutral' };
    }
  };

  return (
    <AppShell showAnnouncement>
      <PageHeader
        icon={<LayoutDashboard className="w-5 h-5" />}
        tone="blue"
        title={`Welcome back, ${user?.full_name?.split(' ')[0] || 'User'}`}
        description="Launch any analysis engine or review your recent workspace activity."
        right={<DailyLimitBadge />}
      />

      {/* REAL WORKSPACE METRICS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <GlassCard padding="p-4 sm:p-5">
          <div className="flex items-center justify-between text-ink-muted mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Saved Analyses</span>
            <HistoryIcon className="w-4 h-4 text-[#4F8CFF]" />
          </div>
          <p className="text-2xl font-extrabold font-display text-ink tabular-nums">
            {loadingHistory ? '—' : totalHistory}
          </p>
          <p className="text-[11px] text-ink-muted mt-0.5">In personal archive</p>
        </GlassCard>

        <GlassCard padding="p-4 sm:p-5">
          <div className="flex items-center justify-between text-ink-muted mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Quota Remaining</span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold font-display text-ink tabular-nums">
            {remainingToday}
          </p>
          <p className="text-[11px] text-ink-muted mt-0.5">{usedToday} of {dailyCap} used today</p>
        </GlassCard>

        <GlassCard padding="p-4 sm:p-5">
          <div className="flex items-center justify-between text-ink-muted mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Active Engines</span>
            <Layers className="w-4 h-4 text-[#8B7CFF]" />
          </div>
          <p className="text-2xl font-extrabold font-display text-ink">5</p>
          <p className="text-[11px] text-ink-muted mt-0.5">Docs, Video, Q&amp;A, ATS, URL</p>
        </GlassCard>

        <GlassCard padding="p-4 sm:p-5">
          <div className="flex items-center justify-between text-ink-muted mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Account Role</span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold font-display text-ink capitalize">
            {user?.role || 'Member'}
          </p>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
            {user?.is_verified === false ? 'Verification pending' : 'Active session'}
          </p>
        </GlassCard>
      </div>

      {/* 5 TOOL CARDS */}
      <section className="mb-9">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-ink-muted flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#4F8CFF]" />
            <span>Analysis Workspace</span>
          </h2>
          <Link
            to="/history"
            className="text-xs font-semibold text-[#3B7BF6] hover:text-[#2B66D9] dark:text-[#4F8CFF] dark:hover:text-[#8BB4FF] inline-flex items-center gap-1"
          >
            <span>Browse Archive</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {toolCards.map((tool) => (
            <Link
              key={tool.link}
              to={tool.link}
              className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${tool.iconBg}`}>
                    {tool.icon}
                  </div>
                  <Badge tone={tool.tone}>{tool.tag}</Badge>
                </div>
                <h3 className="text-base font-bold text-ink mb-1.5 font-display">{tool.title}</h3>
                <p className="text-xs text-ink-secondary leading-relaxed">{tool.desc}</p>
              </div>
              <div className="mt-5 pt-3.5 border-t border-line flex items-center justify-between text-xs font-semibold text-[#3B7BF6] dark:text-[#4F8CFF]">
                <span>Open Tool</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* RECENT ACTIVITY */}
      <GlassCard padding="p-0" className="overflow-hidden">
        <div className="px-6 py-4 border-b border-line flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#4F8CFF]" />
            <h2 className="text-base font-bold text-ink font-display">Recent Activity</h2>
          </div>
          <Link
            to="/history"
            className="text-xs font-semibold text-[#3B7BF6] hover:text-[#2B66D9] dark:text-[#4F8CFF] dark:hover:text-[#8BB4FF] inline-flex items-center gap-1"
          >
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {historyError && (
          <div className="p-4">
            <Alert variant="warning">{historyError}</Alert>
          </div>
        )}

        {loadingHistory ? (
          <LoadingState label="Loading recent analyses..." rows={3} />
        ) : recentHistory.length === 0 ? (
          <EmptyState
            icon={<Sparkles className="w-5 h-5" />}
            title="No analyses performed yet"
            description="Upload a document, summarize a YouTube lecture, or inspect a live webpage to see your results here."
            action={
              <Link to="/document-analyzer" className="btn-primary text-xs px-4 py-2">
                <span>Run Your First Analysis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            }
          />
        ) : (
          <div className="divide-y divide-line">
            {recentHistory.map((item) => {
              const meta = getToolMeta(item.tool);
              return (
                <div
                  key={item.id}
                  className="px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-secondary/50 dark:hover:bg-white/[0.03] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Badge tone={meta.tone} className="flex-shrink-0">{meta.label}</Badge>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink truncate">{item.input_name}</p>
                      <p className="text-[11px] text-ink-muted">
                        {new Date(item.created_at).toLocaleDateString()} at{' '}
                        {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/history"
                    className="btn-secondary text-xs px-3 py-1.5 self-start sm:self-auto flex-shrink-0"
                  >
                    Inspect
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </GlassCard>
    </AppShell>
  );
};
