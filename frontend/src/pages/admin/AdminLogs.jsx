import React, { useEffect, useState } from 'react';
import { AppShell } from '../../components/layout/AppShell';
import { PageHeader } from '../../components/layout/PageHeader';
import { GlassCard } from '../../components/ui/GlassCard';
import { Badge } from '../../components/ui/Badge';
import { LoadingState } from '../../components/ui/LoadingState';
import { EmptyState } from '../../components/ui/EmptyState';
import api from '../../services/api';
import { ScrollText, AlertTriangle, ShieldCheck } from 'lucide-react';

export const AdminLogs = () => {
  const [tab, setTab] = useState('audit');
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const endpoint = tab === 'audit' ? '/admin/logs/audit' : '/admin/logs/errors';
      const res = await api.get(endpoint);
      setLogs(res.data);
    } catch (e) {
      alert('Failed to retrieve system logs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [tab]);

  return (
    <AppShell>
      <PageHeader
        icon={<ScrollText className="w-5 h-5" />}
        tone="violet"
        title="System Security & Audit Logs"
        description="Traceable administrative audit records and system error diagnostics."
      />

      {/* TABS */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <button
          type="button"
          onClick={() => setTab('audit')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all border ${
            tab === 'audit'
              ? 'bg-gradient-to-r from-[#4F8CFF] to-[#8B7CFF] text-white border-transparent shadow-brand'
              : 'glass-panel text-ink-secondary hover:text-ink'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Audit Log Trail</span>
        </button>

        <button
          type="button"
          onClick={() => setTab('errors')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all border ${
            tab === 'errors'
              ? 'bg-rose-600 text-white border-transparent shadow-sm'
              : 'glass-panel text-ink-secondary hover:text-ink'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>Failed Operations &amp; Errors</span>
        </button>
      </div>

      <GlassCard padding="p-0" className="overflow-hidden">
        {loading ? (
          <LoadingState label="Loading log records..." rows={5} />
        ) : logs.length === 0 ? (
          <EmptyState
            icon={<ScrollText className="w-5 h-5" />}
            title="No log entries found"
            description="System activity for this log channel will appear here automatically."
          />
        ) : (
          <div className="divide-y divide-line text-xs">
            {logs.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:px-6 hover:bg-surface-secondary/50 dark:hover:bg-white/[0.03] flex flex-col sm:flex-row sm:items-start justify-between gap-3 transition-colors"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge tone={tab === 'errors' ? 'rose' : 'violet'} className="font-mono">
                      {item.action || item.tool || 'SYSTEM'}
                    </Badge>
                    <span className="text-ink-muted font-mono text-[11px]">
                      User #{item.user_id || 'Anon'}
                    </span>
                  </div>
                  <p className="text-ink-secondary text-xs sm:text-sm leading-relaxed break-words">
                    {item.detail || item.error_message}
                  </p>
                </div>
                <span className="text-[11px] font-mono text-ink-muted whitespace-nowrap flex-shrink-0">
                  {new Date(item.created_at).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </AppShell>
  );
};
