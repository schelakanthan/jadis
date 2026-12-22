'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Mail } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import { validateEmail, requestPasswordReset } from '../../lib/auth-service';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(undefined);

    const emailErr = validateEmail(email);
    if (emailErr) {
      setError(emailErr);
      return;
    }

    setLoading(true);
    try {
      await requestPasswordReset(email.trim());
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      headline="Regain access to your journey."
      description="We'll help you reset your password securely and get you back on track."
    >
      {submitted ? (
        <div className="text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#F8FAFC]">
            Check your inbox
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
            If an account exists for <span className="font-medium text-[#F8FAFC]">{email}</span>, we&apos;ve sent
            instructions to reset your password.
          </p>

          <div className="mt-6 flex flex-col gap-2">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition-all hover:shadow-violet-700/40 hover:brightness-110"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to sign in
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setEmail('');
              }}
              className="text-sm font-medium text-[#A78BFA] transition-colors hover:text-[#F8FAFC]"
            >
              Use a different email
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-8">
            <h2 className="text-2xl font-semibold tracking-tight text-[#F8FAFC]">Reset your password</h2>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Enter your email address and we&apos;ll help you regain access to your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="reset-email" className="block text-sm font-medium text-[#F8FAFC]">
                Email address
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                  aria-hidden="true"
                />
                <input
                  id="reset-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? 'reset-email-error' : undefined}
                  className={`w-full rounded-lg border bg-[#0E1422] py-2.5 pl-10 pr-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition-colors ${
                    error
                      ? 'border-rose-500/50 focus:border-rose-500/70'
                      : 'border-slate-700/40 focus:border-[#8B5CF6]/60'
                  }`}
                />
              </div>
              {error && (
                <p id="reset-email-error" role="alert" className="text-xs text-rose-400">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition-all hover:shadow-violet-700/40 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]/60 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending instructions…
                </>
              ) : (
                <>
                  Send reset instructions
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#94A3B8]">
            Remembered your password?{' '}
            <Link href="/login" className="font-medium text-[#A78BFA] transition-colors hover:text-[#F8FAFC]">
              Sign in
            </Link>
          </p>
        </>
      )}
    </AuthLayout>
  );
}