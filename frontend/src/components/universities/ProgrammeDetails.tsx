'use client';

import { useEffect } from 'react';
import { X, MapPin, Globe, Calendar, Clock, AlertTriangle, Bookmark, BookOpen } from 'lucide-react';
import type { StudyProgramme } from '../../types/university';

interface ProgrammeDetailsProps {
  programme: StudyProgramme | null;
  saved: boolean;
  onClose: () => void;
  onSaveToggle: () => void;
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
    month: 'long',
    year: 'numeric',
  });
}

export default function ProgrammeDetails({
  programme,
  saved,
  onClose,
  onSaveToggle,
}: ProgrammeDetailsProps) {
  useEffect(() => {
    if (!programme) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [programme, onClose]);

  if (!programme) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Programme details: ${programme.programmeName}`}
    >
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />

      <div className="relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-2xl border border-slate-700/40 bg-[#111827] shadow-2xl sm:max-w-3xl sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-700/30 p-5">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#A78BFA]">
              {programme.universityName}
            </p>
            <h2 className="mt-1 truncate text-lg font-semibold text-[#F8FAFC]">
              {programme.programmeName}
            </h2>
            <p className="mt-1 inline-flex items-center gap-1 text-sm text-[#94A3B8]">
              <MapPin className="h-3.5 w-3.5" />
              {programme.city}, {programme.federalState}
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
          {/* Warning */}
          <div className="mb-4 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2.5 text-xs text-amber-200">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
            <span>
              Admission information must be confirmed on the university&apos;s official website. This is
              demonstration data.
            </span>
          </div>

          {/* A. Overview */}
          <section className="mb-5 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">Overview</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F8FAFC]">{programme.description}</p>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[#94A3B8]">Degree</dt>
                <dd className="text-[#F8FAFC]">{DEGREE_LABEL[programme.degreeLevel]}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#94A3B8]">Language</dt>
                <dd className="text-[#F8FAFC]">{LANGUAGE_LABEL[programme.language]}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#94A3B8]">Duration</dt>
                <dd className="text-[#F8FAFC]">{programme.durationSemesters} semesters</dd>
              </div>
              <div>
                <dt className="text-xs text-[#94A3B8]">Study format</dt>
                <dd className="text-[#F8FAFC] capitalize">{programme.studyFormat.replace('_', ' ')}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#94A3B8]">Subject area</dt>
                <dd className="text-[#F8FAFC]">{programme.subjectCategory}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#94A3B8]">Semester start</dt>
                <dd className="text-[#F8FAFC] capitalize">{programme.semesterStart}</dd>
              </div>
            </dl>
          </section>

          {/* B. Admission requirements */}
          <section className="mb-5 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Admission requirements (demo)
            </h3>
            <div className="mt-3 space-y-2 text-sm text-[#94A3B8]">
              <p>
                <span className="font-medium text-[#F8FAFC]">Previous degree: </span>
                {programme.admission.previousDegree}
              </p>
              <p>
                <span className="font-medium text-[#F8FAFC]">English: </span>
                {programme.admission.englishRequirement}
              </p>
              {programme.admission.germanRequirement && (
                <p>
                  <span className="font-medium text-[#F8FAFC]">German: </span>
                  {programme.admission.germanRequirement}
                </p>
              )}
              {programme.admission.minimumGrade && (
                <p>
                  <span className="font-medium text-[#F8FAFC]">Minimum grade: </span>
                  {programme.admission.minimumGrade}
                </p>
              )}
              {programme.admission.creditsRequired && (
                <p>
                  <span className="font-medium text-[#F8FAFC]">Credits: </span>
                  {programme.admission.creditsRequired}
                </p>
              )}
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-[#94A3B8]">
              {programme.admission.academicRequirements.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#A78BFA]" />
                  {r}
                </li>
              ))}
            </ul>
          </section>

          {/* C. Application information */}
          <section className="mb-5 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Application information
            </h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="text-xs text-[#94A3B8]">Application deadline</dt>
                <dd className="text-[#F8FAFC]">{formatDate(programme.applicationDeadline)}</dd>
                {programme.applicationDeadlineNote && (
                  <dd className="text-xs text-[#94A3B8]">{programme.applicationDeadlineNote}</dd>
                )}
              </div>
              {programme.applicationMethod && (
                <div>
                  <dt className="text-xs text-[#94A3B8]">Application method</dt>
                  <dd className="text-[#F8FAFC]">{programme.applicationMethod}</dd>
                </div>
              )}
              {programme.applicationFee && (
                <div>
                  <dt className="text-xs text-[#94A3B8]">Application fee</dt>
                  <dd className="text-[#F8FAFC]">{programme.applicationFee}</dd>
                </div>
              )}
            </dl>
          </section>

          {/* D. Costs */}
          <section className="mb-5 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">Costs</h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#94A3B8]">Tuition fee per semester</dt>
                <dd className="text-[#F8FAFC]">
                  {programme.tuitionPerSemester === 0 ? 'No tuition' : `€${programme.tuitionPerSemester}`}
                </dd>
              </div>
              {programme.semesterContribution !== undefined && (
                <div className="flex justify-between">
                  <dt className="text-[#94A3B8]">Semester contribution</dt>
                  <dd className="text-[#F8FAFC]">€{programme.semesterContribution}</dd>
                </div>
              )}
              {programme.otherFees && (
                <div>
                  <dt className="text-xs text-[#94A3B8]">Other known fees</dt>
                  <dd className="text-[#F8FAFC]">{programme.otherFees}</dd>
                </div>
              )}
            </dl>
            <p className="mt-3 text-[11px] text-[#64748B]">
              Tuition and semester contribution may change. Always check the official university website.
            </p>
          </section>

          {/* E. Documents */}
          <section className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Documents typically requested
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {programme.documents.map((doc) => (
                <li key={doc.id} className="flex items-start gap-2">
                  <BookOpen className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[#A78BFA]" />
                  <span>
                    <span className="text-[#F8FAFC]">{doc.name}</span>
                    <span className="ml-2 rounded-full border border-slate-700/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      {doc.status}
                    </span>
                    {doc.note && <span className="block text-xs text-[#94A3B8]">{doc.note}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Footer */}
        <div className="flex flex-col gap-2 border-t border-slate-700/30 bg-[#0E1422] p-4 sm:flex-row">
          <button
            type="button"
            onClick={onSaveToggle}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-700/40 bg-[#111827] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-violet-500/40"
          >
            <Bookmark className={`h-4 w-4 ${saved ? 'fill-[#A78BFA] text-[#A78BFA]' : ''}`} />
            {saved ? 'Saved' : 'Save programme'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}