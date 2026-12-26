import React, { useEffect, useState } from 'react';
import { AppShell } from '../../components/layout/AppShell';
import { PageHeader } from '../../components/layout/PageHeader';
import { GlassCard } from '../../components/ui/GlassCard';
import { Alert } from '../../components/ui/Alert';
import { LoadingState } from '../../components/ui/LoadingState';
import api from '../../services/api';
import { Shield, Users, Activity, Sliders } from 'lucide-react';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [statsRes, settingsRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/settings'),
      ]);
      setStats(statsRes.data);
      setSettings(settingsRes.data);
    } catch (err) {
      setError('Failed to load administrator data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleToggleTool = async (toolKey, currentVal) => {
    const updatedTools = { ...settings.tools_enabled, [toolKey]: !currentVal };
    try {
      await api.patch('/admin/settings', { tools_enabled: updatedTools });
      setSettings((prev) => ({ ...prev, tools_enabled: updatedTools }));
    } catch (err) {
      alert('Failed to update tool state.');
    }
  };

  return (
    <AppShell>
      <PageHeader
        icon={<Shield className="w-5 h-5" />}
        tone="violet"
        title="System Administrator Portal"
        description="Live monitoring, platform usage metrics, user management, and engine controls."
      />

      {error && <Alert variant="error" className="mb-6">{error}</Alert>}

      {loading ? (
        <GlassCard>
          <LoadingState label="Loading administration metrics..." rows={4} />
        </GlassCard>
      ) : stats ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <GlassCard padding="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted font-semibold uppercase tracking-wider">Registered Users</p>
                <Users className="w-4 h-4 text-accent" />
              </div>
              <p className="text-3xl font-extrabold text-ink mt-2 font-display tabular-nums">
                {stats.total_users}
              </p>
              <p className="text-xs text-accent mt-1 font-semibold">
                {stats.active_users} active accounts
              </p>
            </GlassCard>

            <GlassCard padding="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted font-semibold uppercase tracking-wider">Total AI Runs</p>
                <Activity className="w-4 h-4 text-accent" />
              </div>
              <p className="text-3xl font-extrabold text-ink mt-2 font-display tabular-nums">
                {stats.total_analyses}
              </p>
              <p className="text-xs text-muted mt-1">Measured across all 5 engines</p>
            </GlassCard>

            <GlassCard padding="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted font-semibold uppercase tracking-wider">Daily User Quota</p>
                <Sliders className="w-4 h-4 text-accent" />
              </div>
              <p className="text-3xl font-extrabold text-accent mt-2 font-display tabular-nums">
                {settings?.daily_ai_request_limit || 50}
              </p>
              <p className="text-xs text-muted mt-1">Configurable via System Settings</p>
            </GlassCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassCard variant="elevated" className="flex flex-col justify-between">
              <h2 className="text-sm font-bold text-ink mb-4 font-display">
                Processed Tasks by Tool Engine
              </h2>
              <div className="space-y-4">
                {Object.entries(stats.analyses_by_tool || {}).map(([tool, count]) => {
                  const maxVal = Math.max(...Object.values(stats.analyses_by_tool), 1);
                  const pct = Math.round((count / maxVal) * 100);
                  return (
                    <div key={tool} className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="capitalize font-semibold text-ink">
                          {tool.replace('_', ' ')}
                        </span>
                        <span className="font-mono text-muted tabular-nums">{count} runs</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-paper border border-line overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>

            <GlassCard variant="elevated">
              <h2 className="text-sm font-bold text-ink mb-1.5 font-display">
                Tool Availability Controls
              </h2>
              <p className="text-xs text-muted mb-4">
                Disabling a tool renders it locked or inaccessible for standard users (FR-02-005).
              </p>
              <div className="divide-y divide-line">
                {settings?.tools_enabled &&
                  Object.entries(settings.tools_enabled).map(([toolKey, isEnabled]) => (
                    <div key={toolKey} className="py-3 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold capitalize text-ink">
                        {toolKey.replace('_', ' ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleToggleTool(toolKey, isEnabled)}
                        className={`px-3.5 py-1 rounded-full text-[11px] font-semibold transition-all border ${
                          isEnabled
                            ? 'bg-accent text-on-accent border-accent'
                            : 'bg-paper text-muted border-line'
                        }`}
                      >
                        {isEnabled ? 'Enabled' : 'Disabled'}
                      </button>
                    </div>
                  ))}
              </div>
            </GlassCard>
          </div>
        </div>
      ) : null}
    </AppShell>
  );
};
