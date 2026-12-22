'use client';

import { useState } from 'react';
import { Plus, Trash2, ChevronDown, Calendar, List, LayoutGrid } from 'lucide-react';
import type {
  ApplicationStage,
  Job,
  JobApplication,
} from '../../types/jobs';
import {
  APPLICATION_STAGES,
  APPLICATION_STAGE_LABELS,
  APPLICATION_STAGE_STYLE,
} from '../../lib/jobs/mock-data';

interface ApplicationTrackerProps {
  applications: JobApplication[];
  jobs: Job[];
  onAdd: (jobId: string) => void;
  onChangeStage: (id: string, stage: ApplicationStage) => void;
  onChangeNotes: (id: string, notes: string) => void;
  onRemove: (id: string) => void;
}

export default function ApplicationTracker({
  applications,
  jobs,
  onAdd,
  onChangeStage,
  onChangeNotes,
  onRemove,
}: ApplicationTrackerProps) {
  const [adding, setAdding] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState('');
  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const [view, setView] = useState<'kanban' | 'list'>('kanban');

  const handleAdd = () => {
    if (!selectedJobId) return;
    onAdd(selectedJobId);
    setSelectedJobId('');
    setAdding(false);
  };

  const byStage = (stage: ApplicationStage) =>
    applications.filter((a) => a.stage === stage);

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">Application tracker</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Manage every job application in one place.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-slate-700/40 bg-[#0E1422] p-0.5">
            <button
              type="button"
              onClick={() => setView('kanban')}
              aria-label="Kanban view"
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                view === 'kanban' ? 'bg-[#8B5CF6] text-white' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> Kanban
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              aria-label="List view"
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                view === 'list' ? 'bg-[#8B5CF6] text-white' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              <List className="h-3.5 w-3.5" /> List
            </button>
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
      </div>

      {adding && (
        <div className="mt-4 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
          <label htmlFor="app-job" className="block text-xs font-medium text-[#94A3B8]">
            Select a job
          </label>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <select
              id="app-job"
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
              className="flex-1 rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            >
              <option value="">Choose a job…</option>
              {jobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title} — {j.companyName}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleAdd}
              disabled={!selectedJobId}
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
      ) : view === 'list' ? (
        <ul className="mt-5 space-y-3">
          {applications.map((app) => {
            const job = jobs.find((j) => j.id === app.jobId);
            if (!job) return null;
            const editing = editingNotes === app.id;
            return (
              <li key={app.id} className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-[#A78BFA]">
                      {job.companyName}
                    </p>
                    <h3 className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">{job.title}</h3>
                    <p className="inline-flex items-center gap-1 text-xs text-[#94A3B8]">
                      <Calendar className="h-3 w-3" />
                      {job.city}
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
                        aria-label={`Change stage for ${job.title}`}
                        value={app.stage}
                        onChange={(e) => onChangeStage(app.id, e.target.value as ApplicationStage)}
                        className={`appearance-none rounded-lg border px-3 py-1.5 pr-8 text-xs font-medium outline-none focus:border-violet-500/60 ${
                          APPLICATION_STAGE_STYLE[app.stage]
                        }`}
                      >
                        {APPLICATION_STAGES.map((stage) => (
                          <option key={stage} value={stage} className="bg-[#111827] text-[#F8FAFC]">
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
                        rows={2}
                        placeholder="Notes about this application…"
                        className="w-full resize-none rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-xs text-[#F8FAFC] outline-none focus:border-violet-500/60"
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
      ) : (
        <div className="mt-5 overflow-x-auto">
          <div className="grid min-w-[900px] grid-cols-7 gap-2">
            {APPLICATION_STAGES.map((stage) => {
              const items = byStage(stage);
              return (
                <div key={stage} className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-2">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                      {APPLICATION_STAGE_LABELS[stage]}
                    </p>
                    <span className="rounded-full border border-slate-700/40 px-1.5 text-[10px] text-[#94A3B8]">
                      {items.length}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {items.map((app) => {
                      const job = jobs.find((j) => j.id === app.jobId);
                      if (!job) return null;
                      return (
                        <li
                          key={app.id}
                          className="rounded-lg border border-slate-700/40 bg-[#111827] p-2.5"
                        >
                          <p className="text-[11px] font-medium text-[#F8FAFC] line-clamp-2">
                            {job.title}
                          </p>
                          <p className="mt-0.5 text-[10px] text-[#94A3B8]">{job.companyName}</p>
                          <p className="mt-0.5 text-[10px] text-[#94A3B8]">{job.city}</p>
                          <button
                            type="button"
                            onClick={() => onRemove(app.id)}
                            aria-label="Remove application"
                            className="mt-1.5 inline-flex items-center gap-1 text-[10px] text-[#94A3B8] hover:text-rose-400"
                          >
                            <Trash2 className="h-3 w-3" /> Remove
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <p className="mt-4 text-[11px] text-[#64748B]">
        Demo tracker — no real applications are submitted to employers. Data is stored locally on this
        device.
      </p>
    </section>
  );
}