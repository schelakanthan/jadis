'use client';

import { Sparkles, Search, Plus } from 'lucide-react';

interface JobsHeaderProps {
  onSearchJobs: () => void;
  onCreateApplication: () => void;
}

export default function JobsHeader({ onSearchJobs, onCreateApplication }: JobsHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Jobs &amp; Employment Agent
          </h1>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-[11px] font-medium text-[#A78BFA]">
            <Sparkles className="h-3 w-3" />
            AI Career Assistant
          </span>
          <span className="rounded-full border border-slate-700/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#94A3B8]">
            Demo data
          </span>
        </div>
        <p className="mt-2 text-sm text-[#94A3B8]">
          Discover opportunities, build your career and work towards your future in Germany.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 self-start">
        <button
          type="button"
          onClick={onSearchJobs}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700/40 bg-[#0E1422] px-3.5 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-violet-500/40"
        >
          <Search className="h-4 w-4" />
          Search jobs
        </button>
        <button
          type="button"
          onClick={onCreateApplication}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-3.5 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition-all hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          Create application
        </button>
      </div>
    </header>
  );
}