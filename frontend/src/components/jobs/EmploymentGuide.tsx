'use client';

import { AlertTriangle } from 'lucide-react';
import { EMPLOYMENT_GUIDE } from '../../lib/jobs/mock-data';

export default function EmploymentGuide() {
  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">German employment regulations guide</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            General information for international students. Not personal legal advice.
          </p>
        </div>
        <span className="rounded-full border border-slate-700/40 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#94A3B8]">
          Guide
        </span>
      </div>

      <ul className="mt-5 space-y-3">
        {EMPLOYMENT_GUIDE.map((entry) => {
          const Icon = entry.icon;
          return (
            <li
              key={entry.id}
              className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-[#A78BFA]">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">{entry.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">{entry.summary}</p>
                  <ul className="mt-2 space-y-1 text-xs text-[#94A3B8]">
                    {entry.details.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#A78BFA]" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  {entry.warning && (
                    <p className="mt-2 flex items-start gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-[11px] text-amber-200">
                      <AlertTriangle className="mt-0.5 h-3 w-3 flex-shrink-0" />
                      <span>{entry.warning}</span>
                    </p>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 text-[11px] text-[#64748B]">
        Rules depend on nationality, residence status, contract type, and current law. Always check your
        residence permit and supplementary sheet, and consult the responsible immigration authority
        (Ausländerbehörde) when needed. This is general information, not personal legal advice.
      </p>
    </section>
  );
}