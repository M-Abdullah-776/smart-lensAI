import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { useSettingsStore } from '../stores/settingsStore';
import {
  Sparkles,
  User,
  LogOut,
  Shield,
  LayoutDashboard,
  Sun,
  Moon,
  Search,
  Menu,
  X,
  FileText,
  Youtube,
  MessageSquare,
  FileCheck2,
  Globe,
  History,
  Sliders,
  Users,
  Bell,
  ScrollText
} from 'lucide-react';

export const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { particlesEnabled, toggleParticles, darkMode, toggleTheme } = useSettingsStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    await logout();
    navigate('/login');
  };

  const mobileLinkClass = ({ isActive }) =>
    `flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
    }`;

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 dark:bg-slate-900/85 border-b border-slate-200/90 dark:border-slate-800/90 backdrop-blur-xl px-4 lg:px-8 py-3 transition-colors duration-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* BRAND */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-indigo-600/20 group-hover:scale-105 transition-transform">
            <Search className="w-4 h-4 stroke-[2.5]" />
          </div>
          <span className="text-lg sm:text-xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white">
            SmartLens{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-cyan-600 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent">
              AI
            </span>
          </span>
        </Link>

        {/* CONTROLS */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-100/80 hover:bg-slate-200/80 text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 dark:text-amber-300 transition-all"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            <span className="hidden lg:inline text-xs font-medium text-slate-700 dark:text-slate-200">
              {darkMode ? 'Light' : 'Dark'}
            </span>
          </button>

          {/* Background Particles Toggle */}
          <button
            type="button"
            onClick={toggleParticles}
            aria-label={particlesEnabled ? 'Disable Background Particles' : 'Enable Background Particles'}
            title={particlesEnabled ? 'Disable Background Particles' : 'Enable Background Particles'}
            className={`p-2 rounded-xl border transition-all ${
              particlesEnabled
                ? 'bg-indigo-50 border-indigo-200 text-indigo-600 dark:bg-indigo-500/15 dark:border-indigo-500/30 dark:text-indigo-300'
                : 'bg-slate-100/80 border-slate-200 text-slate-500 hover:text-slate-800 dark:bg-slate-800/80 dark:border-slate-700/80 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4" />
          </button>

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link
                to="/dashboard"
                className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white transition-all shadow-sm shadow-indigo-600/20"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>

              {user?.role === 'admin' && (
                <Link
                  to="/admin"
                  className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3 py-2 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200 dark:bg-violet-500/15 dark:hover:bg-violet-500/25 dark:text-violet-300 dark:border-violet-500/30 transition-all"
                  title="Admin Dashboard"
                >
                  <Shield className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                  <span className="hidden sm:inline">Admin</span>
                </Link>
              )}

              <Link
                to="/profile"
                className="p-2 rounded-xl bg-slate-100/80 hover:bg-slate-200/80 border border-slate-200 text-slate-600 hover:text-slate-900 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 dark:border-slate-700/80 dark:text-slate-300 dark:hover:text-white transition-all"
                title="Profile Settings"
              >
                <User className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="p-2 rounded-xl bg-slate-100/80 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-slate-600 hover:text-rose-600 dark:bg-slate-800/80 dark:hover:bg-rose-500/15 dark:border-slate-700/80 dark:hover:border-rose-500/30 dark:text-slate-400 dark:hover:text-rose-300 transition-all"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>

              {/* Mobile Navigation Menu Trigger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle Menu"
                className="md:hidden p-2 rounded-xl bg-slate-100/80 hover:bg-slate-200/80 border border-slate-200 text-slate-700 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 dark:border-slate-700/80 dark:text-slate-200 transition-all"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white shadow-sm shadow-indigo-600/20 transition-all"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Dropdown Drawer for Authenticated Navigation */}
      {isAuthenticated && mobileMenuOpen && (
        <div className="md:hidden mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 max-w-7xl mx-auto">
          <NavLink to="/dashboard" end className={mobileLinkClass} onClick={() => setMobileMenuOpen(false)}>
            <LayoutDashboard className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
            <span>Overview</span>
          </NavLink>
          <NavLink to="/document-analyzer" className={mobileLinkClass} onClick={() => setMobileMenuOpen(false)}>
            <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Document Analyzer</span>
          </NavLink>
          <NavLink to="/youtube-summarizer" className={mobileLinkClass} onClick={() => setMobileMenuOpen(false)}>
            <Youtube className="w-4 h-4 text-rose-600 dark:text-rose-400" />
            <span>YouTube Summarizer</span>
          </NavLink>
          <NavLink to="/pdf-qa" className={mobileLinkClass} onClick={() => setMobileMenuOpen(false)}>
            <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>PDF Question & Answer</span>
          </NavLink>
          <NavLink to="/resume-analyzer" className={mobileLinkClass} onClick={() => setMobileMenuOpen(false)}>
            <FileCheck2 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Resume Analyzer</span>
          </NavLink>
          <NavLink to="/url-analyzer" className={mobileLinkClass} onClick={() => setMobileMenuOpen(false)}>
            <Globe className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>URL Content Analyzer</span>
          </NavLink>
          <NavLink to="/history" className={mobileLinkClass} onClick={() => setMobileMenuOpen(false)}>
            <History className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span>Analysis History</span>
          </NavLink>
          <NavLink to="/profile" className={mobileLinkClass} onClick={() => setMobileMenuOpen(false)}>
            <User className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span>Account Settings</span>
          </NavLink>
          {user?.role === 'admin' && (
            <div className="pt-2 mt-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
              <NavLink to="/admin" end className={mobileLinkClass} onClick={() => setMobileMenuOpen(false)}>
                <Sliders className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                <span>Admin Overview</span>
              </NavLink>
              <NavLink to="/admin/users" className={mobileLinkClass} onClick={() => setMobileMenuOpen(false)}>
                <Users className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                <span>Manage Users</span>
              </NavLink>
              <NavLink to="/admin/announcements" className={mobileLinkClass} onClick={() => setMobileMenuOpen(false)}>
                <Bell className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                <span>Announcements</span>
              </NavLink>
              <NavLink to="/admin/logs" className={mobileLinkClass} onClick={() => setMobileMenuOpen(false)}>
                <ScrollText className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                <span>Audit & Error Logs</span>
              </NavLink>
              <NavLink to="/admin/settings" className={mobileLinkClass} onClick={() => setMobileMenuOpen(false)}>
                <Shield className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                <span>System Settings</span>
              </NavLink>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};
