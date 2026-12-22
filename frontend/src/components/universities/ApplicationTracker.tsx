'use client';

import { useState } from 'react';
import { Plus, Trash2, ChevronDown, Calendar } from 'lucide-react';
import type {
  ApplicationStage,
  StudyProgramme,
  UniversityApplication,
} from '../../types/university';
import {
  APPLICATION_STAGES,
  APPLICATION_STAGE_LABELS,
  APPLICATION_STAGE_STYLE,
} from '../../lib/universities/mock-data';

interface ApplicationTrackerProps {
  applications: UniversityApplication[];
  programmes: StudyProgramme[];
  onAdd: (programmeId: string) => void;
  onChangeStage: (id: string, stage: ApplicationStage) => void;
  onChangeNotes: (id: string, notes: string) => void;
  onRemove: (id: string) => void;
}

export default function ApplicationTracker({
  applications,
  programmes,
  onAdd,
  onChangeStage,
  onChangeNotes,
  onRemove,
}: ApplicationTrackerProps) {
  const [adding, setAdding] = useState(false);
  const [selectedProgrammeId, setSelectedProgrammeId] = useState('');
  const [editingNotes, setEditingNotes] = useState<string | null>(null);

  const handleAdd = () => {
    if (!selectedProgrammeId) return;
    onAdd(selectedProgrammeId);
    setSelectedProgrammeId('');
    setAdding(false);
  };

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">Application tracker</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Manage every university application in one place.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAdding((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-3 py-1.5 text-sm font-semibold text-white transition-all hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          Add application
        </button>
      </div>

      {adding && (
        <div className="mt-4 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
          <label htmlFor="at-programme" className="block text-xs font-medium text-[#94A3B8]">
            Select a programme
          </label>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <select
              id="at-programme"
              value={selectedProgrammeId}
              onChange={(e) => setSelectedProgrammeId(e.target.value)}
              className="flex-1 rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            >
              <option value="">Choose a programme…</option>
              {programmes.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.programmeName} — {p.universityName}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleAdd}
              disabled={!selectedProgrammeId}
              className="rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2 text-sm font-semibold text-white transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Add
            </button>
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="rounded-lg border border-slate-700/40 px-4 py-2 text-sm text-[#94A3B8] hover:text-[#F8FAFC]"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {applications.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-700/40 px-4 py-10 text-center">
          <p className="text-sm text-[#94A3B8]">
            No applications yet. Click &quot;Add application&quot; to start tracking.
          </p>
        </div>
      ) : (
        <ul className="mt-5 space-y-3">
          {applications.map((app) => {
            const prog = programmes.find((p) => p.id === app.programmeId);
            if (!prog) return null;
            const editing = editingNotes === app.id;
            return (
              <li
                key={app.id}
                className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-[#A78BFA]">
                      {prog.universityName}
                    </p>
                    <h3 className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">
                      {prog.programmeName}
                    </h3>
                    <p className="inline-flex items-center gap-1 text-xs text-[#94A3B8]">
                      <Calendar className="h-3 w-3" />
                      Deadline {new Date(prog.applicationDeadline).toLocaleDateString('en-GB')}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`hidden rounded-full border px-2.5 py-1 text-[11px] font-medium sm:inline-block ${
                        APPLICATION_STAGE_STYLE[app.stage]
                      }`}
                    >
                      {APPLICATION_STAGE_LABELS[app.stage]}
                    </span>
                    <div className="relative">
                      <select
                        aria-label={`Change stage for ${prog.programmeName}`}
                        value={app.stage}
                        onChange={(e) => onChangeStage(app.id, e.target.value as ApplicationStage)}
                        className={`appearance-none rounded-lg border px-3 py-1.5 pr-8 text-xs font-medium outline-none focus:border-violet-500/60 ${
                          APPLICATION_STAGE_STYLE[app.stage]
                        }`}
                      >
                        {APPLICATION_STAGES.map((stage) => (
                          <option
                            key={stage}
                            value={stage}
                            className="bg-[#111827] text-[#F8FAFC]"
                          >
                            {APPLICATION_STAGE_LABELS[stage]}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-70" />
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(app.id)}
                      aria-label="Remove application"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#94A3B8] hover:bg-rose-500/10 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-3">
                  {editing ? (
                    <div>
                      <textarea
                        value={app.notes}
                        onChange={(e) => onChangeNotes(app.id, e.target.value)}
                        rows={3}
                        placeholder="Notes about this application…"
                        className="w-full resize-none rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
                      />
                      <div className="mt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setEditingNotes(null)}
                          className="rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setEditingNotes(app.id)}
                      className="w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-left text-xs text-[#94A3B8] hover:border-violet-500/40 hover:text-[#F8FAFC]"
                    >
                      {app.notes || 'Click to add notes…'}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <p className="mt-4 text-[11px] text-[#64748B]">
        Demo tracker — no real applications are submitted to universities. Data is stored locally on
        this device.
      </p>
    </section>
  );
}