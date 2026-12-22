'use client';

import { ArrowDown } from 'lucide-react';
import type { AgentDefinition } from '../../types/agents';
import { JOURNEY_ORDER } from '../../lib/agents/mock-data';

interface StudentJourneyProps {
  agents: AgentDefinition[];
}

export default function StudentJourney({ agents }: StudentJourneyProps) {
  const ordered = JOURNEY_ORDER.map((id) => agents.find((a) => a.id === id)).filter(
    (a): a is AgentDefinition => a !== undefined
  );

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">Your Connected Student Journey</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            How the six agents are designed to support one international student&apos;s journey.
          </p>
        </div>
      </div>

      <ol className="mt-6 space-y-2">
        {ordered.map((agent, index) => {
          const Icon = agent.icon;
          const isAvailable = agent.availability === 'available';
          return (
            <li key={agent.id}>
              <div className="flex items-start gap-3 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
                <span
                  className={`inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${agent.accent} text-white`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-[#A78BFA]">
                      Step {index + 1}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] ${
                        isAvailable
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                          : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                      }`}
                    >
                      {isAvailable ? 'Available' : 'Coming soon'}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#F8FAFC]">{agent.name}</p>
                  <p className="mt-0.5 text-xs text-[#94A3B8]">{agent.description}</p>
                </div>
              </div>
              {index < ordered.length - 1 && (
                <div className="flex justify-center py-1">
                  <ArrowDown className="h-4 w-4 text-[#64748B]" />
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-5 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
        <p className="text-xs leading-relaxed text-[#94A3B8]">
          <span className="font-medium text-[#F8FAFC]">Note: </span>
          These agents are designed to share appropriate student-profile context through a future common
          platform. Integrations between agents are not yet implemented — each agent currently operates
          independently with its own demo data.
        </p>
      </div>
    </section>
  );
}