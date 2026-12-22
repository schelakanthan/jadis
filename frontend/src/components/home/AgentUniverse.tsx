'use client';

import Link from 'next/link';
import {
  GraduationCap,
  Home as HomeIcon,
  Briefcase,
  ShieldCheck,
  Languages,
  Compass,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';

interface Agent {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  path: string;
  available: boolean;
  atmosphere: string;   // tailwind gradient classes for the visual well
  glow: string;         // glow color
}

/**
 * `available: true`  -> renders a Link to the route
 * `available: false` -> renders a "Coming Soon" badge, no link
 *
 * Adjust `available` and `path` values to match what is actually
 * implemented in your dashboard. The routes below mirror the
 * structure referenced in your brief (/dashboard/*).
 */
const AGENTS: Agent[] = [
  {
    id: 'university',
    name: 'University & Admissions',
    tagline: 'Find your programme',
    description:
      'Discover universities, find suitable programmes and navigate your admission journey in Germany.',
    icon: GraduationCap,
    path: '/dashboard/universities',
    available: true,
    atmosphere: 'from-[#10243B] via-[#1E3A5F] to-[#050914]',
    glow: 'bg-[#A5D8F3]/30',
  },
  {
    id: 'housing',
    name: 'Housing',
    tagline: 'Secure your home',
    description:
      'Find accommodation, manage rental applications and make Germany feel like home.',
    icon: HomeIcon,
    path: '/dashboard/housing',
    available: true,
    atmosphere: 'from-[#1A2A1F] via-[#2A3F2E] to-[#050914]',
    glow: 'bg-amber-300/25',
  },
  {
    id: 'jobs',
    name: 'Jobs & Employment',
    tagline: 'Launch your career',
    description:
      'Discover career opportunities, prepare applications and build your professional future.',
    icon: Briefcase,
    path: '/dashboard/jobs',
    available: true,
    atmosphere: 'from-[#0F1F33] via-[#1D3557] to-[#050914]',
    glow: 'bg-[#67E8F9]/25',
  },
  {
    id: 'immigration',
    name: 'Immigration & Germany Guide',
    tagline: 'Navigate bureaucracy',
    description:
      'Understand German administrative processes, immigration procedures and important documents.',
    icon: ShieldCheck,
    path: '/dashboard/immigration',
    available: false,
    atmosphere: 'from-[#1E1B33] via-[#2E2A52] to-[#050914]',
    glow: 'bg-[#8B5CF6]/30',
  },
  {
    id: 'german',
    name: 'German Language & Integration',
    tagline: 'Speak with confidence',
    description:
      'Learn German, improve communication and become confident in everyday life.',
    icon: Languages,
    path: '/dashboard/german',
    available: false,
    atmosphere: 'from-[#2A231A] via-[#3E3324] to-[#050914]',
    glow: 'bg-amber-400/25',
  },
  {
    id: 'student-life',
    name: 'Student Life & Career',
    tagline: 'Grow beyond studies',
    description:
      'Manage student life, develop your skills and plan your long-term future.',
    icon: Compass,
    path: '/dashboard/student-life',
    available: false,
    atmosphere: 'from-[#1A1F33] via-[#2A2F52] to-[#050914]',
    glow: 'bg-[#8B5CF6]/25',
  },
];

function AgentCard({ agent }: { agent: Agent }) {
  const Inner = (
    <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#0A1221] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#A5D8F3]/40 hover:shadow-2xl hover:shadow-[#8B5CF6]/20">
      {/* Atmospheric well */}
      <div className={`relative h-36 w-full overflow-hidden bg-gradient-to-br ${agent.atmosphere}`}>
        {/* glow orb */}
        <div className={`absolute -right-10 -top-10 h-36 w-36 rounded-full ${agent.glow} blur-3xl`} aria-hidden="true" />
        {/* fine stars */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,_rgba(255,255,255,0.9)_0.5px,_transparent_1px),radial-gradient(circle_at_70%_60%,_rgba(255,255,255,0.7)_0.5px,_transparent_1px),radial-gradient(circle_at_40%_80%,_rgba(255,255,255,0.6)_0.5px,_transparent_1px)] bg-[length:120px_120px,90px_90px,140px_140px] opacity-40"
        />
        {/* snow drift */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F8FAFC]/15 to-transparent"
        />
        {/* Icon badge */}
        <div className="absolute bottom-4 left-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-[#050914]/70 text-[#DDE8F0] backdrop-blur-md">
          <agent.icon className="h-5 w-5" />
        </div>
      </div>

      <div className="p-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A5D8F3]">{agent.tagline}</p>
        <h3 className="mt-1.5 text-lg font-semibold text-[#F8FAFC]">{agent.name}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#B8C7D9]">{agent.description}</p>

        <div className="mt-6">
          {agent.available ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A5D8F3] transition-colors group-hover:text-[#F8FAFC]">
              Explore
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-[#DDE8F0]">
              Coming Soon
            </span>
          )}
        </div>
      </div>
    </div>
  );

  if (agent.available) {
    return (
      <Link href={agent.path} className="group block h-full" aria-label={`Open ${agent.name} agent`}>
        {Inner}
      </Link>
    );
  }
  return <div className="group block h-full cursor-not-allowed opacity-90">{Inner}</div>;
}

export default function AgentUniverse() {
  return (
    <section id="agents" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#A5D8F3]/25 bg-[#0A1221]/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#A5D8F3]">
            The JADIS Universe
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
            One Journey. Six Intelligent Guides.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B8C7D9]">
            Six specialised agents, each with its own atmosphere and expertise — forming a single, coherent ecosystem
            for your life in Germany.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AGENTS.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </div>
    </section>
  );
}