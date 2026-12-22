'use client';

import { Bookmark, BookmarkCheck, MapPin, Bed, Maximize2, Calendar, CheckCircle2, XCircle, Clock } from 'lucide-react';
import type { Property } from '../../types/housing';

interface PropertyCardProps {
  property: Property;
  saved: boolean;
  onSaveToggle: () => void;
  onViewDetails: () => void;
  onContactLandlord: () => void;
}

const FURNISHED_LABEL: Record<Property['furnished'], string> = {
  furnished: 'Furnished',
  partially_furnished: 'Partially furnished',
  unfurnished: 'Unfurnished',
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function Placeholder({ seed }: { seed: string }) {
  // Tasteful CSS-based gradient placeholder — no external image assets required.
  const palette: Record<string, string> = {
    'leipzig-sud': 'from-violet-700/60 via-indigo-800/60 to-slate-900',
    'leipzig-nord': 'from-indigo-700/60 via-violet-800/60 to-slate-900',
    'dresden-plauen': 'from-emerald-700/60 via-teal-800/60 to-slate-900',
    'chemnitz-kassberg': 'from-amber-700/60 via-orange-800/60 to-slate-900',
    'halle-suedstadt': 'from-rose-700/60 via-pink-800/60 to-slate-900',
    'berlin-neukoelln': 'from-sky-700/60 via-blue-800/60 to-slate-900',
  };
  const gradient = palette[seed] ?? 'from-slate-700/60 to-slate-900';
  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br ${gradient}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_55%)]" />
      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
        <span className="rounded-full border border-white/20 bg-black/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/80 backdrop-blur-sm">
          Demo image
        </span>
      </div>
    </div>
  );
}

export default function PropertyCard({
  property,
  saved,
  onSaveToggle,
  onViewDetails,
  onContactLandlord,
}: PropertyCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-700/30 bg-[#111827] transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/40">
      <div className="relative">
        <Placeholder seed={property.imageSeed} />
        <button
          type="button"
          onClick={onSaveToggle}
          aria-label={saved ? 'Remove from saved properties' : 'Save property'}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
        >
          {saved ? <BookmarkCheck className="h-4 w-4 text-[#A78BFA]" /> : <Bookmark className="h-4 w-4" />}
        </button>
        <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/80 backdrop-blur-sm">
          {property.propertyType === 'wg' ? 'Shared flat' : property.propertyType}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-[#F8FAFC]">{property.title}</h3>
            <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#94A3B8]">
              <MapPin className="h-3 w-3" />
              {property.neighbourhood}, {property.city}
            </p>
          </div>
          <div className="text-right">
            <p className="text-base font-semibold text-[#F8FAFC]">€{property.warmRent}</p>
            <p className="text-[10px] text-[#94A3B8]">warm rent</p>
          </div>
        </div>

        <p className="mt-2 text-[11px] text-[#94A3B8]">
          €{property.coldRent} cold + €{property.operatingCosts} Nebenkosten
        </p>

        <div className="mt-3 grid grid-cols-2 gap-1.5 text-xs text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5">
            <Bed className="h-3.5 w-3.5" />
            {property.rooms} room{property.rooms === 1 ? '' : 's'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Maximize2 className="h-3.5 w-3.5" />
            {property.areaSqm} m²
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            From {formatDate(property.availableFrom)}
          </span>
          {property.commuteMinutes !== undefined && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              ~{property.commuteMinutes} min commute
            </span>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full border border-slate-700/40 px-2 py-0.5 text-[10px] text-[#94A3B8]">
            {FURNISHED_LABEL[property.furnished]}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] ${
              property.anmeldungPossible
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
            }`}
          >
            {property.anmeldungPossible ? (
              <CheckCircle2 className="h-3 w-3" />
            ) : (
              <XCircle className="h-3 w-3" />
            )}
            {property.anmeldungPossible ? 'Anmeldung possible' : 'Anmeldung not guaranteed'}
          </span>
        </div>

        <div className="mt-auto flex gap-2 pt-4">
          <button
            type="button"
            onClick={onViewDetails}
            className="flex-1 rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-violet-500/40"
          >
            View details
          </button>
          <button
            type="button"
            onClick={onContactLandlord}
            className="flex-1 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-3 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
          >
            Contact landlord
          </button>
        </div>
      </div>
    </article>
  );
}