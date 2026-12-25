import React, { useEffect, useState } from 'react';
import { AppShell } from '../../components/layout/AppShell';
import { PageHeader } from '../../components/layout/PageHeader';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';
import { Alert } from '../../components/ui/Alert';
import { EmptyState } from '../../components/ui/EmptyState';
import api from '../../services/api';
import { Bell, Send, Trash2 } from 'lucide-react';

export const AdminAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');

  const fetchAnnouncements = async () => {
    try {
      const res = await api.get('/admin/announcements');
      setAnnouncements(res.data);
    } catch (e) {
      // Handled silently
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handlePost = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setError('');
    setFeedback('');
    setLoading(true);

    try {
      await api.post('/admin/announcements', { message: message.trim() });
      setMessage('');
      setFeedback('System-wide banner notification published.');
      fetchAnnouncements();
    } catch (err) {
      setError('Failed to broadcast announcement.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/announcements/${id}`);
      fetchAnnouncements();
    } catch (e) {
      alert('Failed to delete announcement.');
    }
  };

  return (
    <AppShell maxWidth="max-w-4xl">
      <PageHeader
        icon={<Bell className="w-5 h-5" />}
        tone="violet"
        title="System Announcements"
        description="Broadcast system-wide notices, maintenance alerts, and policy changes to all active users."
      />

      <div className="space-y-6">
        <GlassCard variant="elevated" className="rounded-3xl">
          <h2 className="text-sm font-bold text-ink mb-1 font-display">
            Publish New Announcement
          </h2>
          <p className="text-xs text-ink-muted mb-4">
            This notice displays across the header banner for all logged-in members.
          </p>

          {error && <Alert variant="error" className="mb-4">{error}</Alert>}
          {feedback && <Alert variant="success" className="mb-4">{feedback}</Alert>}

          <form onSubmit={handlePost} className="space-y-4">
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. Scheduled platform maintenance tonight at 02:00 UTC. PDF uploads may experience brief pauses."
              required
              className="w-full glass-input rounded-xl p-3.5 text-xs sm:text-sm leading-relaxed resize-none"
            />
            <div className="flex justify-end">
              <Button type="submit" loading={loading} disabled={!message.trim()}>
                {!loading && <Send className="w-3.5 h-3.5" />}
                <span>{loading ? 'Publishing...' : 'Broadcast Announcement'}</span>
              </Button>
            </div>
          </form>
        </GlassCard>

        <GlassCard padding="p-0" className="overflow-hidden">
          <div className="px-6 py-4 border-b border-line">
            <h2 className="text-sm font-bold text-ink font-display">Active System Notices</h2>
          </div>
          {announcements.length === 0 ? (
            <EmptyState
              icon={<Bell className="w-5 h-5" />}
              title="No active announcements"
              description="Published banners will appear here and can be removed at any time."
            />
          ) : (
            <div className="divide-y divide-line">
              {announcements.map((item) => (
                <div key={item.id} className="px-6 py-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-ink">{item.message}</p>
                    <p className="text-[11px] text-ink-muted mt-1">
                      Posted on {new Date(item.created_at).toLocaleString()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-xl hover:bg-rose-50 text-ink-muted hover:text-rose-600 dark:hover:bg-rose-500/20 dark:hover:text-rose-400 transition-colors flex-shrink-0"
                    title="Remove Notice"
                    aria-label="Remove Notice"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>
    </AppShell>
  );
};
