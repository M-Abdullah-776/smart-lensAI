import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { AnnouncementBanner } from '../components/AnnouncementBanner';
import { DailyLimitBadge } from '../components/DailyLimitBadge';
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
  ChevronRight
} from 'lucide-react';

export const Dashboard = () => {
  const { user, fetchProfile } = useAuthStore();
  const { fetchAnnouncements } = useSettingsStore();
  const [recentHistory, setRecentHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);

  useEffect(() => {
    fetchProfile();
    fetchAnnouncements();

    const loadHistory = async () => {
      try {
        const res = await api.get('/api/history?limit=5');
        setRecentHistory(res.data.items || []);
      } catch (err) {
        // Handled silently
      } finally {
        setLoadingHistory(false);
      }
    };
    loadHistory();
  }, []);

  const toolCards = [
    {
      title: 'Document Analyzer',
      desc: 'Summarize contracts, research papers, reports in PDF, DOCX, TXT.',
      icon: <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      iconBg: 'bg-blue-50 border-blue-200/80 dark:bg-blue-500/15 dark:border-blue-500/25',
      link: '/document-analyzer',
      accent: 'hover:border-blue-400/70 dark:hover:border-blue-400/50',
    },
    {
      title: 'YouTube Summarizer',
      desc: 'Instant time-coded key insights & takeaways from video captions.',
      icon: <Youtube className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
      iconBg: 'bg-rose-50 border-rose-200/80 dark:bg-rose-500/15 dark:border-rose-500/25',
      link: '/youtube-summarizer',
      accent: 'hover:border-rose-400/70 dark:hover:border-rose-400/50',
    },
    {
      title: 'PDF Question Answering',
      desc: 'Chat directly with your uploaded PDF. Verifiable page citations.',
      icon: <MessageSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      iconBg: 'bg-emerald-50 border-emerald-200/80 dark:bg-emerald-500/15 dark:border-emerald-500/25',
      link: '/pdf-qa',
      accent: 'hover:border-emerald-400/70 dark:hover:border-emerald-400/50',
    },
    {
      title: 'Resume Analyzer',
      desc: 'Deterministic ATS score breakdown & job description matching.',
      icon: <FileCheck2 className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      iconBg: 'bg-amber-50 border-amber-200/80 dark:bg-amber-500/15 dark:border-amber-500/25',
      link: '/resume-analyzer',
      accent: 'hover:border-amber-400/70 dark:hover:border-amber-400/50',
    },
    {
      title: 'URL Content Analyzer',
      desc: 'SSRF-protected web scraper with synthesized executive summaries.',
      icon: <Globe className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
      iconBg: 'bg-cyan-50 border-cyan-200/80 dark:bg-cyan-500/15 dark:border-cyan-500/25',
      link: '/url-analyzer',
      accent: 'hover:border-cyan-400/70 dark:hover:border-cyan-400/50',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AnnouncementBanner />
      <Navbar />

      <div className="flex-grow flex">
        <Sidebar />

        <main className="flex-1 p-6 lg:p-8 max-w-6xl mx-auto w-full">
          {/* TOP WELCOME & METRICS */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl lg:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
                Welcome back, {user?.full_name?.split(' ')[0] || 'User'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Select an analytical tool to begin processing or review past results below.
              </p>
            </div>
            <DailyLimitBadge />
          </div>

          {/* 5 TOOL TILES */}
          <div className="mb-10">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              Available Tools
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {toolCards.map((tool, idx) => (
                <Link
                  key={idx}
                  to={tool.link}
                  className={`glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between group ${tool.accent}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${tool.iconBg}`}>
                        {tool.icon}
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5 font-display">
                      {tool.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{tool.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    Launch Analysis →
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* RECENT ACTIVITY TABLE */}
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white font-display">
                  Recent Activity
                </h2>
              </div>
              <Link
                to="/history"
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 flex items-center gap-1"
              >
                <span>View Full History</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {loadingHistory ? (
              <div className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
                Loading activity...
              </div>
            ) : recentHistory.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">No analyses performed yet.</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  Upload a document or analyze a URL above to get started.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
                {recentHistory.map((item) => (
                  <div key={item.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-200/70 text-indigo-600 dark:bg-indigo-500/15 dark:border-indigo-500/25 dark:text-indigo-300 flex items-center justify-center text-[11px] flex-shrink-0 font-bold uppercase">
                        {item.tool.slice(0, 3)}
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                          {item.input_name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {new Date(item.created_at).toLocaleDateString()} at{' '}
                          {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    <Link
                      to="/history"
                      className="btn-secondary px-3 py-1.5 text-xs flex-shrink-0"
                    >
                      Inspect
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
