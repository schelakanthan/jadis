'use client';

import {
  FileWarning,
  Home as HomeIcon,
  Languages,
  Briefcase,
  ShieldAlert,
  Landmark,
  Sparkles,
} from 'lucide-react';

const PROBLEMS = [
  { icon: FileWarning, title: 'University applications', text: 'Deadlines, documents and programme requirements spread across dozens of portals.' },
  { icon: HomeIcon, title: 'Accommodation searches', text: 'Fast-moving listings, unfamiliar contracts and landlords who expect German.' },
  { icon: Languages, title: 'Language barriers', text: 'Everyday life in German — from the bakery to the Bürgeramt.' },
  { icon: Briefcase, title: 'Job search challenges', text: 'Werkstudent roles, CV conventions and interview norms that differ from home.' },
  { icon: ShieldAlert, title: 'Immigration paperwork', text: 'Residence permits, Anmeldung, insurance — a maze of dependencies.' },
  { icon: Landmark, title: 'Unfamiliar bureaucracy', text: 'Processes that assume prior knowledge most newcomers do not have.' },
];

export default function JourneySection() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-28">
      {/* subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,_rgba(139,92,246,0.12)_0%,_transparent_70%)] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#A5D8F3]/25 bg-[#0A1221]/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#A5D8F3]">
            The JADIS Experience
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
            More Than an Assistant.
            <br />
            <span className="brand-shimmer">Your Intelligent Journey.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B8C7D9]">
            Moving to a new country is rarely one task. It is a web of interlocking journeys — and most tools treat them
            in isolation. JADIS brings them together.
          </p>
        </div>

        {/* Split */}
        <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Left: the problems */}
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#A5D8F3]">
              What international students face
            </p>
            <ul className="space-y-3">
              {PROBLEMS.map((p) => (
                <li
                  key={p.title}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0A1221]/70 p-4 transition-colors hover:border-white/20"
                >
                  <span className="mt-0.5 inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-white/5 text-[#A5D8F3]">
                    <p.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#F8FAFC]">{p.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#B8C7D9]">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: the illuminated solution */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-[#8B5CF6]/20 via-transparent to-[#67E8F9]/20 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0A1221] via-[#10243B] to-[#050914] p-8 sm:p-10">
              {/* decorative stars */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,_rgba(255,255,255,0.8)_0.5px,_transparent_1px),radial-gradient(circle_at_80%_35%,_rgba(255,255,255,0.6)_0.5px,_transparent_1px),radial-gradient(circle_at_50%_75%,_rgba(255,255,255,0.7)_0.5px,_transparent_1px)] bg-[length:140px_140px,110px_110px,160px_160px] opacity-30"
              />
              <div className="relative">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#A5D8F3]/30 bg-[#8B5CF6]/20 text-[#A5D8F3] shadow-[0_0_30px_rgba(139,92,246,0.4)]">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold leading-tight text-[#F8FAFC]">
                  One ecosystem. One journey.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#B8C7D9]">
                  JADIS unites these fragmented journeys into a single intelligent platform. Instead of juggling six
                  different processes, you navigate one coherent path — with specialised agents that understand the
                  context of each other&rsquo;s work.
                </p>

                <ul className="mt-8 space-y-3">
                  {[
                    'Every agent understands where you are in your journey',
                    'A single dashboard reflects your real progress',
                    'Clear next steps, never a maze of unknown requirements',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#DDE8F0]">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#67E8F9] shadow-[0_0_8px_2px_rgba(103,232,249,0.6)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}