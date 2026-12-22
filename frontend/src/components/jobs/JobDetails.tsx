'use client';

import { useEffect } from 'react';
import { X, MapPin, Bookmark, AlertTriangle, Briefcase, Clock, Calendar } from 'lucide-react';
import type { Job, EmploymentType, WorkArrangement, LanguageRequirement } from '../../types/jobs';

interface JobDetailsProps {
  job: Job | null;
  saved: boolean;
  onClose: () => void;
  onSaveToggle: () => void;
  onPrepareApplication: () => void;
  onGenerateCoverLetter: () => void;
}

const EMPLOYMENT_LABEL: Record<EmploymentType, string> = {
  werkstudent: 'Werkstudent',
  internship: 'Internship',
  minijob: 'Minijob',
  part_time: 'Part-time',
  full_time: 'Full-time',
  graduate: 'Graduate',
};

const ARRANGEMENT_LABEL: Record<WorkArrangement, string> = {
  remote: 'Remote',
  hybrid: 'Hybrid',
  on_site: 'On-site',
};

const LANGUAGE_LABEL: Record<LanguageRequirement, string> = {
  english: 'English',
  german: 'German',
  both: 'English & German',
  no_german_required: 'No German required',
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function JobDetails({
  job,
  saved,
  onClose,
  onSaveToggle,
  onPrepareApplication,
  onGenerateCoverLetter,
}: JobDetailsProps) {
  useEffect(() => {
    if (!job) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [job, onClose]);

  if (!job) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Job details: ${job.title}`}
    >
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />

      <div className="relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-2xl border border-slate-700/40 bg-[#111827] shadow-2xl sm:max-w-3xl sm:rounded-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-700/30 p-5">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#A78BFA]">
              {job.companyName}
            </p>
            <h2 className="mt-1 truncate text-lg font-semibold text-[#F8FAFC]">{job.title}</h2>
            <p className="mt-1 inline-flex items-center gap-1 text-sm text-[#94A3B8]">
              <MapPin className="h-3.5 w-3.5" />
              {job.city}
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

        <div className="flex-1 overflow-y-auto p-5">
          <div className="mb-4 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2.5 text-xs text-amber-200">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
            <span>
              This is a demonstration listing. No real vacancy exists — all job information is sample
              data.
            </span>
          </div>

          <section className="mb-5 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Job description
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F8FAFC]">{job.description}</p>
          </section>

          <section className="mb-5 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Responsibilities
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-[#F8FAFC]">
              {job.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#A78BFA]" />
                  {r}
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-5 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Qualifications
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-[#F8FAFC]">
              {job.qualifications.map((q) => (
                <li key={q} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#A78BFA]" />
                  {q}
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-5 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Required skills
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {job.requiredSkills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-slate-700/40 bg-[#111827] px-2.5 py-1 text-xs text-[#F8FAFC]"
                >
                  {s}
                </span>
              ))}
            </div>
          </section>

          <section className="mb-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                <Briefcase className="h-3.5 w-3.5" /> Employment type
              </p>
              <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                {EMPLOYMENT_LABEL[job.employmentType]}
              </p>
            </div>
            <div className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                <Clock className="h-3.5 w-3.5" /> Weekly hours
              </p>
              <p className="mt-1 text-sm font-medium text-[#F8FAFC]">{job.weeklyHours} h/week</p>
            </div>
            <div className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                <Calendar className="h-3.5 w-3.5" /> Start date
              </p>
              <p className="mt-1 text-sm font-medium text-[#F8FAFC]">{formatDate(job.startDate)}</p>
            </div>
            <div className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">Contract</p>
              <p className="mt-1 text-sm font-medium text-[#F8FAFC]">{job.contractDuration}</p>
            </div>
          </section>

          <section className="mb-5 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">Benefits</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-[#F8FAFC]">
              {job.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                  {b}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Application requirements
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-[#F8FAFC]">
              {job.applicationRequirements.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#A78BFA]" />
                  {r}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="flex flex-col gap-2 border-t border-slate-700/30 bg-[#0E1422] p-4 sm:flex-row">
          <button
            type="button"
            onClick={onSaveToggle}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-700/40 bg-[#111827] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-violet-500/40"
          >
            <Bookmark className={`h-4 w-4 ${saved ? 'fill-[#A78BFA] text-[#A78BFA]' : ''}`} />
            {saved ? 'Saved' : 'Save job'}
          </button>
          <button
            type="button"
            onClick={onGenerateCoverLetter}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-700/40 bg-[#111827] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-violet-500/40"
          >
            Generate cover letter
          </button>
          <button
            type="button"
            onClick={onPrepareApplication}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
          >
            Prepare application
          </button>
        </div>
      </div>
    </div>
  );
}