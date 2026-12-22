'use client';

import Link from 'next/link';

export default function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-36">
      {/* Background layers */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-[radial-gradient(ellipse_at_bottom,_#10243B_0%,_#0A1221_50%,_#050914_100%)]"
      />

      {/* Moon */}
      <div
        aria-hidden="true"
        className="absolute right-[15%] top-[12%] -z-20 h-28 w-28 rounded-full bg-[radial-gradient(circle,_rgba(248,250,252,0.95)_0%,_rgba(165,216,243,0.5)_45%,_transparent_75%)] blur-[1px]"
      />

      {/* Mountain horizon + castle silhouette */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 -z-20 h-[42vh] w-full"
      >
        <defs>
          <linearGradient id="mtn-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10243B" />
            <stop offset="100%" stopColor="#050914" />
          </linearGradient>
          <linearGradient id="mtn-snow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DDE8F0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#5A6F8A" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="castle-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD68C" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* far mountains */}
        <path
          d="M0,220 C120,160 240,200 360,150 C480,100 600,170 720,130 C840,90 960,160 1080,120 C1200,80 1320,150 1440,130 L1440,360 L0,360 Z"
          fill="url(#mtn-back)"
        />
        {/* near snow slope */}
        <path
          d="M0,290 C200,250 340,300 540,275 C740,250 900,300 1100,280 C1280,262 1380,285 1440,278 L1440,360 L0,360 Z"
          fill="url(#mtn-snow)"
          opacity="0.85"
        />

        {/* distant castle-like architecture on the ridge */}
        <g transform="translate(1040,148)">
          <rect x="0" y="20" width="120" height="60" fill="#0A1221" opacity="0.95" />
          <rect x="10" y="0" width="18" height="90" fill="#0A1221" />
          <rect x="92" y="0" width="18" height="90" fill="#0A1221" />
          <rect x="48" y="-14" width="24" height="70" fill="#0A1221" />
          <polygon points="0,20 9,4 18,20" fill="#0A1221" />
          <polygon points="92,20 101,4 110,20" fill="#0A1221" />
          <polygon points="48,-14 60,-30 72,-14" fill="#0A1221" />
          {/* glowing windows */}
          <rect x="24" y="38" width="8" height="12" fill="url(#castle-glow)" />
          <rect x="44" y="38" width="8" height="12" fill="url(#castle-glow)" />
          <rect x="66" y="38" width="8" height="12" fill="url(#castle-glow)" />
          <rect x="88" y="38" width="8" height="12" fill="url(#castle-glow)" />
        </g>
      </svg>

      {/* Mist */}
      <div aria-hidden="true" className="mist-drift absolute inset-x-0 bottom-0 -z-10 h-[30vh] bg-gradient-to-t from-[#A5D8F3]/10 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
          Your Next Chapter
          <br />
          <span className="brand-shimmer">Begins Here.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#B8C7D9] sm:text-lg">
          Discover a smarter way to study, live and build your future in Germany.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#67E8F9] px-8 py-3.5 text-sm font-semibold text-[#050914] shadow-[0_0_30px_rgba(139,92,246,0.45)] transition-all hover:shadow-[0_0_45px_rgba(139,92,246,0.65)] hover:brightness-110"
          >
            Start Your Journey
            <span aria-hidden="true">→</span>
          </Link>
          <a
            href="#agents"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#A5D8F3]/30 bg-[#0A1221]/50 px-8 py-3.5 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-colors hover:border-[#A5D8F3]/60 hover:bg-[#10243B]/60"
          >
            Explore the Agents
          </a>
        </div>
      </div>
    </section>
  );
}