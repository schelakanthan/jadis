'use client';

import { Layers, Compass, FileCheck2, GraduationCap, ShieldCheck, Lock } from 'lucide-react';

const PRINCIPLES = [
  { icon: Layers, title: 'One platform for your journey', text: 'Every stage of moving to Germany, unified in a single intelligent ecosystem.' },
  { icon: Compass, title: 'Clear guidance', text: 'Next steps are surfaced explicitly — never hidden behind vague prompts.' },
  { icon: FileCheck2, title: 'Organised applications', text: 'Documents, deadlines and requirements kept in one structured place.' },
  { icon: GraduationCap, title: 'Student-focused assistance', text: 'Designed around the realities of international student life in Germany.' },
  { icon: ShieldCheck, title: 'Transparent information', text: 'Responses grounded in verifiable public information and clear sourcing.' },
  { icon: Lock, title: 'Privacy-conscious design', text: 'Your data and documents are treated with care and minimal collection.' },
];

export default function TrustSection() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#A5D8F3]/25 bg-[#0A1221]/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#A5D8F3]">
            Trust &amp; Transparency
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
            Built on clear principles.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B8C7D9]">
            JADIS is committed to honest guidance, transparent information and a design that respects your privacy.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <div
              key={p.title}
              className="group rounded-2xl border border-white/10 bg-[#0A1221]/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A5D8F3]/30 hover:bg-[#10243B]/50"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#A5D8F3] transition-colors group-hover:border-[#A5D8F3]/40">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-[#F8FAFC]">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B8C7D9]">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}