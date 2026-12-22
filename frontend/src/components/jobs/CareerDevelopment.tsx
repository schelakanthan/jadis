'use client';

import { useState } from 'react';
import { Compass, Lightbulb, Folder, Users } from 'lucide-react';
import { CAREER_ROADMAPS } from '../../lib/jobs/mock-data';

export default function CareerDevelopment() {
  const [selectedId, setSelectedId] = useState(CAREER_ROADMAPS[0]?.id ?? '');
  const selected = CAREER_ROADMAPS.find((r) => r.id === selectedId);

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center gap-2">
        <Compass className="h-4 w-4 text-[#A78BFA]" />
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">Career development centre</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Example learning roadmaps for common career paths. Demo content only.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
            Choose a career goal
          </p>
          <ul className="space-y-1.5">
            {CAREER_ROADMAPS.map((r) => (
              <li key={r.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(r.id)}
                  className={`w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                    selectedId === r.id
                      ? 'bg-[#8B5CF6]/15 text-[#A78BFA]'
                      : 'text-[#94A3B8] hover:bg-slate-800/40 hover:text-[#F8FAFC]'
                  }`}
                >
                  <span className="block font-medium">{r.title}</span>
                  <span className="mt-0.5 block text-xs">{r.durationMonths} months (demo)</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          {selected && (
            <>
              <div className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
                <h3 className="text-sm font-semibold text-[#F8FAFC]">{selected.title}</h3>
                <p className="mt-1 text-xs text-[#94A3B8]">{selected.description}</p>
                <p className="mt-2 text-[11px] text-[#64748B]">
                  Example roadmap — {selected.durationMonths} months (demo timeline)
                </p>
              </div>

              <ol className="mt-4 space-y-2">
                {selected.steps.map((step, i) => (
                  <li
                    key={step.title}
                    className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-3"
                  >
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-violet-500/40 text-xs font-semibold text-[#A78BFA]">
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#F8FAFC]">{step.title}</p>
                        <p className="mt-0.5 text-xs text-[#94A3B8]">{step.description}</p>
                        <p className="mt-1 text-[11px] text-[#A78BFA]">Focus: {step.focus}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                    <Lightbulb className="h-3.5 w-3.5" /> Recommended skills
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {selected.recommendedSkills.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-slate-700/40 bg-[#111827] px-2 py-0.5 text-[11px] text-[#F8FAFC]"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                    <Folder className="h-3.5 w-3.5" /> Portfolio ideas
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-[#94A3B8]">
                    {selected.portfolioIdeas.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <p className="mt-4 text-[11px] text-[#64748B]">
        Roadmaps are demo learning suggestions only — not guaranteed career outcomes.
      </p>
    </section>
  );
}