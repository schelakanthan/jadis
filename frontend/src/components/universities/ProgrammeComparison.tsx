'use client';

import { X } from 'lucide-react';
import type { StudyProgramme } from '../../types/university';

interface ProgrammeComparisonProps {
  programmes: StudyProgramme[];
  onRemove: (id: string) => void;
  onClear: () => void;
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

export default function ProgrammeComparison({
  programmes,
  onRemove,
  onClear,
}: ProgrammeComparisonProps) {
  if (programmes.length === 0) return null;

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">Compare programmes</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            {programmes.length} of 3 selected
          </p>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-1.5 text-sm text-[#94A3B8] hover:text-[#F8FAFC]"
        >
          Clear all
        </button>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr>
              <th className="w-48 text-left text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                Feature
              </th>
              {programmes.map((p) => (
                <th key={p.id} className="text-left">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#F8FAFC]">{p.programmeName}</p>
                      <p className="truncate text-xs text-[#94A3B8]">{p.universityName}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(p.id)}
                      aria-label={`Remove ${p.programmeName} from comparison`}
                      className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md text-[#94A3B8] hover:bg-slate-800/40 hover:text-[#F8FAFC]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { label: 'Degree', get: (p: StudyProgramme) => DEGREE_LABEL[p.degreeLevel] },
              { label: 'Location', get: (p: StudyProgramme) => `${p.city}, ${p.federalState}` },
              { label: 'Language', get: (p: StudyProgramme) => LANGUAGE_LABEL[p.language] },
              { label: 'Duration', get: (p: StudyProgramme) => `${p.durationSemesters} semesters` },
              {
                label: 'Tuition',
                get: (p: StudyProgramme) =>
                  p.tuitionPerSemester === 0 ? 'No tuition' : `€${p.tuitionPerSemester}/sem`,
              },
              {
                label: 'Semester contribution',
                get: (p: StudyProgramme) =>
                  p.semesterContribution !== undefined ? `€${p.semesterContribution}` : '—',
              },
              {
                label: 'Admission',
                get: (p: StudyProgramme) => (p.admissionRestricted ? 'Restricted' : 'Open'),
              },
              {
                label: 'Deadline',
                get: (p: StudyProgramme) => formatDate(p.applicationDeadline),
              },
              {
                label: 'English requirement',
                get: (p: StudyProgramme) => p.admission.englishRequirement,
              },
            ].map((row) => (
              <tr key={row.label} className="border-t border-slate-700/30">
                <td className="py-2.5 text-xs font-medium text-[#94A3B8]">{row.label}</td>
                {programmes.map((p) => (
                  <td key={p.id} className="py-2.5 text-xs text-[#F8FAFC]">
                    {row.get(p)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}