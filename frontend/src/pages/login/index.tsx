'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ArrowRight, CheckCircle2, LayoutDashboard, Sparkles, Loader2, Mail } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordInput from '../components/auth/PasswordInput';
import SocialLogin from '../components/auth/SocialLogin';
import {
  AuthError,
  login,
  validateEmail,
  type LoginInput,
} from '../../lib/auth-service';

const VALUE_PROPS = [
  { icon: CheckCircle2, title: 'Your journey, organised.', description: 'Everything in one clear, guided place.' },
  { icon: Sparkles, title: 'Six specialised AI agents.', description: 'Coordinated for every stage of your relocation.' },
  { icon: LayoutDashboard, title: 'One intelligent platform.', description: 'Built for life and study in Germany.' },
];

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const nextErrors: typeof errors = {};
    const emailError = validateEmail(email);
    if (emailError) nextErrors.email = emailError;
    if (!password) nextErrors.password = 'Password is required.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    try {
      const input: LoginInput = { email, password, remember };
      await login(input);
      router.push('/dashboard');
    } catch (err) {
      if (err instanceof AuthError) {
        setErrors({ form: err.message });
      } else {
        setErrors({ form: 'Something went wrong. Please try again.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      headline="Welcome back to your journey."
      description="Your future in Germany is just one step away. Continue where you left off."
      valueProps={VALUE_PROPS}
    >
      <div className="mb-8">
        <h2 className="text-2xl font-semibold tracking-tight text-[#F8FAFC]">Welcome back</h2>
        <p className="mt-2 text-sm text-[#94A3B8]">Sign in to continue your JADIS journey.</p>
      </div>

      <SocialLogin />

      <div className="mt-6" />

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="login-email" className="block text-sm font-medium text-[#F8FAFC]">
            Email address
          </label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? 'login-email-error' : undefined}
              className={`w-full rounded-lg border bg-[#0E1422] py-2.5 pl-10 pr-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition-colors ${
                errors.email
                  ? 'border-rose-500/50 focus:border-rose-500/70'
                  : 'border-slate-700/40 focus:border-[#8B5CF6]/60'
              }`}
            />
          </div>
          {errors.email && (
            <p id="login-email-error" role="alert" className="text-xs text-rose-400">
              {errors.email}
            </p>
          )}
        </div>

        <PasswordInput
          label="Password"
          id="login-password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          error={errors.password}
        />

        <div className="flex items-center justify-between pt-1">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#94A3B8]">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 rounded border-slate-600/60 bg-[#0E1422] accent-[#8B5CF6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/60"
            />
            Remember me
          </label>
          <Link
            href="/forgot-password"
            className="text-sm font-medium text-[#A78BFA] transition-colors hover:text-[#F8FAFC]"
          >
            Forgot password?
          </Link>
        </div>

        {errors.form && (
          <div
            role="alert"
            className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-sm text-rose-200"
          >
            {errors.form}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition-all hover:shadow-violet-700/40 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]/60 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing in…
            </>
          ) : (
            <>
              Sign in
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[#94A3B8]">
        Don&apos;t have an account?{' '}
        <Link href="/signup" className="font-medium text-[#A78BFA] transition-colors hover:text-[#F8FAFC]">
          Create one
        </Link>
      </p>
    </AuthLayout>
  );
}