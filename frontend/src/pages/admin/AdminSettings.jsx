import React, { useEffect, useState } from 'react';
import { Navbar } from '../../components/Navbar';
import { Sidebar } from '../../components/Sidebar';
import api from '../../services/api';
import { Sliders, Save, CheckCircle2, AlertCircle } from 'lucide-react';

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
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <div className="flex-grow flex">
        <Sidebar />

        <main className="flex-1 p-6 lg:p-8 max-w-4xl mx-auto w-full">
          <div className="flex items-center gap-3.5 mb-6">
            <div className="w-11 h-11 rounded-xl bg-violet-50 border border-violet-200/80 text-violet-600 dark:bg-violet-500/15 dark:border-violet-500/25 dark:text-violet-400 flex items-center justify-center">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold font-display text-slate-900 dark:text-white">
                System Global Settings
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Configure global upload boundaries, user consumption limits, and service toggles.
              </p>
            </div>
          </div>

          <div className="glass-panel p-6 sm:p-8 rounded-2xl">
            {error && (
              <div className="mb-6 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 dark:bg-rose-500/10 dark:border-rose-500/25 dark:text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {message && (
              <div className="mb-6 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 dark:bg-emerald-500/10 dark:border-emerald-500/25 dark:text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>{message}</span>
              </div>
            )}

            {loading ? (
              <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                Loading settings...
              </div>
            ) : (
              <form onSubmit={handleSave} className="space-y-6">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                    Resource Constraints
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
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
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        Default 10MB (Rule BRL-002)
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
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
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        Default 50 requests/day (Rule BRL-007)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                    Feature Master Switches
                  </h3>
                  <div className="space-y-3">
                    {Object.entries(toolsEnabled).map(([key, val]) => (
                      <div
                        key={key}
                        className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 dark:bg-slate-800/50 dark:border-slate-700/60"
                      >
                        <div>
                          <p className="text-xs font-semibold capitalize text-slate-800 dark:text-slate-200">
                            {key.replace('_', ' ')}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {val ? 'Active and operational' : 'Inaccessible to general users'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleToggle(key)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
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
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-600 text-white font-semibold text-xs transition-all shadow-sm shadow-violet-600/20 disabled:opacity-50"
                  >
                    <Save className="w-4 h-4" />
                    <span>{saving ? 'Saving...' : 'Apply System Settings'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
