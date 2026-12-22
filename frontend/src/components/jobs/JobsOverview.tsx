'use client';

import { Briefcase, Bookmark, FileText, Calendar } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface JobsOverviewProps {
  recommendedJobs: number;
  savedJobs: number;
  activeApplications: number;
  upcomingInterviews: number;
}

interface OverviewCard {
  id: string;
  title: string;
  value: number;
  label: string;
  icon: LucideIcon;
  accent: string;
}

export default function JobsOverview({
  recommendedJobs,
  savedJobs,
  activeApplications,
  upcomingInterviews,
}: JobsOverviewProps) {
  const cards: OverviewCard[] = [
    {
      id: 'recommended',
      title: 'Recommended jobs',
      value: recommendedJobs,
      label: 'matched to profile',
      icon: Briefcase,
      accent: 'from-violet-500/20 to-indigo-500/20 text-[#A78BFA]',
    },
    {
      id: 'saved',
      title: 'Saved jobs',
      value: savedJobs,
      label: 'in your list',
      icon: Bookmark,
      accent: 'from-indigo-500/20 to-blue-500/20 text-indigo-300',
    },
    {
      id: 'active',
      title: 'Active applications',
      value: activeApplications,
      label: 'in progress',
      icon: FileText,
      accent: 'from-amber-500/20 to-orange-500/20 text-amber-300',
    },
    {
      id: 'interviews',
      title: 'Upcoming interviews',
      value: upcomingInterviews,
      label: 'scheduled',
      icon: Calendar,
      accent: 'from-emerald-500/20 to-teal-500/20 text-emerald-300',
    },
  ];

  return (
    <section aria-label="Employment overview" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className="rounded-2xl border border-slate-700/30 bg-[#111827] p-5 transition-colors hover:border-violet-500/30"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                  {card.title}
                </p>
                <p className="mt-2 text-2xl font-semibold text-[#F8FAFC]">{card.value}</p>
                <p className="text-xs text-[#94A3B8]">{card.label}</p>
              </div>
              <span
                className={`inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${card.accent}`}
              >
                <Icon className="h-4 w-4" />
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
}