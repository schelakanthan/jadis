'use client';

import { Activity as ActivityIcon } from 'lucide-react';
import type { AgentActivityItem } from '../../types/agents';

interface AgentActivityProps {
  items: AgentActivityItem[];
}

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

export default function AgentActivity({ items }: AgentActivityProps) {
  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ActivityIcon className="h-4 w-4 text-[#A78BFA]" />
          <h2 className="text-lg font-semibold text-[#F8FAFC]">Recent activity</h2>
        </div>
        <span className="rounded-full border border-slate-700/40 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#94A3B8]">
          Sample data
        </span>
      </div>

      <ol className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-3">
            <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-[#8B5CF6]" />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-[#F8FAFC]">
                <span className="font-medium">{item.agentName}</span>
                {' — '}
                {item.action}
              </p>
              <p className="mt-0.5 text-[11px] text-[#64748B]">{timeAgo(item.timestamp)}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-4 text-[11px] text-[#64748B]">
        Sample activity only — no real agent events are tracked in this prototype.
      </p>
    </section>
  );
}