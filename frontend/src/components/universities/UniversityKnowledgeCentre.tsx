'use client';

import { BookOpen } from 'lucide-react';
import { KNOWLEDGE_CARDS } from '../../lib/universities/mock-data';

export default function UniversityKnowledgeCentre() {
  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-[#A78BFA]" />
          <div>
            <h2 className="text-lg font-semibold text-[#F8FAFC]">German university knowledge centre</h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Quick, concise explanations for international students.
            </p>
          </div>
        </div>
      </div>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {KNOWLEDGE_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <li
              key={card.id}
              className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10 text-[#A78BFA]">
                <Icon className="h-4 w-4" />
              </span>
              <h3 className="mt-3 text-sm font-semibold text-[#F8FAFC]">{card.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                {card.shortExplanation}
              </p>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 text-[11px] text-[#64748B]">
        General information only — not legal or admissions advice. Always verify on the official
        university website.
      </p>
    </section>
  );
}