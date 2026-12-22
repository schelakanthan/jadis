'use client';

import { useEffect } from 'react';
import {
  X,
  MapPin,
  Bed,
  Maximize2,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  Bookmark,
  BookmarkCheck,
  Send,
} from 'lucide-react';
import type { Property } from '../../types/housing';

interface PropertyDetailsProps {
  property: Property | null;
  saved: boolean;
  onClose: () => void;
  onSaveToggle: () => void;
  onPrepareEnquiry: () => void;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

const FURNISHED_LABEL: Record<Property['furnished'], string> = {
  furnished: 'Furnished',
  partially_furnished: 'Partially furnished',
  unfurnished: 'Unfurnished',
};

export default function PropertyDetails({
  property,
  saved,
  onClose,
  onSaveToggle,
  onPrepareEnquiry,
}: PropertyDetailsProps) {
  useEffect(() => {
    if (!property) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [property, onClose]);

  if (!property) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Property details: ${property.title}`}
    >
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />

      <div className="relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-2xl border border-slate-700/40 bg-[#111827] shadow-2xl sm:max-w-2xl sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-700/30 p-5">
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold text-[#F8FAFC]">{property.title}</h2>
            <p className="mt-1 inline-flex items-center gap-1 text-sm text-[#94A3B8]">
              <MapPin className="h-3.5 w-3.5" />
              {property.neighbourhood}, {property.city}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg text-[#94A3B8] transition-colors hover:bg-slate-800/40 hover:text-[#F8FAFC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          <div className="mb-4 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <p className="text-sm leading-relaxed text-[#F8FAFC]">{property.description}</p>
            <p className="mt-2 text-[11px] text-[#64748B]">
              Demonstration listing — not a real property. Landlord details, availability and images are
              sample data.
            </p>
          </div>

          {/* Rental breakdown */}
          <div className="mb-4 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Rental breakdown
            </h3>
            <dl className="mt-3 space-y-1.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#94A3B8]">Kaltmiete (cold rent)</dt>
                <dd className="text-[#F8FAFC]">€{property.coldRent}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#94A3B8]">Nebenkosten (operating costs)</dt>
                <dd className="text-[#F8FAFC]">€{property.operatingCosts}</dd>
              </div>
              <div className="mt-2 flex justify-between border-t border-slate-700/30 pt-2">
                <dt className="font-semibold text-[#F8FAFC]">Warmmiete (warm rent)</dt>
                <dd className="font-semibold text-[#A78BFA]">€{property.warmRent}</dd>
              </div>
            </dl>
          </div>

          {/* Specifications */}
          <div className="mb-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-3">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                <Bed className="h-3.5 w-3.5" /> Rooms
              </p>
              <p className="mt-1 font-medium text-[#F8FAFC]">{property.rooms}</p>
            </div>
            <div className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-3">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                <Maximize2 className="h-3.5 w-3.5" /> Area
              </p>
              <p className="mt-1 font-medium text-[#F8FAFC]">{property.areaSqm} m²</p>
            </div>
            <div className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-3">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                <Calendar className="h-3.5 w-3.5" /> Available from
              </p>
              <p className="mt-1 font-medium text-[#F8FAFC]">{formatDate(property.availableFrom)}</p>
            </div>
            <div className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-3">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                <Clock className="h-3.5 w-3.5" /> Commute
              </p>
              <p className="mt-1 font-medium text-[#F8FAFC]">
                {property.commuteMinutes !== undefined ? `~${property.commuteMinutes} min` : 'Not specified'}
              </p>
            </div>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-slate-700/40 px-2.5 py-1 text-xs text-[#94A3B8]">
              {FURNISHED_LABEL[property.furnished]}
            </span>
            <span className="rounded-full border border-slate-700/40 px-2.5 py-1 text-xs text-[#94A3B8]">
              {property.occupants} occupant{property.occupants === 1 ? '' : 's'}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs ${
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

          {/* Requirements */}
          <div className="mb-4 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Rental requirements (demo)
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-[#94A3B8]">
              {property.requirements.map((req) => (
                <li key={req} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-[#A78BFA]" />
                  {req}
                </li>
              ))}
            </ul>
          </div>

          {/* Landlord contact placeholder */}
          <div className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Landlord contact
            </h3>
            <p className="mt-2 text-sm text-[#94A3B8]">{property.landlordContact}</p>
            <p className="mt-1 text-[11px] text-[#64748B]">
              No real landlord identities or contact methods are included in this prototype.
            </p>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex flex-col gap-2 border-t border-slate-700/30 bg-[#0E1422] p-4 sm:flex-row">
          <button
            type="button"
            onClick={onSaveToggle}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-700/40 bg-[#111827] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-violet-500/40"
          >
            {saved ? (
              <>
                <BookmarkCheck className="h-4 w-4 text-[#A78BFA]" /> Saved
              </>
            ) : (
              <>
                <Bookmark className="h-4 w-4" /> Save property
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onPrepareEnquiry}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
          >
            <Send className="h-4 w-4" />
            Prepare enquiry
          </button>
        </div>
      </div>
    </div>
  );
}