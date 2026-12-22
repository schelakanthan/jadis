'use client';

import { ChevronDown } from 'lucide-react';
import type { ApplicationStage, HousingApplication, Property } from '../../types/housing';
import { STAGE_LABELS, STAGE_ORDER } from '../../lib/housing/mock-data';

interface ApplicationTrackerProps {
  applications: HousingApplication[];
  properties: Property[];
  onChangeStage: (propertyId: string, stage: ApplicationStage) => void;
}

const STAGE_STYLE: Record<ApplicationStage, string> = {
  saved: 'border-slate-700/40 bg-slate-800/40 text-[#94A3B8]',
  contacted: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
  viewing_scheduled: 'border-violet-500/30 bg-violet-500/10 text-[#A78BFA]',
  application_submitted: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300',
  accepted: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  rejected: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
};

export default function ApplicationTracker({
  applications,
  properties,
  onChangeStage,
}: ApplicationTrackerProps) {
  const rows = applications
    .map((app) => ({
      app,
      property: properties.find((p) => p.id === app.propertyId),
    }))
    .filter((row) => row.property !== undefined);

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">Application tracker</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Track each demo property through the rental application process.
          </p>
        </div>
        <span className="rounded-full border border-slate-700/40 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#94A3B8]">
          Demo data
        </span>
      </div>

      {rows.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-700/40 px-4 py-10 text-center">
          <p className="text-sm text-[#94A3B8]">
            No applications yet. Save a property and set a stage to start tracking it here.
          </p>
        </div>
      ) : (
        <ul className="mt-5 space-y-3">
          {rows.map(({ app, property }) => {
            if (!property) return null;
            return (
              <li
                key={app.propertyId}
                className="flex flex-col gap-3 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#F8FAFC]">{property.title}</p>
                  <p className="text-xs text-[#94A3B8]">
                    {property.neighbourhood}, {property.city} · €{property.warmRent} warm
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`hidden rounded-full border px-2.5 py-1 text-[11px] font-medium sm:inline-block ${
                      STAGE_STYLE[app.stage]
                    }`}
                  >
                    {STAGE_LABELS[app.stage]}
                  </span>
                  <div className="relative">
                    <select
                      aria-label={`Change application stage for ${property.title}`}
                      value={app.stage}
                      onChange={(e) =>
                        onChangeStage(app.propertyId, e.target.value as ApplicationStage)
                      }
                      className={`appearance-none rounded-lg border px-3 py-1.5 pr-8 text-xs font-medium outline-none focus:border-violet-500/60 ${
                        STAGE_STYLE[app.stage]
                      }`}
                    >
                      {STAGE_ORDER.map((stage) => (
                        <option key={stage} value={stage} className="bg-[#111827] text-[#F8FAFC]">
                          {STAGE_LABELS[stage]}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-70" />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <p className="mt-4 text-[11px] text-[#64748B]">
        Stages are stored locally on this device and are demonstration-only. No real landlord or
        application system is connected.
      </p>
    </section>
  );
}