'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, Circle, Wrench } from 'lucide-react';
import type { Agent } from '../../types/dashboard';

interface AgentCardsProps {
  agents: Agent[];
}

const STATUS_META = {
  available: { label: 'Available', icon: CheckCircle2, cls: 'text-emerald-400' },
  busy: { label: 'Busy', icon: Circle, cls: 'text-amber-400' },
  maintenance: { label: 'Maintenance', icon: Wrench, cls: 'text-[#94A3B8]' },
} as const;

export default function AgentCards({ agents }: AgentCardsProps) {
  return (
    <section aria-label="AI agents">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">Specialised AI Agents</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Six focused agents working together on your Germany journey.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {agents.map((agent) => {
          const Icon = agent.icon;
          const status = STATUS_META[agent.status];
          const StatusIcon = status.icon;
          return (
            <article
              key={agent.id}
              className="group relative overflow-hidden rounded-2xl border border-slate-700/30 bg-[#111827] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/40"
            >
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${agent.accent} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20`}
                aria-hidden="true"
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${agent.accent} text-white`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className={`inline-flex items-center gap-1.5 text-xs ${status.cls}`}>
                    <StatusIcon className="h-3.5 w-3.5" />
                    {status.label}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold text-[#F8FAFC]">{agent.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{agent.description}</p>

                <ul className="mt-3 space-y-1.5">
                  {agent.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-2 text-xs text-[#94A3B8]">
                      <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-[#A78BFA]" />
                      {cap}
                    </li>
                  ))}
                </ul>

                <Link
                  href={agent.route}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#A78BFA] transition-colors hover:text-[#F8FAFC]"
                >
                  Open agent
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}