'use client';

import { useState } from 'react';
import { Info } from 'lucide-react';

interface SocialLoginProps {
  /** Callback when the user clicks a provider button */
  onProviderClick?: (provider: 'google' | 'apple') => void;
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.43.34-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l3.66-2.84Z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
        fill="#EA4335"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M16.36 12.66c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.84.86-3.6 2.18-1.54 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.7.71 2.87.69 1.18-.02 1.93-1.08 2.66-2.14.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.3-3.52ZM14.1 5.9c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.3-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.22Z" />
    </svg>
  );
}

export default function SocialLogin({ onProviderClick }: SocialLoginProps) {
  const [notice, setNotice] = useState<string | null>(null);

  const handleClick = (provider: 'google' | 'apple') => {
    onProviderClick?.(provider);
    setNotice(
      `${provider === 'google' ? 'Google' : 'Apple'} sign-in is not available yet. It will be enabled once the authentication provider is configured.`
    );
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => handleClick('google')}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700/40 bg-[#0E1422] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-violet-500/40 hover:bg-[#111827] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/60"
        >
          <GoogleIcon />
          Google
        </button>

        <button
          type="button"
          onClick={() => handleClick('apple')}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700/40 bg-[#0E1422] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-violet-500/40 hover:bg-[#111827] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/60"
        >
          <AppleIcon />
          Apple
        </button>
      </div>

      {notice && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs text-amber-200"
        >
          <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-slate-700/40" />
        <span className="text-xs text-[#94A3B8]">or continue with email</span>
        <span className="h-px flex-1 bg-slate-700/40" />
      </div>
    </div>
  );
}