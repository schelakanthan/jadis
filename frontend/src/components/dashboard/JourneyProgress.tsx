'use client';

import { useState } from 'react';
import { CheckCircle2, Circle, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import type { JourneyStage } from '../../types/dashboard';

interface JourneyProgressProps {
  stages: JourneyStage[];
}

const STATUS_META = {
  completed: { label: 'Completed', icon: CheckCircle2, cls: 'text-emerald-400' },
  in_progress: { label: 'In progress', icon: Clock, cls: 'text-[#A78BFA]' },
  not_started: { label: 'Not started', icon: Circle, cls: 'text-[#64748B]' },
} as const;

export default function JourneyProgress({ stages }: JourneyProgressProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const completed = stages.filter((s) => s.status === 'completed').length;
  const total = stages.length;
  const overall = Math.round((completed / total) * 100);

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">Your Germany Journey</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Track every stage of your relocation from research to student life.
          </p>
        </div>
        <span className="rounded-full border border-slate-700/40 px-2.5 py-1 text-xs font-medium text-[#A78BFA]">
          {overall}% complete
        </span>
      </div>

      {/* overall bar */}
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-700/40">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] transition-all duration-500"
          style={{ width: `${overall}%` }}
        />
      </div>

      <ol className="mt-6 space-y-2">
        {stages.map((stage) => {
          const meta = STATUS_META[stage.status];
          const Icon = meta.icon;
          const isOpen = expanded === stage.id;
          return (
            <li key={stage.id} className="rounded-xl border border-slate-700/30 bg-[#0E1422]">
              <button
                type="button"
                onClick={() => setExpanded(isOpen ? null : stage.id)}
                className="flex w-full items-center gap-3 px-4 py-3 text-left"
                aria-expanded={isOpen}
              >
                <Icon className={`h-4 w-4 flex-shrink-0 ${meta.cls}`} />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-[#F8FAFC]">
                      {stage.order}. {stage.title}
                    </span>
                    <span className="rounded-full border border-slate-700/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      {meta.label}
                    </span>
                  </span>
                  <span className="mt-1 block text-xs text-[#94A3B8]">{stage.description}</span>
                </span>
                <span className="hidden items-center gap-2 sm:flex">
                  <span className="text-xs text-[#94A3B8]">
                    {stage.tasksDone}/{stage.tasksTotal} tasks
                  </span>
                  <span className="w-16">
                    <span className="block h-1.5 overflow-hidden rounded-full bg-slate-700/40">
                      <span
                        className="block h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#6366F1]"
                        style={{ width: `${stage.progress}%` }}
                      />
                    </span>
                  </span>
                </span>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 flex-shrink-0 text-[#94A3B8]" />
                ) : (
                  <ChevronDown className="h-4 w-4 flex-shrink-0 text-[#94A3B8]" />
                )}
              </button>

              {isOpen && (
                <div className="border-t border-slate-700/30 px-4 py-3">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-[#94A3B8]">Progress</span>
                    <span className="font-medium text-[#F8FAFC]">{stage.progress}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-700/40">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#6366F1]"
                      style={{ width: `${stage.progress}%` }}
                    />
                  </div>
                  <p className="mt-3 text-xs text-[#94A3B8]">
                    {stage.tasksDone} of {stage.tasksTotal} tasks completed in this stage.
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <p className="mt-4 text-[11px] text-[#64748B]">
        Demonstration data — journey progress will be personalised once your profile and agents are connected.
      </p>
    </section>
  );
}