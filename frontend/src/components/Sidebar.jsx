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
        ? 'bg-accent text-on-accent border-accent shadow-glass-sm'
        : 'text-muted hover:text-ink hover:bg-surface border-transparent'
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
          ? 'w-full h-full flex bg-paper'
          : 'w-64 flex-shrink-0 sticky top-16 h-[calc(100vh-64px)] hidden md:flex bg-paper'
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
              className="p-2 rounded-xl text-muted hover:text-ink hover:bg-surface"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted px-3.5 mb-2">
            AI Analysis Suite
          </p>
          <nav className="space-y-1">
            <NavLink to="/dashboard" end className={navItemClass} onClick={handleNavClick}>
              <LayoutDashboard className="w-4 h-4 flex-shrink-0" />
              <span>Overview</span>
            </NavLink>
            <NavLink to="/document-analyzer" className={navItemClass} onClick={handleNavClick}>
              <FileText className="w-4 h-4 flex-shrink-0" />
              <span>Document Analyzer</span>
            </NavLink>
            <NavLink to="/youtube-summarizer" className={navItemClass} onClick={handleNavClick}>
              <Youtube className="w-4 h-4 flex-shrink-0" />
              <span>YouTube Summarizer</span>
            </NavLink>
            <NavLink to="/pdf-qa" className={navItemClass} onClick={handleNavClick}>
              <MessageSquare className="w-4 h-4 flex-shrink-0" />
              <span>PDF Q&A Chat</span>
            </NavLink>
            <NavLink to="/resume-analyzer" className={navItemClass} onClick={handleNavClick}>
              <FileCheck2 className="w-4 h-4 flex-shrink-0" />
              <span>Resume Analyzer</span>
            </NavLink>
            <NavLink to="/url-analyzer" className={navItemClass} onClick={handleNavClick}>
              <Globe className="w-4 h-4 flex-shrink-0" />
              <span>URL Content Analyzer</span>
            </NavLink>
          </nav>
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted px-3.5 mb-2">
            Personal Space
          </p>
          <nav className="space-y-1">
            <NavLink to="/history" className={navItemClass} onClick={handleNavClick}>
              <History className="w-4 h-4 flex-shrink-0" />
              <span>Analysis History</span>
            </NavLink>
            <NavLink to="/profile" className={navItemClass} onClick={handleNavClick}>
              <User className="w-4 h-4 flex-shrink-0" />
              <span>Account Settings</span>
            </NavLink>
          </nav>
        </div>

        {user?.role === 'admin' && (
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-accent px-3.5 mb-2 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" />
              Admin Portal
            </p>
            <nav className="space-y-1">
              <NavLink to="/admin" end className={navItemClass} onClick={handleNavClick}>
                <Sliders className="w-4 h-4 flex-shrink-0" />
                <span>Admin Overview</span>
              </NavLink>
              <NavLink to="/admin/users" className={navItemClass} onClick={handleNavClick}>
                <Users className="w-4 h-4 flex-shrink-0" />
                <span>Manage Users</span>
              </NavLink>
              <NavLink to="/admin/announcements" className={navItemClass} onClick={handleNavClick}>
                <Bell className="w-4 h-4 flex-shrink-0" />
                <span>Announcements</span>
              </NavLink>
              <NavLink to="/admin/logs" className={navItemClass} onClick={handleNavClick}>
                <ScrollText className="w-4 h-4 flex-shrink-0" />
                <span>Audit & Error Logs</span>
              </NavLink>
              <NavLink to="/admin/settings" className={navItemClass} onClick={handleNavClick}>
                <Settings className="w-4 h-4 flex-shrink-0" />
                <span>System Settings</span>
              </NavLink>
            </nav>
          </div>
        )}
      </div>

      {/* USER PROFILE FOOTER */}
      <div className="pt-4 mt-4 border-t border-line">
        <div className="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-surface border border-line">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-accent text-on-accent text-xs font-bold flex items-center justify-center flex-shrink-0 shadow-glass-sm">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-ink truncate">
                {user?.full_name || 'User'}
              </p>
              <p className="text-[11px] text-muted truncate">{user?.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign Out"
            aria-label="Sign Out"
            className="p-2 rounded-xl text-muted hover:text-accent hover:bg-accent-soft transition-colors flex-shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
