'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ArrowRight, Check, X, Loader2, Mail, User } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordInput from '../components/auth/PasswordInput';
import {
  AuthError,
  PASSWORD_MIN_LENGTH,
  evaluatePassword,
  isPasswordValid,
  passwordStrength,
  signup,
  validateEmail,
  type SignupInput,
} from '../../lib/auth-service';

interface Errors {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
  form?: string;
}

export default function SignupPage() {
  const router = useRouter();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);

  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const checks = useMemo(() => evaluatePassword(password), [password]);
  const strength = useMemo(() => passwordStrength(checks), [checks]);
  const passwordOk = isPasswordValid(checks);
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const next: Errors = {};
    if (!firstName.trim()) next.firstName = 'First name is required.';
    if (!lastName.trim()) next.lastName = 'Last name is required.';
    const emailErr = validateEmail(email);
    if (emailErr) next.email = emailErr;
    if (!password) next.password = 'Password is required.';
    else if (!passwordOk) next.password = 'Password does not meet all requirements.';
    if (!confirmPassword) next.confirmPassword = 'Please confirm your password.';
    else if (!passwordsMatch) next.confirmPassword = 'Passwords do not match.';
    if (!agreed) next.terms = 'You must accept the Terms and Privacy Policy.';

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setLoading(true);
    try {
      const input: SignupInput = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        password,
      };
      await signup(input);
      router.push('/login?message=Check your email to confirm your account');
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
      headline="Start your journey with JADIS."
      description="Create your account and let intelligent agents help you navigate Germany."
    >
      <div className="mb-8">
        <h2 className="text-2xl font-semibold tracking-tight text-[#F8FAFC]">Create your account</h2>
        <p className="mt-2 text-sm text-[#94A3B8]">
          Join JADIS and bring your entire Germany journey into one intelligent platform.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="signup-first-name" className="block text-sm font-medium text-[#F8FAFC]">
              First name
            </label>
            <div className="relative">
              <User
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                aria-hidden="true"
              />
              <input
                id="signup-first-name"
                type="text"
                autoComplete="given-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Alex"
                aria-invalid={errors.firstName ? true : undefined}
                aria-describedby={errors.firstName ? 'signup-first-name-error' : undefined}
                className={`w-full rounded-lg border bg-[#0E1422] py-2.5 pl-10 pr-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition-colors ${
                  errors.firstName
                    ? 'border-rose-500/50 focus:border-rose-500/70'
                    : 'border-slate-700/40 focus:border-[#8B5CF6]/60'
                }`}
              />
            </div>
            {errors.firstName && (
              <p id="signup-first-name-error" role="alert" className="text-xs text-rose-400">
                {errors.firstName}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="signup-last-name" className="block text-sm font-medium text-[#F8FAFC]">
              Last name
            </label>
            <div className="relative">
              <User
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                aria-hidden="true"
              />
              <input
                id="signup-last-name"
                type="text"
                autoComplete="family-name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Rivera"
                aria-invalid={errors.lastName ? true : undefined}
                aria-describedby={errors.lastName ? 'signup-last-name-error' : undefined}
                className={`w-full rounded-lg border bg-[#0E1422] py-2.5 pl-10 pr-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition-colors ${
                  errors.lastName
                    ? 'border-rose-500/50 focus:border-rose-500/70'
                    : 'border-slate-700/40 focus:border-[#8B5CF6]/60'
                }`}
              />
            </div>
            {errors.lastName && (
              <p id="signup-last-name-error" role="alert" className="text-xs text-rose-400">
                {errors.lastName}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="signup-email" className="block text-sm font-medium text-[#F8FAFC]">
            Email address
          </label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? 'signup-email-error' : undefined}
              className={`w-full rounded-lg border bg-[#0E1422] py-2.5 pl-10 pr-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition-colors ${
                errors.email
                  ? 'border-rose-500/50 focus:border-rose-500/70'
                  : 'border-slate-700/40 focus:border-[#8B5CF6]/60'
              }`}
            />
          </div>
          {errors.email && (
            <p id="signup-email-error" role="alert" className="text-xs text-rose-400">
              {errors.email}
            </p>
          )}
        </div>

        <PasswordInput
          label="Password"
          id="signup-password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Create a strong password"
          error={errors.password}
        />

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#94A3B8]">Password strength</span>
            <span className="text-xs font-medium text-[#F8FAFC]">{strength.label}</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={`h-1.5 rounded-full transition-colors ${
                  strength.score >= step ? strength.colorClass : 'bg-slate-700/40'
                }`}
              />
            ))}
          </div>

          <ul className="mt-2 space-y-1">
            {[
              { ok: checks.minLength, label: `At least ${PASSWORD_MIN_LENGTH} characters` },
              { ok: checks.hasUpperCase, label: 'One uppercase letter' },
              { ok: checks.hasLowerCase, label: 'One lowercase letter' },
              { ok: checks.hasNumber, label: 'One number' },
            ].map((req) => (
              <li key={req.label} className="flex items-center gap-2 text-xs">
                {req.ok ? (
                  <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                ) : (
                  <X className="h-3 w-3 text-[#64748B]" aria-hidden="true" />
                )}
                <span className={req.ok ? 'text-emerald-300' : 'text-[#94A3B8]'}>{req.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <PasswordInput
          label="Confirm password"
          id="signup-confirm-password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Re-enter your password"
          error={
            errors.confirmPassword ??
            (confirmPassword.length > 0 && !passwordsMatch ? 'Passwords do not match.' : undefined)
          }
        />

        <div className="space-y-1.5">
          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#94A3B8]">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              aria-invalid={errors.terms ? true : undefined}
              aria-describedby={errors.terms ? 'signup-terms-error' : undefined}
              className="mt-0.5 h-4 w-4 flex-shrink-0 rounded border-slate-600/60 bg-[#0E1422] accent-[#8B5CF6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/60"
            />
            <span>
              I agree to the{' '}
              <Link href="/terms" className="font-medium text-[#A78BFA] hover:text-[#F8FAFC]">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="font-medium text-[#A78BFA] hover:text-[#F8FAFC]">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.terms && (
            <p id="signup-terms-error" role="alert" className="text-xs text-rose-400">
              {errors.terms}
            </p>
          )}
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
              Creating account…
            </>
          ) : (
            <>
              Create my account
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[#94A3B8]">
        Already have an account?{' '}
        <Link href="/login" className="font-medium text-[#A78BFA] transition-colors hover:text-[#F8FAFC]">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}