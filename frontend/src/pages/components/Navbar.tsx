'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { createClient } from '@/lib/supabase/client';
import type { AuthChangeEvent, Session } from '@supabase/supabase-js';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'AI Agents', href: '#agents' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

function JadLogo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="jadis-logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A5D8F3" />
          <stop offset="0.55" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#67E8F9" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" stroke="url(#jadis-logo-grad)" strokeWidth="1.5" />
      <path d="M20.5 9.5C18 9.5 16 11.5 16 14v6.5c0 1.1-.9 2-2 2s-2-.9-2-2" stroke="url(#jadis-logo-grad)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20.5" cy="9.5" r="1.5" fill="#67E8F9" />
    </svg>
  );
}

export default function Navbar() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Read Supabase session on mount
  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getSession().then(({ data }: { data: { session: Session | null } }) => {
      setEmail(data.session?.user?.email ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event: AuthChangeEvent, session: Session | null) => {
        setEmail(session?.user?.email ?? null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/10 bg-[#050914]/80 backdrop-blur-xl shadow-lg shadow-black/30'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="JADIS home">
          <JadLogo />
          <span className="text-lg font-semibold tracking-[0.18em] text-[#F8FAFC]">JADIS</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm text-[#B8C7D9] transition-colors hover:bg-white/5 hover:text-[#F8FAFC]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {email ? (
            <>
              <Link
                href="/dashboard"
                className="rounded-full border border-white/15 px-4 py-2 text-sm text-[#DDE8F0] transition-colors hover:border-[#A5D8F3]/50 hover:text-white"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-white/15 px-4 py-2 text-sm text-[#DDE8F0] transition-colors hover:border-rose-400/50 hover:text-rose-300"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full border border-white/15 px-4 py-2 text-sm text-[#DDE8F0] transition-colors hover:border-[#A5D8F3]/50 hover:text-white"
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#67E8F9] px-5 py-2 text-sm font-semibold text-[#050914] shadow-lg shadow-[#8B5CF6]/25 transition-all hover:brightness-110"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#F8FAFC] lg:hidden"
        >
          <span className="sr-only">Menu</span>
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#050914]/95 backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm text-[#DDE8F0] transition-colors hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2 pt-3">
              {email ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setOpen(false)}
                    className="rounded-lg border border-white/15 px-4 py-2.5 text-center text-sm text-[#DDE8F0]"
                  >
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={() => { setOpen(false); handleLogout(); }}
                    className="rounded-lg border border-rose-400/30 px-4 py-2.5 text-center text-sm text-rose-300"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="rounded-lg border border-white/15 px-4 py-2.5 text-center text-sm text-[#DDE8F0]"
                  >
                    Log In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setOpen(false)}
                    className="rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#67E8F9] px-4 py-2.5 text-center text-sm font-semibold text-[#050914]"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}