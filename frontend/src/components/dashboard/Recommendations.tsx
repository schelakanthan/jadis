'use client';

import Link from 'next/link';
import { GraduationCap, Home as HomeIcon, Briefcase, FileText, ArrowRight } from 'lucide-react';
import type { Recommendation } from '../../types/dashboard';

interface RecommendationsProps {
  items: Recommendation[];
}

const CATEGORY_META = {
  university: { label: 'University', icon: GraduationCap, cls: 'text-[#A78BFA]' },
  housing: { label: 'Housing', icon: HomeIcon, cls: 'text-emerald-400' },
  job: { label: 'Job', icon: Briefcase, cls: 'text-sky-400' },
  admin: { label: 'Admin', icon: FileText, cls: 'text-amber-400' },
} as const;

export default function Recommendations({ items }: RecommendationsProps) {
  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">Recommendations</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Sample suggestions from your JADIS agents.
          </p>
        </div>
        <span className="rounded-full border border-slate-700/40 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#94A3B8]">
          Demo data
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((item) => {
          const meta = CATEGORY_META[item.category];
          const Icon = meta.icon;
          return (
            <article
              key={item.id}
              className="flex flex-col rounded-xl border border-slate-700/30 bg-[#0E1422] p-4"
            >
              <div className="flex items-center gap-2">
                <Icon className={`h-4 w-4 ${meta.cls}`} />
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#94A3B8]">
                  {meta.label}
                </span>
              </div>
              <h3 className="mt-2 text-sm font-semibold text-[#F8FAFC]">{item.title}</h3>
              <p className="mt-0.5 text-xs text-[#94A3B8]">{item.location}</p>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-[#94A3B8]">
                {item.description}
              </p>
              <Link
                href={item.actionHref}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#A78BFA] transition-colors hover:text-[#F8FAFC]"
              >
                {item.actionLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}