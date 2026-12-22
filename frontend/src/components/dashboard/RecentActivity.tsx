'use client';

import { User, ListChecks, Bot, FileText, GraduationCap } from 'lucide-react';
import type { ActivityItem, ActivityKind } from '../../types/dashboard';

interface RecentActivityProps {
  items: ActivityItem[];
}

const KIND_META: Record<ActivityKind, { icon: typeof User; cls: string }> = {
  profile: { icon: User, cls: 'text-emerald-400 bg-emerald-500/10' },
  task: { icon: ListChecks, cls: 'text-amber-400 bg-amber-500/10' },
  agent: { icon: Bot, cls: 'text-[#A78BFA] bg-violet-500/10' },
  document: { icon: FileText, cls: 'text-sky-400 bg-sky-500/10' },
  application: { icon: GraduationCap, cls: 'text-indigo-300 bg-indigo-500/10' },
};

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function RecentActivity({ items }: RecentActivityProps) {
  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[#F8FAFC]">Recent Activity</h2>
        <span className="rounded-full border border-slate-700/40 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#94A3B8]">
          Demo data
        </span>
      </div>

      <ol className="mt-4 space-y-3">
        {items.map((item) => {
          const meta = KIND_META[item.kind];
          const Icon = meta.icon;
          return (
            <li key={item.id} className="flex items-start gap-3">
              <span
                className={`inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg ${meta.cls}`}
              >
                <Icon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[#F8FAFC]">{item.title}</p>
                <p className="text-xs text-[#94A3B8]">{item.description}</p>
              </div>
              <span className="flex-shrink-0 text-[11px] text-[#64748B]">
                {timeAgo(item.timestamp)}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}