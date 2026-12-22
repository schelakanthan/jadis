'use client';

import { useState } from 'react';
import { Search, X, RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { HousingSearchFilters, SortOption } from '../../types/housing';

interface HousingSearchFiltersProps {
  filters: HousingSearchFilters;
  sortBy: SortOption;
  onChange: (filters: HousingSearchFilters) => void;
  onSortChange: (sort: SortOption) => void;
  onReset: () => void;
  resultCount: number;
}

const DEFAULT_FILTERS: HousingSearchFilters = {
  location: '',
  maxWarmRent: null,
  minRooms: null,
  maxRooms: null,
  minArea: null,
  maxArea: null,
  furnished: 'any',
  accommodationType: 'any',
  moveInDate: '',
  maxCommute: null,
  anmeldungRequired: false,
  occupants: null,
};

function buildActiveChips(filters: HousingSearchFilters): { label: string; key: keyof HousingSearchFilters }[] {
  const chips: { label: string; key: keyof HousingSearchFilters }[] = [];
  if (filters.location) chips.push({ label: `Location: ${filters.location}`, key: 'location' });
  if (filters.maxWarmRent) chips.push({ label: `Max warm rent: €${filters.maxWarmRent}`, key: 'maxWarmRent' });
  if (filters.minRooms) chips.push({ label: `Min rooms: ${filters.minRooms}`, key: 'minRooms' });
  if (filters.maxRooms) chips.push({ label: `Max rooms: ${filters.maxRooms}`, key: 'maxRooms' });
  if (filters.minArea) chips.push({ label: `Min ${filters.minArea} m²`, key: 'minArea' });
  if (filters.maxArea) chips.push({ label: `Max ${filters.maxArea} m²`, key: 'maxArea' });
  if (filters.furnished !== 'any') chips.push({ label: `Furnished: ${filters.furnished.replace(/_/g, ' ')}`, key: 'furnished' });
  if (filters.accommodationType !== 'any') chips.push({ label: filters.accommodationType === 'entire' ? 'Entire apartment' : 'Shared accommodation', key: 'accommodationType' });
  if (filters.moveInDate) chips.push({ label: `Move-in: ${filters.moveInDate}`, key: 'moveInDate' });
  if (filters.maxCommute) chips.push({ label: `Max commute: ${filters.maxCommute} min`, key: 'maxCommute' });
  if (filters.anmeldungRequired) chips.push({ label: 'Anmeldung possible', key: 'anmeldungRequired' });
  if (filters.occupants) chips.push({ label: `Occupants: ${filters.occupants}`, key: 'occupants' });
  return chips;
}

export default function HousingSearchFilters({
  filters,
  sortBy,
  onChange,
  onSortChange,
  onReset,
  resultCount,
}: HousingSearchFiltersProps) {
  const [expanded, setExpanded] = useState(false);

  const set = <K extends keyof HousingSearchFilters>(key: K, value: HousingSearchFilters[K]) => {
    onChange({ ...filters, [key]: value });
  };

  const activeChips = buildActiveChips(filters);

  const clearChip = (key: keyof HousingSearchFilters) => {
    onChange({ ...filters, [key]: DEFAULT_FILTERS[key] });
  };

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#A78BFA]" />
          <h2 className="text-sm font-semibold text-[#F8FAFC]">Smart property search</h2>
          <span className="rounded-full border border-slate-700/40 px-2 py-0.5 text-[10px] text-[#94A3B8]">
            {resultCount} result{resultCount === 1 ? '' : 's'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label="Sort properties"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-1.5 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
          >
            <option value="best_match">Best match</option>
            <option value="newest">Newest</option>
            <option value="lowest_rent">Lowest warm rent</option>
          </select>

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
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Active chips */}
      {activeChips.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => clearChip(chip.key)}
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs text-[#A78BFA] transition-colors hover:border-violet-500/60"
            >
              {chip.label}
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>
      )}

      {/* Expanded filter form */}
      {expanded && (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="hs-location" className="block text-xs font-medium text-[#94A3B8]">
              City or postcode
            </label>
            <div className="relative mt-1.5">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]" />
              <input
                id="hs-location"
                type="text"
                value={filters.location}
                onChange={(e) => set('location', e.target.value)}
                placeholder="e.g. Leipzig"
                className="w-full rounded-lg border border-slate-700/40 bg-[#0E1422] py-2 pl-9 pr-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
              />
            </div>
          </div>

          <div>
            <label htmlFor="hs-warm-rent" className="block text-xs font-medium text-[#94A3B8]">
              Max warm rent (€)
            </label>
            <input
              id="hs-warm-rent"
              type="number"
              min={0}
              value={filters.maxWarmRent ?? ''}
              onChange={(e) => set('maxWarmRent', e.target.value ? Number(e.target.value) : null)}
              placeholder="700"
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
            />
          </div>

          <div>
            <label htmlFor="hs-min-rooms" className="block text-xs font-medium text-[#94A3B8]">
              Min rooms
            </label>
            <input
              id="hs-min-rooms"
              type="number"
              min={0}
              step={1}
              value={filters.minRooms ?? ''}
              onChange={(e) => set('minRooms', e.target.value ? Number(e.target.value) : null)}
              placeholder="1"
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
            />
          </div>

          <div>
            <label htmlFor="hs-max-rooms" className="block text-xs font-medium text-[#94A3B8]">
              Max rooms
            </label>
            <input
              id="hs-max-rooms"
              type="number"
              min={0}
              step={1}
              value={filters.maxRooms ?? ''}
              onChange={(e) => set('maxRooms', e.target.value ? Number(e.target.value) : null)}
              placeholder="3"
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
            />
          </div>

          <div>
            <label htmlFor="hs-min-area" className="block text-xs font-medium text-[#94A3B8]">
              Min area (m²)
            </label>
            <input
              id="hs-min-area"
              type="number"
              min={0}
              value={filters.minArea ?? ''}
              onChange={(e) => set('minArea', e.target.value ? Number(e.target.value) : null)}
              placeholder="25"
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
            />
          </div>

          <div>
            <label htmlFor="hs-max-area" className="block text-xs font-medium text-[#94A3B8]">
              Max area (m²)
            </label>
            <input
              id="hs-max-area"
              type="number"
              min={0}
              value={filters.maxArea ?? ''}
              onChange={(e) => set('maxArea', e.target.value ? Number(e.target.value) : null)}
              placeholder="100"
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
            />
          </div>

          <div>
            <label htmlFor="hs-furnished" className="block text-xs font-medium text-[#94A3B8]">
              Furnished
            </label>
            <select
              id="hs-furnished"
              value={filters.furnished}
              onChange={(e) => set('furnished', e.target.value as HousingSearchFilters['furnished'])}
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            >
              <option value="any">Any</option>
              <option value="furnished">Furnished</option>
              <option value="partially_furnished">Partially furnished</option>
              <option value="unfurnished">Unfurnished</option>
            </select>
          </div>

          <div>
            <label htmlFor="hs-type" className="block text-xs font-medium text-[#94A3B8]">
              Accommodation
            </label>
            <select
              id="hs-type"
              value={filters.accommodationType}
              onChange={(e) => set('accommodationType', e.target.value as HousingSearchFilters['accommodationType'])}
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            >
              <option value="any">Any</option>
              <option value="entire">Entire apartment</option>
              <option value="shared">Shared accommodation</option>
            </select>
          </div>

          <div>
            <label htmlFor="hs-move-in" className="block text-xs font-medium text-[#94A3B8]">
              Move-in date
            </label>
            <input
              id="hs-move-in"
              type="date"
              value={filters.moveInDate}
              onChange={(e) => set('moveInDate', e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            />
          </div>

          <div>
            <label htmlFor="hs-commute" className="block text-xs font-medium text-[#94A3B8]">
              Max commute (min)
            </label>
            <input
              id="hs-commute"
              type="number"
              min={0}
              value={filters.maxCommute ?? ''}
              onChange={(e) => set('maxCommute', e.target.value ? Number(e.target.value) : null)}
              placeholder="30"
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
            />
          </div>

          <div>
            <label htmlFor="hs-occupants" className="block text-xs font-medium text-[#94A3B8]">
              Occupants
            </label>
            <input
              id="hs-occupants"
              type="number"
              min={1}
              value={filters.occupants ?? ''}
              onChange={(e) => set('occupants', e.target.value ? Number(e.target.value) : null)}
              placeholder="1"
              className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
            />
          </div>

          <label className="flex items-center gap-2 self-end text-sm text-[#94A3B8]">
            <input
              type="checkbox"
              checked={filters.anmeldungRequired}
              onChange={(e) => set('anmeldungRequired', e.target.checked)}
              className="h-4 w-4 rounded border-slate-600/60 bg-[#0E1422] accent-[#8B5CF6]"
            />
            Anmeldung possible
          </label>
        </div>
      )}

      {/* German rent distinction note */}
      <p className="mt-4 text-[11px] text-[#64748B]">
        <strong className="text-[#94A3B8]">Kaltmiete</strong> = rent excluding operating costs ·{' '}
        <strong className="text-[#94A3B8]">Nebenkosten</strong> = additional operating costs ·{' '}
        <strong className="text-[#94A3B8]">Warmmiete</strong> = rent including operating costs. Warm rent is
        the headline price shown on every listing.
      </p>
    </section>
  );
}