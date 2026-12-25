import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { PageHeader } from '../components/layout/PageHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';
import { Badge } from '../components/ui/Badge';
import { LoadingState } from '../components/ui/LoadingState';
import { EmptyState } from '../components/ui/EmptyState';
import { Modal } from '../components/ui/Modal';
import api from '../services/api';
import {
  History as HistoryIcon,
  Trash2,
  FileText,
  Youtube,
  MessageSquare,
  FileCheck2,
  Globe,
  Filter,
  Copy,
  Check,
  Download
} from 'lucide-react';

export const History = () => {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [toolFilter, setToolFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeItem, setActiveItem] = useState(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const fetchHistory = async () => {
    setLoading(true);
    setError('');
    try {
      const url = `/api/history?page=${page}&limit=15${toolFilter ? `&tool=${toolFilter}` : ''}`;
      const res = await api.get(url);
      setItems(res.data.items || []);
      setTotal(res.data.total || 0);
    } catch (err) {
      setError('Failed to load history.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [page, toolFilter]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this analysis record?')) return;
    try {
      await api.delete(`/api/history/${id}`);
      fetchHistory();
      if (activeItem?.id === id) setActiveItem(null);
    } catch (e) {
      alert('Failed to delete item.');
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm('Are you sure you want to clear your entire analysis history? This action cannot be undone.')) return;
    try {
      await api.delete('/api/history');
      fetchHistory();
      setActiveItem(null);
    } catch (e) {
      alert('Failed to clear history.');
    }
  };

  const getToolMeta = (tool) => {
    switch (tool) {
      case 'document':
        return { icon: <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />, label: 'Document', tone: 'blue' };
      case 'youtube':
        return { icon: <Youtube className="w-4 h-4 text-rose-600 dark:text-rose-400" />, label: 'YouTube', tone: 'rose' };
      case 'pdf_qa':
        return { icon: <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />, label: 'PDF Q&A', tone: 'emerald' };
      case 'resume':
        return { icon: <FileCheck2 className="w-4 h-4 text-amber-600 dark:text-amber-400" />, label: 'Resume', tone: 'amber' };
      case 'url':
        return { icon: <Globe className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />, label: 'URL', tone: 'cyan' };
      default:
        return { icon: <HistoryIcon className="w-4 h-4 text-ink-muted" />, label: tool, tone: 'neutral' };
    }
  };

  const getActiveText = (item) =>
    item?.result?.summary ||
    item?.result?.answer ||
    JSON.stringify(item?.result, null, 2);

  const handleCopyActive = () => {
    if (!activeItem) return;
    navigator.clipboard.writeText(getActiveText(activeItem));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadActive = () => {
    if (!activeItem) return;
    const blob = new Blob([getActiveText(activeItem)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(activeItem.input_name || 'analysis').toLowerCase().replace(/[^a-z0-9]/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppShell>
      <PageHeader
        icon={<HistoryIcon className="w-5 h-5" />}
        tone="blue"
        title="Analysis History"
        description={`Review, inspect, and export your past analyses${total ? ` (${total} total)` : ''}.`}
        right={
          items.length > 0 && (
            <Button variant="danger" size="sm" onClick={handleClearAll}>
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </Button>
          )
        }
      />

      {/* FILTER BAR */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <Filter className="w-4 h-4 text-ink-muted flex-shrink-0" />
        {[
          { key: '', label: 'All Tools' },
          { key: 'document', label: 'Document' },
          { key: 'youtube', label: 'YouTube' },
          { key: 'pdf_qa', label: 'PDF Q&A' },
          { key: 'resume', label: 'Resume' },
          { key: 'url', label: 'URL' },
        ].map(({ key, label }) => (
          <button
            type="button"
            key={key}
            onClick={() => {
              setToolFilter(key);
              setPage(1);
            }}
            className={`text-xs px-3.5 py-2 rounded-xl font-semibold transition-all border ${
              toolFilter === key
                ? 'bg-gradient-to-r from-[#4F8CFF] to-[#6D6BFF] text-white border-transparent shadow-brand'
                : 'glass-panel text-ink-secondary hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {error && <Alert variant="error" className="mb-5">{error}</Alert>}

      <GlassCard padding="p-0" className="overflow-hidden">
        {loading ? (
          <LoadingState label="Loading analysis archive..." rows={5} />
        ) : items.length === 0 ? (
          <EmptyState
            icon={<HistoryIcon className="w-5 h-5" />}
            title="No records found"
            description={
              toolFilter
                ? `No saved analyses found for ${toolFilter.replace('_', ' ')}.`
                : 'Your analysis archive is empty. Run any tool to start building your history.'
            }
            action={
              <Link to="/dashboard" className="btn-primary text-xs px-4 py-2">
                Open Workspace
              </Link>
            }
          />
        ) : (
          <>
            {/* DESKTOP TABLE */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-secondary/75 dark:bg-[#0B1020]/55 border-b border-line text-ink-muted uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="px-5 py-3.5 font-bold">Engine</th>
                    <th className="px-5 py-3.5 font-bold">Input Target</th>
                    <th className="px-5 py-3.5 font-bold">Date</th>
                    <th className="px-5 py-3.5 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {items.map((r) => {
                    const meta = getToolMeta(r.tool);
                    return (
                      <tr
                        key={r.id}
                        className="hover:bg-surface-secondary/50 dark:hover:bg-white/[0.03] transition-colors"
                      >
                        <td className="px-5 py-3.5">
                          <Badge tone={meta.tone}>
                            {meta.icon}
                            <span>{meta.label}</span>
                          </Badge>
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-ink max-w-xs truncate">
                          {r.input_name}
                        </td>
                        <td className="px-5 py-3.5 text-ink-muted whitespace-nowrap">
                          {new Date(r.created_at).toLocaleDateString()} at{' '}
                          {new Date(r.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>
                        <td className="px-5 py-3.5 text-right whitespace-nowrap space-x-2">
                          <Button variant="secondary" size="sm" onClick={() => setActiveItem(r)}>
                            View
                          </Button>
                          <button
                            type="button"
                            onClick={() => handleDelete(r.id)}
                            className="p-2 rounded-xl hover:bg-rose-50 text-ink-muted hover:text-rose-600 dark:hover:bg-rose-500/20 dark:hover:text-rose-400 transition-colors align-middle"
                            title="Delete Record"
                            aria-label="Delete Record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* MOBILE / TABLET CARD LIST */}
            <div className="md:hidden divide-y divide-line">
              {items.map((r) => {
                const meta = getToolMeta(r.tool);
                return (
                  <div key={r.id} className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <Badge tone={meta.tone}>
                        {meta.icon}
                        <span>{meta.label}</span>
                      </Badge>
                      <span className="text-[11px] text-ink-muted">
                        {new Date(r.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-ink break-words">{r.input_name}</p>
                    <div className="flex items-center gap-2 pt-1">
                      <Button variant="secondary" size="sm" onClick={() => setActiveItem(r)} className="flex-1">
                        Inspect Output
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleDelete(r.id)} aria-label="Delete">
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </GlassCard>

      {/* ACCESSIBLE INSPECTION MODAL */}
      <Modal
        open={Boolean(activeItem)}
        onClose={() => {
          setActiveItem(null);
          setCopied(false);
        }}
        title={activeItem?.input_name || 'Analysis Details'}
        icon={activeItem ? getToolMeta(activeItem.tool).icon : null}
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={handleCopyActive}>
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
            </Button>
            <Button variant="secondary" size="sm" onClick={handleDownloadActive}>
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export</span>
            </Button>
          </>
        }
      >
        {activeItem && (
          <div className="glass-subtle p-4 rounded-2xl font-mono text-xs text-ink-secondary whitespace-pre-wrap leading-relaxed max-h-[60vh] overflow-y-auto">
            {getActiveText(activeItem)}
          </div>
        )}
      </Modal>
    </AppShell>
  );
};
