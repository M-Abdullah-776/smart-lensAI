import React, { useEffect, useState } from 'react';
import { AppShell } from '../../components/layout/AppShell';
import { PageHeader } from '../../components/layout/PageHeader';
import { GlassCard } from '../../components/ui/GlassCard';
import { Badge } from '../../components/ui/Badge';
import { LoadingState } from '../../components/ui/LoadingState';
import { EmptyState } from '../../components/ui/EmptyState';
import api from '../../services/api';
import { Users, Trash2, CheckCircle, XCircle } from 'lucide-react';

export const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data);
    } catch (e) {
      alert('Failed to load user list.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleStatus = async (user) => {
    const nextStatus = !user.is_active;
    const confirmMsg = nextStatus
      ? `Activate account for ${user.email}?`
      : `Deactivate account for ${user.email}? The user will be blocked from logging in.`;
    if (!window.confirm(confirmMsg)) return;

    try {
      await api.patch(`/admin/users/${user.id}/status?is_active=${nextStatus}`);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to update user status.');
    }
  };

  const handleDeleteUser = async (user) => {
    if (!window.confirm(`Permanently delete account ${user.email}? This will erase all user records.`)) return;

    try {
      await api.delete(`/admin/users/${user.id}`);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to delete user.');
    }
  };

  return (
    <AppShell>
      <PageHeader
        icon={<Users className="w-5 h-5" />}
        tone="violet"
        title="User Directory & RBAC"
        description="Inspect registered users, manage active status, and perform administrative overrides."
      />

      <GlassCard padding="p-0" className="overflow-hidden">
        {loading ? (
          <LoadingState label="Loading user directory..." rows={5} />
        ) : users.length === 0 ? (
          <EmptyState icon={<Users className="w-5 h-5" />} title="No users found" />
        ) : (
          <>
            {/* DESKTOP TABLE */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-paper border-b border-line text-muted uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="px-5 py-3.5 font-bold">User</th>
                    <th className="px-5 py-3.5 font-bold">Role</th>
                    <th className="px-5 py-3.5 font-bold">Verification</th>
                    <th className="px-5 py-3.5 font-bold">Status</th>
                    <th className="px-5 py-3.5 font-bold">Analyses</th>
                    <th className="px-5 py-3.5 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {users.map((u) => (
                    <tr
                      key={u.id}
                      className="hover:bg-paper transition-colors"
                    >
                      <td className="px-5 py-3.5">
                        <p className="font-bold text-ink">{u.full_name}</p>
                        <p className="text-[11px] text-muted">{u.email}</p>
                      </td>
                      <td className="px-5 py-3.5 uppercase">
                        <Badge tone={u.role === 'admin' ? 'violet' : 'neutral'}>{u.role}</Badge>
                      </td>
                      <td className="px-5 py-3.5">
                        {u.is_verified ? (
                          <span className="text-accent inline-flex items-center gap-1 font-semibold">
                            <CheckCircle className="w-3.5 h-3.5" /> Verified
                          </span>
                        ) : (
                          <span className="text-muted inline-flex items-center gap-1 font-semibold">
                            <XCircle className="w-3.5 h-3.5" /> Pending
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge tone={u.is_active ? 'emerald' : 'neutral'}>
                          {u.is_active ? 'ACTIVE' : 'DEACTIVATED'}
                        </Badge>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-muted tabular-nums">
                        {u.total_analyses} items
                      </td>
                      <td className="px-5 py-3.5 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(u)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                            u.is_active
                              ? 'bg-paper hover:bg-accent-soft text-ink hover:text-accent border-line'
                              : 'bg-accent text-on-accent border-accent hover:opacity-90'
                          }`}
                        >
                          {u.is_active ? 'Deactivate' : 'Activate'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteUser(u)}
                          className="p-2 rounded-xl hover:bg-accent-soft text-muted hover:text-accent transition-colors align-middle"
                          title="Delete User"
                          aria-label="Delete User"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* MOBILE CARD LIST */}
            <div className="md:hidden divide-y divide-line">
              {users.map((u) => (
                <div key={u.id} className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-ink truncate">{u.full_name}</p>
                      <p className="text-xs text-muted truncate">{u.email}</p>
                    </div>
                    <Badge tone={u.role === 'admin' ? 'violet' : 'neutral'} className="uppercase">
                      {u.role}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge tone={u.is_active ? 'emerald' : 'neutral'}>
                      {u.is_active ? 'ACTIVE' : 'DEACTIVATED'}
                    </Badge>
                    <span className="text-xs text-muted font-mono">{u.total_analyses} runs</span>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(u)}
                      className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                        u.is_active
                          ? 'bg-paper text-ink border-line'
                          : 'bg-accent text-on-accent border-accent'
                      }`}
                    >
                      {u.is_active ? 'Deactivate' : 'Activate'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteUser(u)}
                      className="btn-danger px-3 py-2 text-xs"
                      aria-label="Delete User"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </GlassCard>
    </AppShell>
  );
};
