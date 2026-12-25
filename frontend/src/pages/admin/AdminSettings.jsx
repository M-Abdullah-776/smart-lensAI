import React, { useEffect, useState } from 'react';
import { AppShell } from '../../components/layout/AppShell';
import { PageHeader } from '../../components/layout/PageHeader';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';
import { Alert } from '../../components/ui/Alert';
import { LoadingState } from '../../components/ui/LoadingState';
import api from '../../services/api';
import { Sliders, Save } from 'lucide-react';

export const AdminSettings = () => {
  const [maxUploadSize, setMaxUploadSize] = useState(10);
  const [dailyLimit, setDailyLimit] = useState(50);
  const [toolsEnabled, setToolsEnabled] = useState({
    document: true,
    youtube: true,
    pdf_qa: true,
    resume: true,
    url: true,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get('/admin/settings');
        setMaxUploadSize(res.data.max_upload_size_mb || 10);
        setDailyLimit(res.data.daily_ai_request_limit || 50);
        if (res.data.tools_enabled) {
          setToolsEnabled(res.data.tools_enabled);
        }
      } catch (e) {
        setError('Failed to fetch settings.');
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setSaving(true);

    try {
      await api.patch('/admin/settings', {
        max_upload_size_mb: Number(maxUploadSize),
        daily_ai_request_limit: Number(dailyLimit),
        tools_enabled: toolsEnabled,
      });
      setMessage('System configuration saved successfully.');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = (toolKey) => {
    setToolsEnabled((prev) => ({
      ...prev,
      [toolKey]: !prev[toolKey],
    }));
  };

  return (
    <AppShell maxWidth="max-w-4xl">
      <PageHeader
        icon={<Sliders className="w-5 h-5" />}
        tone="violet"
        title="System Global Settings"
        description="Configure global upload boundaries, user consumption limits, and service master switches."
      />

      <GlassCard variant="elevated" padding="p-6 sm:p-8" className="rounded-3xl">
        {error && <Alert variant="error" className="mb-6">{error}</Alert>}
        {message && <Alert variant="success" className="mb-6">{message}</Alert>}

        {loading ? (
          <LoadingState label="Loading settings..." rows={4} />
        ) : (
          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-4">
                Resource Constraints
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1.5">
                    Max Upload Size (MB)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={maxUploadSize}
                    onChange={(e) => setMaxUploadSize(e.target.value)}
                    required
                    className="w-full glass-input rounded-xl px-4 py-2.5 text-sm"
                  />
                  <p className="text-[11px] text-ink-muted mt-1.5">Default 10MB (Rule BRL-002)</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1.5">
                    Daily AI Requests Per User
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="500"
                    value={dailyLimit}
                    onChange={(e) => setDailyLimit(e.target.value)}
                    required
                    className="w-full glass-input rounded-xl px-4 py-2.5 text-sm"
                  />
                  <p className="text-[11px] text-ink-muted mt-1.5">Default 50 requests/day (Rule BRL-007)</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-line">
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-4">
                Feature Master Switches
              </h2>
              <div className="space-y-2.5">
                {Object.entries(toolsEnabled).map(([key, val]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-2xl glass-subtle"
                  >
                    <div>
                      <p className="text-xs sm:text-sm font-bold capitalize text-ink">
                        {key.replace('_', ' ')}
                      </p>
                      <p className="text-[11px] text-ink-muted">
                        {val ? 'Active and operational' : 'Inaccessible to general users'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggle(key)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                        val
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30'
                          : 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30'
                      }`}
                    >
                      {val ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <Button type="submit" loading={saving}>
                {!saving && <Save className="w-4 h-4" />}
                <span>{saving ? 'Saving...' : 'Apply System Settings'}</span>
              </Button>
            </div>
          </form>
        )}
      </GlassCard>
    </AppShell>
  );
};
