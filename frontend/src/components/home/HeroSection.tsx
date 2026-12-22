'use client';

import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import Snowfall from './Snowfall';

export default function HeroSection() {
  const { user } = useAuth();

  return (
    <section id="home" className="relative isolate min-h-[100svh] overflow-hidden">
      {/* ---------- Background layers ---------- */}

      {/* Base gradient: deep winter blue */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-[radial-gradient(ellipse_at_top,_#10243B_0%,_#0A1221_45%,_#050914_100%)]"
      />

      {/* Moonlight */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[-15%] -z-20 h-[70vh] w-[70vh] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(165,216,243,0.35)_0%,_rgba(165,216,243,0.08)_40%,_transparent_70%)] blur-2xl"
      />

      {/* Distant ice architecture glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-[18%] left-1/2 -z-20 h-40 w-[520px] -translate-x-1/2 rounded-[40%] bg-[radial-gradient(ellipse,_rgba(139,92,246,0.35)_0%,_rgba(103,232,249,0.12)_45%,_transparent_75%)] blur-2xl"
      />

      {/* Soft horizon mist (replaces flat tree triangles + gray snow strip) */}
      <div
        aria-hidden="true"
        className="mist-drift absolute inset-x-0 bottom-0 -z-20 h-[38vh] bg-[linear-gradient(to_top,_#050914_0%,_rgba(10,18,33,0.85)_35%,_rgba(16,36,59,0.25)_70%,_transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="mist-drift absolute inset-x-0 bottom-0 -z-10 h-[45vh] bg-gradient-to-t from-[#A5D8F3]/10 via-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="mist-drift absolute inset-x-0 bottom-0 -z-10 h-[30vh] bg-gradient-to-t from-[#8B5CF6]/10 to-transparent"
        style={{ animationDelay: '-12s' }}
      />

      {/* Aurora veil drifting behind the ice obelisk */}
      <div
        aria-hidden="true"
        className="aurora-drift absolute left-[6%] top-[28%] -z-20 h-[36vh] w-[46vw] opacity-70 blur-3xl"
        style={{
          background:
            'conic-gradient(from 210deg at 40% 50%, rgba(139,92,246,0) 0deg, rgba(139,92,246,0.35) 60deg, rgba(103,232,249,0.35) 140deg, rgba(165,216,243,0.15) 220deg, rgba(139,92,246,0) 360deg)',
        }}
      />

   
      {/* Vignette for text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(5,9,20,0.85)_100%)]"
      />

      {/* Snowfall overlay */}
      <Snowfall />

      {/* ---------- Content ---------- */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-4 pb-24 pt-32 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#A5D8F3]/25 bg-[#0A1221]/60 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A5D8F3] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#67E8F9] shadow-[0_0_8px_2px_rgba(103,232,249,0.7)]" />
          Journey Assistance &amp; Digital Intelligence System
        </span>

        {user && (
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#67E8F9]/25 bg-[#67E8F9]/10 px-4 py-1.5 text-sm text-[#A5D8F3]">
            Welcome back, {user.full_name || user.username}
          </div>
        )}

        <h1 className="mt-8 max-w-5xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#F8FAFC] sm:text-6xl lg:text-7xl">
          Your Journey.
          <br />
          <span className="brand-shimmer">Beyond the Ordinary.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B8C7D9] sm:text-lg">
          An intelligent world that guides your journey through Germany.
          <br className="hidden sm:block" />
          Meet <span className="font-semibold text-[#DDE8F0]">JADIS</span> — your personal AI ecosystem for studying,
          living and building your future in Germany.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/signup"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#67E8F9] px-8 py-3.5 text-sm font-semibold text-[#050914] shadow-[0_0_30px_rgba(139,92,246,0.45)] transition-all hover:shadow-[0_0_45px_rgba(139,92,246,0.65)] hover:brightness-110"
          >
            Explore JADIS
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <a
            href="#agents"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#A5D8F3]/30 bg-[#0A1221]/50 px-8 py-3.5 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-colors hover:border-[#A5D8F3]/60 hover:bg-[#10243B]/60"
          >
            Discover AI Agents
          </a>
        </div>
      </div>
    </section>
  );
}