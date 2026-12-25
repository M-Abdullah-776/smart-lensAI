import React, { useState } from 'react';
import { AppShell } from '../components/layout/AppShell';
import { PageHeader } from '../components/layout/PageHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';
import { Badge } from '../components/ui/Badge';
import { useAuthStore } from '../stores/authStore';
import api from '../services/api';
import { User, Shield } from 'lucide-react';

export const Profile = () => {
  const { user, setUser } = useAuthStore();
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (newPassword && newPassword !== confirmPassword) {
      setError('New passwords do not match.');
      return;
    }

    if (newPassword && (newPassword.length < 8 || !/[A-Za-z]/.test(newPassword) || !/[0-9]/.test(newPassword))) {
      setError('New password must be at least 8 characters long and contain both letters and numbers.');
      return;
    }

    setLoading(true);
    try {
      const payload = { full_name: fullName };
      if (newPassword) {
        payload.old_password = oldPassword;
        payload.new_password = newPassword;
      }
      const res = await api.patch('/auth/me', payload);
      setUser(res.data);
      setMessage('Profile updated successfully.');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  const initials = (user?.full_name || user?.email || 'U')
    .split(' ')
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <AppShell maxWidth="max-w-4xl">
      <PageHeader
        icon={<User className="w-5 h-5" />}
        tone="blue"
        title="Account Settings"
        description="Manage your profile details and security credentials."
      />

      {/* PROFILE IDENTITY SUMMARY */}
      <GlassCard padding="p-5" className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#4F8CFF] to-[#8B7CFF] text-white font-bold text-base flex items-center justify-center flex-shrink-0 shadow-brand">
            {initials}
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-bold text-ink truncate font-display">
              {user?.full_name || 'SmartLens User'}
            </h2>
            <p className="text-xs text-ink-muted truncate">{user?.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Badge tone={user?.role === 'admin' ? 'violet' : 'blue'}>
            <Shield className="w-3 h-3" />
            <span className="uppercase">{user?.role || 'user'}</span>
          </Badge>
          <Badge tone="emerald">Active</Badge>
        </div>
      </GlassCard>

      <GlassCard variant="elevated" padding="p-6 sm:p-8" className="rounded-3xl">
        {error && <Alert variant="error" className="mb-6">{error}</Alert>}
        {message && <Alert variant="success" className="mb-6">{message}</Alert>}

        <form onSubmit={handleUpdate} className="space-y-6">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-4">
              Profile Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="profile-name" className="block text-xs font-semibold text-ink-secondary mb-1.5">
                  Full Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="w-full glass-input rounded-xl px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="profile-email" className="block text-xs font-semibold text-ink-secondary mb-1.5">
                  Email Address
                </label>
                <input
                  id="profile-email"
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="w-full glass-input rounded-xl px-4 py-2.5 text-sm opacity-60 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-line">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">
              Change Password
            </h3>
            <p className="text-xs text-ink-muted mb-4">
              Leave blank if you do not wish to alter your password.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink-secondary mb-1.5">
                  Current Password
                </label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full glass-input rounded-xl px-4 py-2.5 text-sm max-w-md"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1.5">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full glass-input rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1.5">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full glass-input rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <Button type="submit" loading={loading}>
              <span>{loading ? 'Saving Changes...' : 'Save Profile Changes'}</span>
            </Button>
          </div>
        </form>
      </GlassCard>
    </AppShell>
  );
};
