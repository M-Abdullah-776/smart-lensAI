import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { ParticleBackground } from '../components/ParticleBackground';
import { GlassCard } from '../components/ui/GlassCard';
import api from '../services/api';
import { CheckCircle2, XCircle, ArrowRight, Loader2 } from 'lucide-react';

export const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [status, setStatus] = useState('verifying');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('Missing verification token.');
      return;
    }

    const verify = async () => {
      try {
        const res = await api.get(`/auth/verify-email?token=${token}`);
        setStatus('success');
        setMessage(res.data.message || 'Email verified successfully.');
      } catch (err) {
        setStatus('error');
        setMessage(err.response?.data?.detail || 'Invalid or expired verification link.');
      }
    };

    verify();
  }, [token]);

  return (
    <div className="relative min-h-screen flex flex-col bg-canvas text-ink">
      <ParticleBackground />
      <Navbar />

      <div className="relative z-10 flex-grow flex items-center justify-center px-4 py-12">
        <GlassCard variant="elevated" padding="p-8" className="w-full max-w-md rounded-3xl text-center page-enter">
          {status === 'verifying' && (
            <div>
              <Loader2 className="w-11 h-11 text-[#4F8CFF] animate-spin mx-auto mb-4" />
              <h1 className="text-lg font-bold text-ink mb-2 font-display">Verifying Email...</h1>
              <p className="text-xs sm:text-sm text-ink-muted">Validating your security verification token</p>
            </div>
          )}

          {status === 'success' && (
            <div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-400 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h1 className="text-lg font-bold text-ink mb-2 font-display">Email Verified!</h1>
              <p className="text-xs sm:text-sm text-ink-secondary mb-6">{message}</p>
              <Link to="/login" className="btn-primary px-6 py-2.5 text-sm">
                <span>Proceed to Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          {status === 'error' && (
            <div>
              <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 dark:bg-rose-500/15 dark:border-rose-500/30 dark:text-rose-400 flex items-center justify-center mx-auto mb-4">
                <XCircle className="w-8 h-8" />
              </div>
              <h1 className="text-lg font-bold text-ink mb-2 font-display">Verification Failed</h1>
              <p className="text-xs sm:text-sm text-ink-muted mb-6">{message}</p>
              <Link to="/register" className="btn-secondary px-6 py-2.5 text-sm">
                <span>Return to Registration</span>
              </Link>
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
};
