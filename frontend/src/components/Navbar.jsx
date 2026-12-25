import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { useSettingsStore } from '../stores/settingsStore';
import { BrandLogo } from './ui/BrandLogo';
import { ThemeToggle } from './ThemeToggle';
import {
  Sparkles,
  User,
  LogOut,
  Shield,
  LayoutDashboard,
  Menu,
  X
} from 'lucide-react';

export const Navbar = ({ hasSidebar = false, onOpenMobileSidebar = null }) => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { particlesEnabled, toggleParticles } = useSettingsStore();
  const [publicMenuOpen, setPublicMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleLogout = async () => {
    setPublicMenuOpen(false);
    await logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/85 dark:bg-[#0B1020]/85 border-b border-line backdrop-blur-xl transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-3">
        {/* LEFT: Mobile Sidebar Trigger + Brand */}
        <div className="flex items-center gap-2.5 min-w-0">
          {hasSidebar && onOpenMobileSidebar && (
            <button
              type="button"
              onClick={onOpenMobileSidebar}
              aria-label="Open navigation sidebar"
              className="md:hidden p-2 rounded-xl border border-line bg-surface-secondary/80 text-ink hover:bg-surface-secondary dark:bg-white/5 dark:hover:bg-white/10 transition-colors"
            >
              <Menu className="w-4 h-4" />
            </button>
          )}
          <Link to="/" className="group focus-visible:rounded-xl">
            <BrandLogo size="md" className="group-hover:opacity-95 transition-opacity" />
          </Link>
        </div>

        {/* CENTER: Anchor links on Landing Page */}
        {isHome && (
          <nav className="hidden lg:flex items-center gap-1" aria-label="Landing navigation">
            <a
              href="#preview"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap text-ink-secondary hover:text-ink hover:bg-surface-secondary/80 dark:hover:bg-white/5 transition-colors"
            >
              Product Preview
            </a>
            <a
              href="#features"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap text-ink-secondary hover:text-ink hover:bg-surface-secondary/80 dark:hover:bg-white/5 transition-colors"
            >
              Engines
            </a>
            <a
              href="#how-it-works"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap text-ink-secondary hover:text-ink hover:bg-surface-secondary/80 dark:hover:bg-white/5 transition-colors"
            >
              How It Works
            </a>
            <a
              href="#capabilities"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap text-ink-secondary hover:text-ink hover:bg-surface-secondary/80 dark:hover:bg-white/5 transition-colors"
            >
              Capabilities
            </a>
          </nav>
        )}

        {/* RIGHT: Theme, Ambient FX & Auth Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            onClick={toggleParticles}
            aria-label={particlesEnabled ? 'Disable ambient background particles' : 'Enable ambient background particles'}
            title={particlesEnabled ? 'Disable Ambient Particles' : 'Enable Ambient Particles'}
            className={`${isAuthenticated ? 'hidden sm:inline-flex' : 'inline-flex'} p-2 rounded-xl border transition-all ${
              particlesEnabled
                ? 'bg-blue-50 border-blue-200/90 text-[#3B7BF6] dark:bg-[#4F8CFF]/15 dark:border-[#4F8CFF]/35 dark:text-[#8BB4FF]'
                : 'bg-surface-secondary/80 border-line text-ink-muted hover:text-ink dark:bg-white/5 dark:border-white/10'
            }`}
          >
            <Sparkles className="w-4 h-4" />
          </button>

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link
                to="/dashboard"
                className="btn-primary text-xs sm:text-sm px-3.5 py-2 min-h-[38px]"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Workspace</span>
              </Link>

              {user?.role === 'admin' && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3 py-2 min-h-[38px] rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200 dark:bg-[#8B7CFF]/15 dark:hover:bg-[#8B7CFF]/25 dark:text-[#C5BCFF] dark:border-[#8B7CFF]/30 transition-all"
                  title="Admin Portal"
                >
                  <Shield className="w-4 h-4" />
                  <span className="hidden lg:inline">Admin</span>
                </Link>
              )}

              <Link
                to="/profile"
                className="hidden sm:inline-flex p-2 rounded-xl border border-line bg-surface-secondary/80 hover:bg-surface-secondary text-ink-secondary hover:text-ink dark:bg-white/5 dark:hover:bg-white/10 transition-colors"
                title="Account Settings"
                aria-label="Account Settings"
              >
                <User className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="p-2 rounded-xl border border-line bg-surface-secondary/80 hover:bg-rose-50 hover:border-rose-200 text-ink-secondary hover:text-rose-600 dark:bg-white/5 dark:hover:bg-rose-500/15 dark:hover:border-rose-500/30 dark:hover:text-rose-300 transition-colors"
                title="Sign Out"
                aria-label="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
              <Link
                to="/login"
                className="hidden sm:inline-flex btn-ghost whitespace-nowrap text-xs sm:text-sm px-3 py-2"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="btn-primary whitespace-nowrap text-xs sm:text-sm px-3 sm:px-4 py-2 min-h-[36px] sm:min-h-[38px]"
              >
                Get Started
              </Link>
              {isHome && (
                <button
                  type="button"
                  onClick={() => setPublicMenuOpen((v) => !v)}
                  aria-label="Toggle menu"
                  className="lg:hidden p-2 rounded-xl border border-line bg-surface-secondary/80 text-ink dark:bg-white/5 dark:text-slate-100"
                >
                  {publicMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile/Tablet Public Menu on Landing */}
      {isHome && !isAuthenticated && publicMenuOpen && (
        <div className="lg:hidden border-t border-line bg-white/95 dark:bg-[#0B1020]/95 backdrop-blur-xl px-4 py-3 space-y-1">
          <a
            href="#preview"
            onClick={() => setPublicMenuOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-ink-secondary hover:text-ink hover:bg-surface-secondary dark:hover:bg-white/5"
          >
            Product Preview
          </a>
          <a
            href="#features"
            onClick={() => setPublicMenuOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-ink-secondary hover:text-ink hover:bg-surface-secondary dark:hover:bg-white/5"
          >
            Analysis Engines
          </a>
          <a
            href="#how-it-works"
            onClick={() => setPublicMenuOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-ink-secondary hover:text-ink hover:bg-surface-secondary dark:hover:bg-white/5"
          >
            How It Works
          </a>
          <a
            href="#capabilities"
            onClick={() => setPublicMenuOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-ink-secondary hover:text-ink hover:bg-surface-secondary dark:hover:bg-white/5"
          >
            Capabilities
          </a>
          <Link
            to="/login"
            onClick={() => setPublicMenuOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#3B7BF6] dark:text-[#4F8CFF] hover:bg-surface-secondary dark:hover:bg-white/5"
          >
            Sign In to Account
          </Link>
        </div>
      )}
    </header>
  );
};
