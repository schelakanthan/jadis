'use client';

import { Pencil, MapPin, GraduationCap, Calendar } from 'lucide-react';
import type { StudentProfile } from '../../types/dashboard';

interface WelcomeSectionProps {
  profile: StudentProfile;
  onEditProfile: () => void;
}

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

function formatToday(): string {
  return new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function WelcomeSection({ profile, onEditProfile }: WelcomeSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
              {greeting()}, {profile.firstName}
            </h1>
            {profile.isDemo && (
              <span className="rounded-full border border-slate-700/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#94A3B8]">
                Demo data
              </span>
            )}
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
            Your Germany journey is progressing. Here&apos;s your personalised overview.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#94A3B8]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {formatToday()}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5" />
              {profile.status}
            </span>
            {profile.university && (
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5" />
                {profile.university}
              </span>
            )}
            {profile.city && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {profile.city}, Germany
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onEditProfile}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-700/40 bg-[#0E1422] px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-violet-500/40 hover:bg-[#111827]"
        >
          <Pencil className="h-4 w-4" />
          Edit profile
        </button>
      </div>
    </section>
  );
}