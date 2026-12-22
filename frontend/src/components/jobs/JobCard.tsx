'use client';

import {
  MapPin,
  Briefcase,
  Clock,
  Calendar,
  Bookmark,
  Globe,
} from 'lucide-react';
import type { EmploymentType, Job, LanguageRequirement, WorkArrangement } from '../../types/jobs';

interface JobCardProps {
  job: Job;
  saved: boolean;
  onSaveToggle: () => void;
  onViewDetails: () => void;
  onApply: () => void;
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
    month: 'short',
    year: 'numeric',
  });
}

export default function JobCard({
  job,
  saved,
  onSaveToggle,
  onViewDetails,
  onApply,
}: JobCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-700/30 bg-[#111827] transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/40">
      <div className="flex items-start justify-between gap-3 border-b border-slate-700/30 p-5">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#A78BFA]">
            {job.companyName}
          </p>
          <h3 className="mt-1 text-base font-semibold text-[#F8FAFC]">{job.title}</h3>
          <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#94A3B8]">
            <MapPin className="h-3 w-3" />
            {job.city}
          </p>
        </div>
        <button
          type="button"
          onClick={onSaveToggle}
          aria-label={saved ? 'Remove from saved jobs' : 'Save job'}
          className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-slate-700/40 text-[#94A3B8] transition-colors hover:border-violet-500/40 hover:text-[#A78BFA]"
        >
          <Bookmark className={`h-4 w-4 ${saved ? 'fill-[#A78BFA] text-[#A78BFA]' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="grid grid-cols-2 gap-2 text-xs text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5" />
            {EMPLOYMENT_LABEL[job.employmentType]}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5" />
            {LANGUAGE_LABEL[job.language]}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {job.weeklyHours} h/week
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(job.startDate)}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full border border-slate-700/40 px-2 py-0.5 text-[10px] text-[#94A3B8]">
            {ARRANGEMENT_LABEL[job.workArrangement]}
          </span>
          <span className="rounded-full border border-slate-700/40 px-2 py-0.5 text-[10px] text-[#94A3B8]">
            {job.contractDuration}
          </span>
          {job.salaryRange && (
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
              {job.salaryRange}
            </span>
          )}
        </div>

        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#94A3B8]">
          {job.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {job.requiredSkills.slice(0, 3).map((s) => (
            <span
              key={s}
              className="rounded-full border border-slate-700/40 bg-[#0E1422] px-2 py-0.5 text-[10px] text-[#94A3B8]"
            >
              {s}
            </span>
          ))}
          {job.requiredSkills.length > 3 && (
            <span className="text-[10px] text-[#64748B]">+{job.requiredSkills.length - 3} more</span>
          )}
        </div>

        <p className="mt-3 text-[10px] text-[#64748B]">
          Posted {formatDate(job.postedDate)} · Demo listing
        </p>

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
            onClick={onApply}
            className="flex-1 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-3 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
          >
            Apply
          </button>
        </div>
      </div>
    </article>
  );
}