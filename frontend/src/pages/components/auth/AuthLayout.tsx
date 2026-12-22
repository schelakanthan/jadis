'use client';

import Link from 'next/link';
import { ArrowLeft, type LucideIcon } from 'lucide-react';
import AuthLogo from './AuthLogo';

interface ValueProp {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface AuthLayoutProps {
  children: React.ReactNode;
  /** Left-panel headline */
  headline: string;
  /** Left-panel supporting text */
  description: string;
  /** Left-panel value props (login only) */
  valueProps?: ValueProp[];
  /** Show the back-to-home link (top-left of the form panel) */
  showBackLink?: boolean;
}

/* Subtle abstract AI-network illustration (pure SVG, no assets) */
function NetworkIllustration() {
  return (
    <svg
      viewBox="0 0 400 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-md"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="auth-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="auth-line" x1="0" y1="0" x2="400" y2="260" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity="0.5" />
          <stop offset="1" stopColor="#6366F1" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      {/* glow */}
      <circle cx="200" cy="130" r="150" fill="url(#auth-glow)" />

      {/* connecting lines */}
      <g stroke="url(#auth-line)" strokeWidth="1">
        <line x1="70" y1="80" x2="200" y2="130" />
        <line x1="330" y1="60" x2="200" y2="130" />
        <line x1="120" y1="210" x2="200" y2="130" />
        <line x1="300" y1="200" x2="200" y2="130" />
        <line x1="200" y1="130" x2="200" y2="30" />
        <line x1="200" y1="130" x2="200" y2="235" />
        <line x1="70" y1="80" x2="120" y2="210" />
        <line x1="330" y1="60" x2="300" y2="200" />
      </g>

      {/* nodes */}
      <g>
        <circle cx="200" cy="130" r="14" fill="#111827" stroke="#8B5CF6" strokeWidth="2" />
        <circle cx="200" cy="130" r="5" fill="#A78BFA" />

        {[
          { cx: 70, cy: 80, r: 6 },
          { cx: 330, cy: 60, r: 6 },
          { cx: 120, cy: 210, r: 6 },
          { cx: 300, cy: 200, r: 6 },
          { cx: 200, cy: 30, r: 5 },
          { cx: 200, cy: 235, r: 5 },
        ].map((n, i) => (
          <circle key={i} cx={n.cx} cy={n.cy} r={n.r} fill="#6366F1" opacity="0.85" />
        ))}
      </g>
    </svg>
  );
}

export default function AuthLayout({
  children,
  headline,
  description,
  valueProps,
  showBackLink = true,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-[#080B14] text-[#F8FAFC] antialiased selection:bg-[#8B5CF6]/30 selection:text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl">
        {/* ───────── Left panel (desktop only) ───────── */}
        <aside className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-slate-700/30 bg-[#0E1422] p-10 lg:flex xl:p-14">
          {/* ambient glow */}
          <div
            className="pointer-events-none absolute -left-24 top-1/3 h-[420px] w-[420px] rounded-full bg-[#8B5CF6]/15 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-0 h-[320px] w-[320px] rounded-full bg-[#6366F1]/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative">
            <AuthLogo showTagline />
          </div>

          <div className="relative my-8">
            <h1 className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-[#F8FAFC] xl:text-4xl">
              {headline}
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#94A3B8]">{description}</p>

            <div className="mt-10">
              <NetworkIllustration />
            </div>
          </div>

          {valueProps && valueProps.length > 0 && (
            <ul className="relative space-y-4">
              {valueProps.map((vp) => {
                const Icon = vp.icon;
                return (
                  <li key={vp.title} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#8B5CF6]/20 to-[#6366F1]/20 text-[#A78BFA]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-[#F8FAFC]">{vp.title}</span>
                      <span className="block text-xs text-[#94A3B8]">{vp.description}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>

        {/* ───────── Right panel (form) ───────── */}
        <main className="relative flex w-full flex-col lg:w-1/2">
          {/* ambient glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#8B5CF6]/10 to-transparent blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-1 flex-col px-4 py-6 sm:px-8 lg:px-12 xl:px-16">
            {/* Top bar */}
            <div className="flex items-center justify-between">
              {showBackLink ? (
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to homepage
                </Link>
              ) : (
                <span />
              )}

              {/* Mobile logo */}
              <span className="lg:hidden">
                <AuthLogo />
              </span>
            </div>

            {/* Card */}
            <div className="flex flex-1 items-center justify-center py-8">
              <div className="w-full max-w-md">{children}</div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}