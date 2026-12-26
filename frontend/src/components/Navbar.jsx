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
    <header className="sticky top-0 z-40 w-full bg-paper border-b border-line backdrop-blur-xl transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-3">
        {/* LEFT: Mobile Sidebar Trigger + Brand */}
        <div className="flex items-center gap-2.5 min-w-0">
          {hasSidebar && onOpenMobileSidebar && (
            <button
              type="button"
              onClick={onOpenMobileSidebar}
              aria-label="Open navigation sidebar"
              className="md:hidden p-2 rounded-xl border border-line bg-surface text-ink hover:bg-accent-soft hover:text-accent transition-colors"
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
              href="#features"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap text-muted hover:text-ink hover:bg-surface transition-colors"
            >
              Engines
            </a>
            <a
              href="#how-it-works"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap text-muted hover:text-ink hover:bg-surface transition-colors"
            >
              How It Works
            </a>
            <a
              href="#capabilities"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap text-muted hover:text-ink hover:bg-surface transition-colors"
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
                ? 'bg-accent-soft border-line text-accent'
                : 'bg-surface border-line text-muted hover:text-ink'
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
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3 py-2 min-h-[38px] rounded-xl bg-accent-soft hover:bg-accent text-accent hover:text-on-accent border border-line transition-all"
                  title="Admin Portal"
                >
                  <Shield className="w-4 h-4" />
                  <span className="hidden lg:inline">Admin</span>
                </Link>
              )}

              <Link
                to="/profile"
                className="hidden sm:inline-flex p-2 rounded-xl border border-line bg-surface hover:bg-accent-soft text-muted hover:text-accent transition-colors"
                title="Account Settings"
                aria-label="Account Settings"
              >
                <User className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="p-2 rounded-xl border border-line bg-surface hover:bg-accent-soft text-muted hover:text-accent transition-colors"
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
                  className="lg:hidden p-2 rounded-xl border border-line bg-surface text-ink"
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
        <div className="lg:hidden border-t border-line bg-paper backdrop-blur-xl px-4 py-3 space-y-1">
          <a
            href="#features"
            onClick={() => setPublicMenuOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-muted hover:text-ink hover:bg-surface"
          >
            Analysis Engines
          </a>
          <a
            href="#how-it-works"
            onClick={() => setPublicMenuOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-muted hover:text-ink hover:bg-surface"
          >
            How It Works
          </a>
          <a
            href="#capabilities"
            onClick={() => setPublicMenuOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-muted hover:text-ink hover:bg-surface"
          >
            Capabilities
          </a>
          <Link
            to="/login"
            onClick={() => setPublicMenuOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-accent hover:bg-surface"
          >
            Sign In to Account
          </Link>
        </div>
      )}
    </header>
  );
};
