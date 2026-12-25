import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { BrandLogo } from './ui/BrandLogo';
import {
  LayoutDashboard,
  FileText,
  Youtube,
  MessageSquare,
  FileCheck2,
  Globe,
  History,
  User,
  Shield,
  LogOut,
  Bell,
  Sliders,
  Users,
  ScrollText,
  Settings,
  X
} from 'lucide-react';

export const Sidebar = ({ mobile = false, onClose = null }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (onClose) onClose();
    await logout();
    navigate('/login');
  };

  const navItemClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all border ${
      isActive
        ? 'bg-gradient-to-r from-[#4F8CFF]/15 to-[#8B7CFF]/10 text-[#2B66D9] border-[#4F8CFF]/30 shadow-glass-sm dark:from-[#4F8CFF]/20 dark:to-[#8B7CFF]/15 dark:text-white dark:border-[#4F8CFF]/40'
        : 'text-ink-secondary hover:text-ink hover:bg-surface-secondary/85 border-transparent dark:hover:bg-white/10'
    }`;

  const handleNavClick = () => {
    if (mobile && onClose) onClose();
  };

  const initials = (user?.full_name || user?.email || 'U')
    .split(' ')
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <aside
      className={`${
        mobile
          ? 'w-full h-full flex bg-white/95 dark:bg-[#0E1629]/95 backdrop-blur-2xl'
          : 'w-64 flex-shrink-0 sticky top-16 h-[calc(100vh-64px)] hidden md:flex bg-white/70 dark:bg-[#0E1629]/65 backdrop-blur-xl'
      } border-r border-line p-4 flex-col justify-between overflow-y-auto transition-colors duration-200`}
    >
      <div className="space-y-6">
        {mobile && (
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <BrandLogo size="sm" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sidebar"
              className="p-2 rounded-xl text-ink-muted hover:text-ink hover:bg-surface-secondary dark:hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted px-3.5 mb-2">
            AI Analysis Suite
          </p>
          <nav className="space-y-1">
            <NavLink to="/dashboard" end className={navItemClass} onClick={handleNavClick}>
              <LayoutDashboard className="w-4 h-4 text-[#3B7BF6] dark:text-[#4F8CFF] flex-shrink-0" />
              <span>Overview</span>
            </NavLink>
            <NavLink to="/document-analyzer" className={navItemClass} onClick={handleNavClick}>
              <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
              <span>Document Analyzer</span>
            </NavLink>
            <NavLink to="/youtube-summarizer" className={navItemClass} onClick={handleNavClick}>
              <Youtube className="w-4 h-4 text-rose-600 dark:text-rose-400 flex-shrink-0" />
              <span>YouTube Summarizer</span>
            </NavLink>
            <NavLink to="/pdf-qa" className={navItemClass} onClick={handleNavClick}>
              <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
              <span>PDF Q&A Chat</span>
            </NavLink>
            <NavLink to="/resume-analyzer" className={navItemClass} onClick={handleNavClick}>
              <FileCheck2 className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
              <span>Resume Analyzer</span>
            </NavLink>
            <NavLink to="/url-analyzer" className={navItemClass} onClick={handleNavClick}>
              <Globe className="w-4 h-4 text-cyan-600 dark:text-cyan-400 flex-shrink-0" />
              <span>URL Content Analyzer</span>
            </NavLink>
          </nav>
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted px-3.5 mb-2">
            Personal Space
          </p>
          <nav className="space-y-1">
            <NavLink to="/history" className={navItemClass} onClick={handleNavClick}>
              <History className="w-4 h-4 text-ink-muted flex-shrink-0" />
              <span>Analysis History</span>
            </NavLink>
            <NavLink to="/profile" className={navItemClass} onClick={handleNavClick}>
              <User className="w-4 h-4 text-ink-muted flex-shrink-0" />
              <span>Account Settings</span>
            </NavLink>
          </nav>
        </div>

        {user?.role === 'admin' && (
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#7461E8] dark:text-[#8B7CFF] px-3.5 mb-2 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" />
              Admin Portal
            </p>
            <nav className="space-y-1">
              <NavLink to="/admin" end className={navItemClass} onClick={handleNavClick}>
                <Sliders className="w-4 h-4 text-[#7461E8] dark:text-[#8B7CFF] flex-shrink-0" />
                <span>Admin Overview</span>
              </NavLink>
              <NavLink to="/admin/users" className={navItemClass} onClick={handleNavClick}>
                <Users className="w-4 h-4 text-[#7461E8] dark:text-[#8B7CFF] flex-shrink-0" />
                <span>Manage Users</span>
              </NavLink>
              <NavLink to="/admin/announcements" className={navItemClass} onClick={handleNavClick}>
                <Bell className="w-4 h-4 text-[#7461E8] dark:text-[#8B7CFF] flex-shrink-0" />
                <span>Announcements</span>
              </NavLink>
              <NavLink to="/admin/logs" className={navItemClass} onClick={handleNavClick}>
                <ScrollText className="w-4 h-4 text-[#7461E8] dark:text-[#8B7CFF] flex-shrink-0" />
                <span>Audit & Error Logs</span>
              </NavLink>
              <NavLink to="/admin/settings" className={navItemClass} onClick={handleNavClick}>
                <Settings className="w-4 h-4 text-[#7461E8] dark:text-[#8B7CFF] flex-shrink-0" />
                <span>System Settings</span>
              </NavLink>
            </nav>
          </div>
        )}
      </div>

      {/* USER PROFILE FOOTER */}
      <div className="pt-4 mt-4 border-t border-line">
        <div className="flex items-center justify-between gap-2 p-2.5 rounded-2xl glass-subtle">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4F8CFF] to-[#8B7CFF] text-white text-xs font-bold flex items-center justify-center flex-shrink-0 shadow-glass-sm">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-ink truncate">
                {user?.full_name || 'User'}
              </p>
              <p className="text-[11px] text-ink-muted truncate">{user?.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign Out"
            aria-label="Sign Out"
            className="p-2 rounded-xl text-ink-muted hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-400 dark:hover:bg-rose-500/15 transition-colors flex-shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
