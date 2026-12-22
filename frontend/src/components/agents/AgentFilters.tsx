'use client';

import { Sliders, RotateCw, X } from 'lucide-react';
import type { AgentAvailability, AgentCategory } from '../../types/agents';
import { AGENT_CATEGORIES } from '../../lib/agents/mock-data';

interface AgentFiltersProps {
  category: AgentCategory | 'all';
  availability: AgentAvailability | 'all';
  resultCount: number;
  onChangeCategory: (c: AgentCategory | 'all') => void;
  onChangeAvailability: (a: AgentAvailability | 'all') => void;
  onReset: () => void;
}

const AVAILABILITY_OPTIONS: { value: AgentAvailability | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'available', label: 'Available' },
  { value: 'coming_soon', label: 'Coming soon' },
];

export default function AgentFilters({
  category,
  availability,
  resultCount,
  onChangeCategory,
  onChangeAvailability,
  onReset,
}: AgentFiltersProps) {
  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-[#A78BFA]" />
          <h2 className="text-sm font-semibold text-[#F8FAFC]">Filter agents</h2>
          <span className="rounded-full border border-slate-700/40 px-2 py-0.5 text-[10px] text-[#94A3B8]">
            {resultCount} result{resultCount === 1 ? '' : 's'}
          </span>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-1.5 text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
        >
          <RotateCw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onChangeCategory('all')}
          className={`rounded-full border px-3 py-1 text-xs transition-colors ${
            category === 'all'
              ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-[#F8FAFC]'
              : 'border-slate-700/40 bg-[#0E1422] text-[#94A3B8] hover:border-violet-500/40 hover:text-[#F8FAFC]'
          }`}
        >
          All categories
        </button>
        {AGENT_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => onChangeCategory(c)}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              category === c
                ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-[#F8FAFC]'
                : 'border-slate-700/40 bg-[#0E1422] text-[#94A3B8] hover:border-violet-500/40 hover:text-[#F8FAFC]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {AVAILABILITY_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChangeAvailability(opt.value)}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              availability === opt.value
                ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-[#F8FAFC]'
                : 'border-slate-700/40 bg-[#0E1422] text-[#94A3B8] hover:border-violet-500/40 hover:text-[#F8FAFC]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {(category !== 'all' || availability !== 'all') && (
        <div className="mt-3 flex flex-wrap gap-2">
          {category !== 'all' && (
            <button
              type="button"
              onClick={() => onChangeCategory('all')}
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs text-[#A78BFA] transition-colors hover:border-violet-500/60"
            >
              Category: {category}
              <X className="h-3 w-3" />
            </button>
          )}
          {availability !== 'all' && (
            <button
              type="button"
              onClick={() => onChangeAvailability('all')}
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs text-[#A78BFA] transition-colors hover:border-violet-500/60"
            >
              Availability: {availability === 'available' ? 'Available' : 'Coming soon'}
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}