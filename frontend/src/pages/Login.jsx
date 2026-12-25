import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import api from '../services/api';
import { ParticleBackground } from '../components/ParticleBackground';
import { Navbar } from '../components/Navbar';
import { BrandLogo } from '../components/ui/BrandLogo';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [oauthLoading, setOauthLoading] = useState(false);
  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('expired') === '1') {
      setError('Your session has expired. Please sign in again.');
    } else if (params.get('error')) {
      const err = params.get('error');
      if (err === 'google_auth_failed') {
        setError('Google sign-in was cancelled or encountered an error.');
      } else if (err === 'google_oauth_not_configured') {
        setError('Google OAuth is not configured on the server yet. Please sign in with email and password.');
      } else {
        setError('Google authentication failed. Please try again or sign in with your password.');
      }
    } else if (params.get('token')) {
      const token = params.get('token');
      const refreshToken = params.get('refresh_token');
      localStorage.setItem('smartlens_access_token', token);
      if (refreshToken) {
        localStorage.setItem('smartlens_refresh_token', refreshToken);
      }
      api.get('/auth/me').then((res) => {
        useAuthStore.setState({ user: res.data, isAuthenticated: true });
        navigate('/dashboard', { replace: true });
      }).catch(() => {
        setError('Failed to load user profile after Google sign-in.');
      });
    }
  }, [location.search, navigate]);

  const handleGoogleSignIn = async () => {
    setError('');
    setOauthLoading(true);
    try {
      const res = await api.get('/auth/google/url', {
        params: { origin: window.location.origin }
      });
      if (res.data?.url) {
        window.location.href = res.data.url;
      }
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(detail || 'Google sign-in is not configured yet. Please sign in with your email.');
    } finally {
      setOauthLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please provide both email and password.');
      return;
    }

    const res = await login(email, password);
    if (res.success) {
      navigate(from, { replace: true });
    } else {
      setError(res.error);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-canvas text-ink">
      <ParticleBackground />
      <Navbar />

      <div className="relative z-10 flex-grow flex items-center justify-center px-4 py-12">
        <GlassCard variant="elevated" padding="p-7 sm:p-9" className="w-full max-w-md rounded-3xl page-enter">
          <div className="text-center mb-7">
            <div className="flex justify-center mb-4">
              <BrandLogo size="lg" showWordmark={false} />
            </div>
            <h1 className="text-2xl font-extrabold font-display text-ink">Welcome Back</h1>
            <p className="text-xs sm:text-sm text-ink-muted mt-1">
              Sign in to access your SmartLens AI workspace
            </p>
          </div>

          {error && <Alert variant="error" className="mb-5">{error}</Alert>}

          <Button
            variant="secondary"
            size="md"
            loading={oauthLoading}
            onClick={handleGoogleSignIn}
            className="w-full mb-5 text-xs sm:text-sm"
          >
            {!oauthLoading && (
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
            )}
            <span>Continue with Google</span>
          </Button>

          <div className="relative flex items-center justify-center my-5">
            <div className="border-t border-line w-full" />
            <span className="px-3 text-[11px] font-semibold text-ink-muted uppercase tracking-wider whitespace-nowrap">
              or sign in with email
            </span>
            <div className="border-t border-line w-full" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-ink-secondary mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  autoComplete="email"
                  className="w-full glass-input rounded-xl pl-10 pr-4 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className="text-xs font-semibold text-ink-secondary">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-[#3B7BF6] hover:text-[#2B66D9] dark:text-[#4F8CFF] dark:hover:text-[#8BB4FF] transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                  className="w-full glass-input rounded-xl pl-10 pr-10 py-2.5 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-ink transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" loading={isLoading} size="md" className="w-full mt-2">
              <span>Sign In</span>
              {!isLoading && <ArrowRight className="w-4 h-4" />}
            </Button>
          </form>

          <p className="mt-7 text-center text-xs text-ink-muted">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-[#3B7BF6] hover:text-[#2B66D9] dark:text-[#4F8CFF] dark:hover:text-[#8BB4FF]"
            >
              Create an account
            </Link>
          </p>
        </GlassCard>
      </div>
    </div>
  );
};
