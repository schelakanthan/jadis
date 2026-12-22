'use client';

import Link from 'next/link';

function JadLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="jadis-footer-logo-v2" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A5D8F3" />
          <stop offset="0.55" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#67E8F9" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" stroke="url(#jadis-footer-logo-v2)" strokeWidth="1.5" />
      <path d="M20.5 9.5C18 9.5 16 11.5 16 14v6.5c0 1.1-.9 2-2 2s-2-.9-2-2" stroke="url(#jadis-footer-logo-v2)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20.5" cy="9.5" r="1.5" fill="#67E8F9" />
    </svg>
  );
}

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'AI Agents', href: '#agents' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/10 bg-[#02060F]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <JadLogo />
              <span className="text-lg font-semibold tracking-[0.18em] text-[#F8FAFC]">JADIS</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#B8C7D9]">
              An intelligent ecosystem helping international students navigate their journey in Germany.
            </p>
            <p className="mt-3 text-xs text-[#6B7A8F]">
              Journey Assistance &amp; Digital Intelligence System
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer" className="md:col-span-2">
            <div className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-3">
              {LINKS.map((l) =>
                l.href.startsWith('#') ? (
                  <a key={l.label} href={l.href} className="text-sm text-[#B8C7D9] transition-colors hover:text-[#F8FAFC]">
                    {l.label}
                  </a>
                ) : (
                  <Link key={l.label} href={l.href} className="text-sm text-[#B8C7D9] transition-colors hover:text-[#F8FAFC]">
                    {l.label}
                  </Link>
                )
              )}
            </div>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#6B7A8F]">© {year} JADIS. All rights reserved.</p>
          <p className="text-xs text-[#6B7A8F]">Original winter-fantasy visual identity.</p>
        </div>
      </div>
    </footer>
  );
}