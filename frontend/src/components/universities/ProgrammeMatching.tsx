'use client';

import { useState } from 'react';
import { Target, User as UserIcon, AlertCircle } from 'lucide-react';
import type {
  ProgrammeMatch,
  StudentAcademicProfile,
  StudyProgramme,
} from '../../types/university';

interface ProgrammeMatchingProps {
  profile: StudentAcademicProfile;
  matches: ProgrammeMatch[];
  programmes: StudyProgramme[];
  onChangeProfile: (profile: StudentAcademicProfile) => void;
  onViewProgramme: (programme: StudyProgramme) => void;
}

export default function ProgrammeMatching({
  profile,
  matches,
  programmes,
  onChangeProfile,
  onViewProgramme,
}: ProgrammeMatchingProps) {
  const [editing, setEditing] = useState(false);

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-[#A78BFA]" />
          <div>
            <h2 className="text-lg font-semibold text-[#F8FAFC]">Your Programme Matches</h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Demo recommendation scores — not an admission probability or eligibility guarantee.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setEditing((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-1.5 text-sm text-[#F8FAFC] transition-colors hover:border-violet-500/40"
        >
          <UserIcon className="h-3.5 w-3.5" />
          {editing ? 'Close profile' : 'Edit profile'}
        </button>
      </div>

      {/* Profile editor */}
      {editing && (
        <div className="mt-4 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
            Demo academic profile
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-xs text-[#94A3B8]">Previous degree</label>
              <input
                type="text"
                value={profile.previousDegree}
                onChange={(e) => onChangeProfile({ ...profile, previousDegree: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">Academic subject</label>
              <input
                type="text"
                value={profile.academicSubject}
                onChange={(e) => onChangeProfile({ ...profile, academicSubject: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">Grade</label>
              <input
                type="text"
                value={profile.grade}
                onChange={(e) => onChangeProfile({ ...profile, grade: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">Country of education</label>
              <input
                type="text"
                value={profile.countryOfEducation}
                onChange={(e) => onChangeProfile({ ...profile, countryOfEducation: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">English proficiency</label>
              <input
                type="text"
                value={profile.englishProficiency}
                onChange={(e) => onChangeProfile({ ...profile, englishProficiency: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">German proficiency</label>
              <input
                type="text"
                value={profile.germanProficiency}
                onChange={(e) => onChangeProfile({ ...profile, germanProficiency: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">Preferred degree</label>
              <select
                value={profile.preferredDegree}
                onChange={(e) =>
                  onChangeProfile({ ...profile, preferredDegree: e.target.value as 'bachelor' | 'master' })
                }
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              >
                <option value="bachelor">Bachelor</option>
                <option value="master">Master</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">Maximum tuition budget (€/sem)</label>
              <input
                type="number"
                min={0}
                value={profile.maxTuitionBudget}
                onChange={(e) =>
                  onChangeProfile({ ...profile, maxTuitionBudget: Number(e.target.value) || 0 })
                }
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">Preferred location</label>
              <input
                type="text"
                value={profile.preferredLocation}
                onChange={(e) => onChangeProfile({ ...profile, preferredLocation: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
          </div>
        </div>
      )}

      {/* Matches list */}
      <ul className="mt-5 space-y-3">
        {matches.length === 0 ? (
          <li className="rounded-xl border border-dashed border-slate-700/40 px-4 py-8 text-center text-sm text-[#94A3B8]">
            No matching programmes. Try adjusting your profile.
          </li>
        ) : (
          matches.map((match) => {
            const prog = programmes.find((p) => p.id === match.programmeId);
            if (!prog) return null;
            return (
              <li
                key={match.programmeId}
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
                    <p className="text-xs text-[#94A3B8]">
                      {prog.city}, {prog.federalState}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-semibold text-[#A78BFA]">{match.matchScore}%</p>
                    <p className="text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      Demo recommendation
                    </p>
                  </div>
                </div>

                {match.reasons.length > 0 && (
                  <div className="mt-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                      Matching reasons
                    </p>
                    <ul className="mt-1 space-y-1 text-xs text-[#94A3B8]">
                      {match.reasons.map((r) => (
                        <li key={r} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {match.gaps.length > 0 && (
                  <div className="mt-3">
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                      <AlertCircle className="h-3 w-3" /> Potential gaps
                    </p>
                    <ul className="mt-1 space-y-1 text-xs text-[#94A3B8]">
                      {match.gaps.map((g) => (
                        <li key={g} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-400" />
                          {g}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {match.languageNotes.length > 0 && (
                  <p className="mt-2 text-xs text-[#94A3B8]">
                    <span className="font-medium text-[#F8FAFC]">Language: </span>
                    {match.languageNotes.join(' · ')}
                  </p>
                )}

                {match.missingDocuments.length > 0 && (
                  <p className="mt-2 text-xs text-[#94A3B8]">
                    <span className="font-medium text-[#F8FAFC]">Missing documents: </span>
                    {match.missingDocuments.join(', ')}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => onViewProgramme(prog)}
                  className="mt-3 text-xs font-medium text-[#A78BFA] transition-colors hover:text-[#F8FAFC]"
                >
                  View programme →
                </button>
              </li>
            );
          })
        )}
      </ul>
    </section>
  );
}