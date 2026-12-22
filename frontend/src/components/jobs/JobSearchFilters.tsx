'use client';

import { useState } from 'react';
import { Search, X, RotateCw, Sliders } from 'lucide-react';
import type { EmploymentType, WorkArrangement } from '../../types/jobs';

export interface JobFilterState {
  query: string;
  employmentTypes: EmploymentType[];
  workArrangements: WorkArrangement[];
  language: 'any' | 'english' | 'german' | 'both' | 'no_german_required';
  salaryMin: number | null;
  salaryMax: number | null;
  weeklyHoursMin: number | null;
  weeklyHoursMax: number | null;
  contractDuration: 'any' | 'short' | 'medium' | 'long';
  startDate: string;
  location: string;
  noGermanRequired: boolean;
}

export const DEFAULT_JOB_FILTERS: JobFilterState = {
  query: '',
  employmentTypes: [],
  workArrangements: [],
  language: 'any',
  salaryMin: null,
  salaryMax: null,
  weeklyHoursMin: null,
  weeklyHoursMax: null,
  contractDuration: 'any',
  startDate: '',
  location: '',
  noGermanRequired: false,
};

interface JobSearchFiltersProps {
  filters: JobFilterState;
  resultCount: number;
  onChange: (filters: JobFilterState) => void;
  onReset: () => void;
}

const EMPLOYMENT_TYPES: { value: EmploymentType; label: string }[] = [
  { value: 'werkstudent', label: 'Werkstudent' },
  { value: 'internship', label: 'Internship (Praktikum)' },
  { value: 'minijob', label: 'Minijob' },
  { value: 'part_time', label: 'Part-time' },
  { value: 'full_time', label: 'Full-time' },
  { value: 'graduate', label: 'Graduate / Entry-level' },
];

const WORK_ARRANGEMENTS: { value: WorkArrangement; label: string }[] = [
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'on_site', label: 'On-site' },
];

function buildChips(filters: JobFilterState): { label: string; clear: () => void }[] {
  const chips: { label: string; clear: () => void }[] = [];
  const clear = (partial: Partial<JobFilterState>) => () => {
    // Caller passes onChange; we only return the clear fn signature below
  };
  // Chips are rendered with clear callbacks built in the component
  return chips;
}

export default function JobSearchFilters({
  filters,
  resultCount,
  onChange,
  onReset,
}: JobSearchFiltersProps) {
  const [expanded, setExpanded] = useState(false);

  const set = <K extends keyof JobFilterState>(key: K, value: JobFilterState[K]) => {
    onChange({ ...filters, [key]: value });
  };

  const toggleEmployment = (t: EmploymentType) => {
    const next = filters.employmentTypes.includes(t)
      ? filters.employmentTypes.filter((x) => x !== t)
      : [...filters.employmentTypes, t];
    set('employmentTypes', next);
  };

  const toggleArrangement = (a: WorkArrangement) => {
    const next = filters.workArrangements.includes(a)
      ? filters.workArrangements.filter((x) => x !== a)
      : [...filters.workArrangements, a];
    set('workArrangements', next);
  };

  const clearFilter = (partial: Partial<JobFilterState>) => {
    onChange({ ...filters, ...partial });
  };

  const activeChips: { label: string; clear: () => void }[] = [];
  if (filters.query) activeChips.push({ label: `Search: ${filters.query}`, clear: () => clearFilter({ query: '' }) });
  if (filters.location) activeChips.push({ label: `Location: ${filters.location}`, clear: () => clearFilter({ location: '' }) });
  filters.employmentTypes.forEach((t) => {
    const label = EMPLOYMENT_TYPES.find((e) => e.value === t)?.label ?? t;
    activeChips.push({ label, clear: () => toggleEmployment(t) });
  });
  filters.workArrangements.forEach((a) => {
    const label = WORK_ARRANGEMENTS.find((w) => w.value === a)?.label ?? a;
    activeChips.push({ label, clear: () => toggleArrangement(a) });
  });
  if (filters.language !== 'any') activeChips.push({ label: `Language: ${filters.language.replace(/_/g, ' ')}`, clear: () => clearFilter({ language: 'any' }) });
  if (filters.salaryMin !== null) activeChips.push({ label: `Min €${filters.salaryMin}/h`, clear: () => clearFilter({ salaryMin: null }) });
  if (filters.salaryMax !== null) activeChips.push({ label: `Max €${filters.salaryMax}/h`, clear: () => clearFilter({ salaryMax: null }) });
  if (filters.weeklyHoursMin !== null) activeChips.push({ label: `Min ${filters.weeklyHoursMin}h/week`, clear: () => clearFilter({ weeklyHoursMin: null }) });
  if (filters.weeklyHoursMax !== null) activeChips.push({ label: `Max ${filters.weeklyHoursMax}h/week`, clear: () => clearFilter({ weeklyHoursMax: null }) });
  if (filters.contractDuration !== 'any') activeChips.push({ label: `Duration: ${filters.contractDuration}`, clear: () => clearFilter({ contractDuration: 'any' }) });
  if (filters.startDate) activeChips.push({ label: `Start by ${filters.startDate}`, clear: () => clearFilter({ startDate: '' }) });
  if (filters.noGermanRequired) activeChips.push({ label: 'No German required', clear: () => clearFilter({ noGermanRequired: false }) });

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-[#A78BFA]" />
          <h2 className="text-sm font-semibold text-[#F8FAFC]">Smart job search</h2>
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

      <div className="relative mt-4">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
        <input
          type="text"
          value={filters.query}
          onChange={(e) => set('query', e.target.value)}
          placeholder="Search job title, company, keywords or skills…"
          aria-label="Search jobs"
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

      {activeChips.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs text-[#A78BFA] transition-colors hover:border-violet-500/60"
            >
              {chip.label}
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>
      )}

      {expanded && (
        <div className="mt-5 space-y-5">
          <div>
            <p className="mb-2 text-xs font-medium text-[#94A3B8]">Employment type</p>
            <div className="flex flex-wrap gap-2">
              {EMPLOYMENT_TYPES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => toggleEmployment(t.value)}
                  className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                    filters.employmentTypes.includes(t.value)
                      ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-[#F8FAFC]'
                      : 'border-slate-700/40 bg-[#0E1422] text-[#94A3B8] hover:border-violet-500/40 hover:text-[#F8FAFC]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-[#94A3B8]">Work arrangement</p>
            <div className="flex flex-wrap gap-2">
              {WORK_ARRANGEMENTS.map((a) => (
                <button
                  key={a.value}
                  type="button"
                  onClick={() => toggleArrangement(a.value)}
                  className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                    filters.workArrangements.includes(a.value)
                      ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-[#F8FAFC]'
                      : 'border-slate-700/40 bg-[#0E1422] text-[#94A3B8] hover:border-violet-500/40 hover:text-[#F8FAFC]'
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs font-medium text-[#94A3B8]">Language</label>
              <select
                value={filters.language}
                onChange={(e) => set('language', e.target.value as JobFilterState['language'])}
                className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              >
                <option value="any">Any</option>
                <option value="english">English</option>
                <option value="german">German</option>
                <option value="both">Both</option>
                <option value="no_german_required">No German required</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#94A3B8]">Location</label>
              <input
                type="text"
                value={filters.location}
                onChange={(e) => set('location', e.target.value)}
                placeholder="e.g. Leipzig"
                className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#94A3B8]">Min salary (€/h)</label>
              <input
                type="number"
                min={0}
                value={filters.salaryMin ?? ''}
                onChange={(e) => set('salaryMin', e.target.value ? Number(e.target.value) : null)}
                className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#94A3B8]">Max salary (€/h)</label>
              <input
                type="number"
                min={0}
                value={filters.salaryMax ?? ''}
                onChange={(e) => set('salaryMax', e.target.value ? Number(e.target.value) : null)}
                className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#94A3B8]">Min weekly hours</label>
              <input
                type="number"
                min={0}
                value={filters.weeklyHoursMin ?? ''}
                onChange={(e) => set('weeklyHoursMin', e.target.value ? Number(e.target.value) : null)}
                className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#94A3B8]">Max weekly hours</label>
              <input
                type="number"
                min={0}
                value={filters.weeklyHoursMax ?? ''}
                onChange={(e) => set('weeklyHoursMax', e.target.value ? Number(e.target.value) : null)}
                className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#94A3B8]">Contract duration</label>
              <select
                value={filters.contractDuration}
                onChange={(e) => set('contractDuration', e.target.value as JobFilterState['contractDuration'])}
                className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              >
                <option value="any">Any</option>
                <option value="short">Short (&lt; 6 months)</option>
                <option value="medium">Medium (6–12 months)</option>
                <option value="long">Long (&gt; 12 months)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#94A3B8]">Start date by</label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => set('startDate', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-[#94A3B8]">
            <input
              type="checkbox"
              checked={filters.noGermanRequired}
              onChange={(e) => set('noGermanRequired', e.target.checked)}
              className="h-4 w-4 rounded border-slate-600/60 bg-[#0E1422] accent-[#8B5CF6]"
            />
            No German required
          </label>
        </div>
      )}
    </section>
  );
}