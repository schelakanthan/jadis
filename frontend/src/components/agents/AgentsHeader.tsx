'use client';

import { Sparkles, Search } from 'lucide-react';

interface AgentsHeaderProps {
  totalAgents: number;
  availableAgents: number;
  onExplore: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export default function AgentsHeader({
  totalAgents,
  availableAgents,
  onExplore,
  searchQuery,
  onSearchChange,
}: AgentsHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
            AI Agents
          </h1>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-[11px] font-medium text-[#A78BFA]">
            <Sparkles className="h-3 w-3" />
            {availableAgents} of {totalAgents} available
          </span>
          <span className="rounded-full border border-slate-700/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#94A3B8]">
            Demo data
          </span>
        </div>
        <p className="mt-2 text-sm text-[#94A3B8]">
          Your intelligent team for navigating student life and building your future in Germany.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 self-start">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search agents…"
            aria-label="Search agents"
            className="w-56 rounded-lg border border-slate-700/40 bg-[#0E1422] py-2 pl-9 pr-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition-colors focus:border-violet-500/60"
          />
        </div>
        <button
          type="button"
          onClick={onExplore}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-3.5 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition-all hover:brightness-110"
        >
          <Sparkles className="h-4 w-4" />
          Explore Agents
        </button>
      </div>
    </header>
  );
}