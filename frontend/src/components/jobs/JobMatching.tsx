'use client';

import { useState } from 'react';
import { Target, User as UserIcon, AlertCircle } from 'lucide-react';
import type {
  Job,
  JobMatch,
  StudentCareerProfile,
} from '../../types/jobs';

interface JobMatchingProps {
  profile: StudentCareerProfile;
  matches: JobMatch[];
  jobs: Job[];
  onChangeProfile: (profile: StudentCareerProfile) => void;
  onViewJob: (job: Job) => void;
}

export default function JobMatching({
  profile,
  matches,
  jobs,
  onChangeProfile,
  onViewJob,
}: JobMatchingProps) {
  const [editing, setEditing] = useState(false);

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-[#A78BFA]" />
          <div>
            <h2 className="text-lg font-semibold text-[#F8FAFC]">Jobs matched to your profile</h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Demo match scores — not a hiring probability. Illustrative recommendations only.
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

      {editing && (
        <div className="mt-4 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
            Demo career profile
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-xs text-[#94A3B8]">Education</label>
              <input
                type="text"
                value={profile.education}
                onChange={(e) => onChangeProfile({ ...profile, education: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">Degree subject</label>
              <input
                type="text"
                value={profile.degreeSubject}
                onChange={(e) => onChangeProfile({ ...profile, degreeSubject: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">Work experience</label>
              <input
                type="text"
                value={profile.workExperience}
                onChange={(e) => onChangeProfile({ ...profile, workExperience: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">Technical skills (comma-separated)</label>
              <input
                type="text"
                value={profile.technicalSkills.join(', ')}
                onChange={(e) =>
                  onChangeProfile({
                    ...profile,
                    technicalSkills: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                  })
                }
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">German level</label>
              <select
                value={profile.germanLevel}
                onChange={(e) =>
                  onChangeProfile({ ...profile, germanLevel: e.target.value as StudentCareerProfile['germanLevel'] })
                }
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              >
                {['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'Native'].map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">English level</label>
              <select
                value={profile.englishLevel}
                onChange={(e) =>
                  onChangeProfile({ ...profile, englishLevel: e.target.value as StudentCareerProfile['englishLevel'] })
                }
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              >
                {['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'Native'].map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">Desired weekly hours</label>
              <input
                type="number"
                min={1}
                max={40}
                value={profile.desiredWeeklyHours}
                onChange={(e) =>
                  onChangeProfile({ ...profile, desiredWeeklyHours: Number(e.target.value) || 20 })
                }
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">Salary expectation (€/h)</label>
              <input
                type="number"
                min={0}
                value={profile.salaryExpectation}
                onChange={(e) =>
                  onChangeProfile({ ...profile, salaryExpectation: Number(e.target.value) || 0 })
                }
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8]">Preferred cities (comma-separated)</label>
              <input
                type="text"
                value={profile.preferredCities.join(', ')}
                onChange={(e) =>
                  onChangeProfile({
                    ...profile,
                    preferredCities: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                  })
                }
                className="mt-1 w-full rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              />
            </div>
          </div>
        </div>
      )}

      <ul className="mt-5 space-y-3">
        {matches.length === 0 ? (
          <li className="rounded-xl border border-dashed border-slate-700/40 px-4 py-8 text-center text-sm text-[#94A3B8]">
            No matching jobs. Try adjusting your profile.
          </li>
        ) : (
          matches.map((match) => {
            const job = jobs.find((j) => j.id === match.jobId);
            if (!job) return null;
            return (
              <li
                key={match.jobId}
                className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-[#A78BFA]">
                      {job.companyName}
                    </p>
                    <h3 className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">{job.title}</h3>
                    <p className="text-xs text-[#94A3B8]">{job.city}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-semibold text-[#A78BFA]">{match.matchScore}%</p>
                    <p className="text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      Demo match
                    </p>
                  </div>
                </div>

                {match.matchingSkills.length > 0 && (
                  <p className="mt-2 text-xs text-[#94A3B8]">
                    <span className="font-medium text-[#F8FAFC]">Matching skills: </span>
                    {match.matchingSkills.join(', ')}
                  </p>
                )}
                {match.missingSkills.length > 0 && (
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    <span className="font-medium text-amber-300">Missing skills: </span>
                    {match.missingSkills.join(', ')}
                  </p>
                )}
                <p className="mt-1 text-xs text-[#94A3B8]">
                  <span className="font-medium text-[#F8FAFC]">Language: </span>
                  {match.languageCompatibility}
                </p>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  <span className="font-medium text-[#F8FAFC]">Location: </span>
                  {match.locationCompatibility}
                </p>

                {match.suggestions.length > 0 && (
                  <div className="mt-2">
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                      <AlertCircle className="h-3 w-3" /> Suggestions
                    </p>
                    <ul className="mt-1 space-y-1 text-xs text-[#94A3B8]">
                      {match.suggestions.map((s) => (
                        <li key={s} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-400" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => onViewJob(job)}
                  className="mt-3 text-xs font-medium text-[#A78BFA] transition-colors hover:text-[#F8FAFC]"
                >
                  View job →
                </button>
              </li>
            );
          })
        )}
      </ul>
    </section>
  );
}