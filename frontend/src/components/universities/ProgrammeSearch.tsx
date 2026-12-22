'use client';

import { useState } from 'react';
import { Search, X, RotateCw, Sliders } from 'lucide-react';
import type { StudyProgramme, SubjectCategory } from '../../types/university';
import { SUBJECT_CATEGORIES } from '../../lib/universities/mock-data';

export interface ProgrammeFilters {
  query: string;
  degreeLevel: 'any' | 'bachelor' | 'master';
  universityType: 'any' | 'public' | 'private';
  language: 'any' | 'english' | 'german' | 'both';
  maxTuition: number | null;
  semester: 'any' | 'winter' | 'summer';
  admission: 'any' | 'open' | 'restricted';
  subject: SubjectCategory | 'any';
}

export const DEFAULT_PROGRAMME_FILTERS: ProgrammeFilters = {
  query: '',
  degreeLevel: 'any',
  universityType: 'any',
  language: 'any',
  maxTuition: null,
  semester: 'any',
  admission: 'any',
  subject: 'any',
};

interface ProgrammeSearchProps {
  filters: ProgrammeFilters;
  resultCount: number;
  onChange: (filters: ProgrammeFilters) => void;
  onReset: () => void;
}

export default function ProgrammeSearch({
  filters,
  resultCount,
  onChange,
  onReset,
}: ProgrammeSearchProps) {
  const [expanded, setExpanded] = useState(false);

  const set = <K extends keyof ProgrammeFilters>(key: K, value: ProgrammeFilters[K]) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-[#A78BFA]" />
          <h2 className="text-sm font-semibold text-[#F8FAFC]">Programme discovery</h2>
          <span className="rounded-full border border-slate-700/40 px-2 py-0.5 text-[10px] text-[#94A3B8]">
            {resultCount} result{resultCount === 1 ? '' : 's'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-1.5 text-sm text-[#F8FAFC] transition-colors hover:border-violet-500/40"
          >
            {expanded ? 'Hide filters' : 'Show filters'}
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-1.5 text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <RotateCw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Search bar */}
      <div className="relative mt-4">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
        <input
          type="text"
          value={filters.query}
          onChange={(e) => set('query', e.target.value)}
          placeholder="Search university, programme, city or subject…"
          aria-label="Search programmes"
          className="w-full rounded-lg border border-slate-700/40 bg-[#0E1422] py-2.5 pl-10 pr-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition-colors focus:border-violet-500/60"
        />
        {filters.query && (
          <button
            type="button"
            onClick={() => set('query', '')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F8FAFC]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Expanded filters */}
      {expanded && (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="block text-xs font-medium text-[#94A3B8]">Degree</label>
            <select
              value={filters.degreeLevel}
              onChange={(e) => set('degreeLevel', e.target.value as ProgrammeFilters['degreeLevel'])}
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            >
              <option value="any">Any</option>
              <option value="bachelor">Bachelor</option>
              <option value="master">Master</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#94A3B8]">University type</label>
            <select
              value={filters.universityType}
              onChange={(e) => set('universityType', e.target.value as ProgrammeFilters['universityType'])}
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            >
              <option value="any">Any</option>
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#94A3B8]">Language</label>
            <select
              value={filters.language}
              onChange={(e) => set('language', e.target.value as ProgrammeFilters['language'])}
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            >
              <option value="any">Any</option>
              <option value="english">English</option>
              <option value="german">German</option>
              <option value="both">Both</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#94A3B8]">Max tuition (€/semester)</label>
            <input
              type="number"
              min={0}
              value={filters.maxTuition ?? ''}
              onChange={(e) => set('maxTuition', e.target.value ? Number(e.target.value) : null)}
              placeholder="0"
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#94A3B8]">Start semester</label>
            <select
              value={filters.semester}
              onChange={(e) => set('semester', e.target.value as ProgrammeFilters['semester'])}
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            >
              <option value="any">Any</option>
              <option value="winter">Winter</option>
              <option value="summer">Summer</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#94A3B8]">Admission</label>
            <select
              value={filters.admission}
              onChange={(e) => set('admission', e.target.value as ProgrammeFilters['admission'])}
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            >
              <option value="any">Any</option>
              <option value="open">Open (zulassungsfrei)</option>
              <option value="restricted">Restricted (NC)</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[#94A3B8]">Subject area</label>
            <select
              value={filters.subject}
              onChange={(e) =>
                set('subject', e.target.value as SubjectCategory | 'any')
              }
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            >
              <option value="any">Any</option>
              {SUBJECT_CATEGORIES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </section>
  );
}