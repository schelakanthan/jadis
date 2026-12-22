'use client';

import {
  MapPin,
  BookOpen,
  Calendar,
  CheckCircle2,
  XCircle,
  Bookmark,
  Clock,
  Globe,
} from 'lucide-react';
import type { StudyProgramme } from '../../types/university';

interface ProgrammeCardProps {
  programme: StudyProgramme;
  saved: boolean;
  inComparison: boolean;
  onSaveToggle: () => void;
  onCompareToggle: () => void;
  onViewDetails: () => void;
}

const LANGUAGE_LABEL: Record<StudyProgramme['language'], string> = {
  english: 'English',
  german: 'German',
  both: 'English & German',
};

const DEGREE_LABEL: Record<StudyProgramme['degreeLevel'], string> = {
  bachelor: "Bachelor's",
  master: "Master's",
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function ProgrammeCard({
  programme,
  saved,
  inComparison,
  onSaveToggle,
  onCompareToggle,
  onViewDetails,
}: ProgrammeCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-700/30 bg-[#111827] transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/40">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b border-slate-700/30 p-5">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#A78BFA]">
            {programme.universityName}
          </p>
          <h3 className="mt-1 text-base font-semibold text-[#F8FAFC]">{programme.programmeName}</h3>
          <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#94A3B8]">
            <MapPin className="h-3 w-3" />
            {programme.city}, {programme.federalState}
          </p>
        </div>
        <button
          type="button"
          onClick={onSaveToggle}
          aria-label={saved ? 'Remove from saved programmes' : 'Save programme'}
          className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-slate-700/40 text-[#94A3B8] transition-colors hover:border-violet-500/40 hover:text-[#A78BFA]"
        >
          <Bookmark className={`h-4 w-4 ${saved ? 'fill-[#A78BFA] text-[#A78BFA]' : ''}`} />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="grid grid-cols-2 gap-2 text-xs text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" />
            {DEGREE_LABEL[programme.degreeLevel]}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5" />
            {LANGUAGE_LABEL[programme.language]}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {programme.durationSemesters} semesters
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(programme.applicationDeadline)}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] ${
              programme.tuitionPerSemester === 0
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
            }`}
          >
            {programme.tuitionPerSemester === 0
              ? 'No tuition (semester contribution only)'
              : `€${programme.tuitionPerSemester}/semester tuition`}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] ${
              programme.admissionRestricted
                ? 'border-rose-500/30 bg-rose-500/10 text-rose-300'
                : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
            }`}
          >
            {programme.admissionRestricted ? (
              <>
                <XCircle className="h-3 w-3" /> Restricted admission
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3 w-3" /> Open admission
              </>
            )}
          </span>
        </div>

        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#94A3B8]">
          {programme.description}
        </p>

        {/* Actions */}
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
            onClick={onCompareToggle}
            className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
              inComparison
                ? 'bg-[#8B5CF6] text-white'
                : 'border border-slate-700/40 bg-[#0E1422] text-[#F8FAFC] hover:border-violet-500/40'
            }`}
          >
            {inComparison ? 'Added to compare' : 'Compare'}
          </button>
        </div>

        <p className="mt-3 text-[10px] text-[#64748B]">
          Demo listing — verify all details on the official university website.
        </p>
      </div>
    </article>
  );
}