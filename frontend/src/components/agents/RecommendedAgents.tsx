'use client';

import { Sparkles, ArrowRight } from 'lucide-react';
import type { AgentDefinition, AgentRecommendation } from '../../types/agents';

interface RecommendedAgentsProps {
  recommendations: AgentRecommendation[];
  agents: AgentDefinition[];
  onOpenDetails: (agent: AgentDefinition) => void;
}

const PRIORITY_STYLE: Record<AgentRecommendation['priority'], string> = {
  high: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
  medium: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  low: 'border-slate-700/40 bg-slate-800/40 text-[#94A3B8]',
};

export default function RecommendedAgents({
  recommendations,
  agents,
  onOpenDetails,
}: RecommendedAgentsProps) {
  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#A78BFA]" />
          <div>
            <h2 className="text-lg font-semibold text-[#F8FAFC]">Recommended agents</h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Suggested starting points based on a demo student profile.
            </p>
          </div>
        </div>
        <span className="rounded-full border border-slate-700/40 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#94A3B8]">
          Demo
        </span>
      </div>

      <ul className="mt-5 space-y-3">
        {recommendations.map((rec) => {
          const agent = agents.find((a) => a.id === rec.agentId);
          if (!agent) return null;
          const Icon = agent.icon;
          const isAvailable = agent.availability === 'available';
          return (
            <li
              key={rec.id}
              className="flex flex-col gap-3 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <span
                  className={`inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${agent.accent} text-white`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#F8FAFC]">{agent.name}</p>
                  <p className="mt-0.5 text-xs text-[#94A3B8]">{rec.reason}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:flex-shrink-0">
                <span
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                    PRIORITY_STYLE[rec.priority]
                  }`}
                >
                  {rec.priority} priority
                </span>
                <button
                  type="button"
                  onClick={() => onOpenDetails(agent)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-violet-500/40"
                >
                  Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                {isAvailable && (
                  <button
                    type="button"
                    onClick={() => onOpenDetails(agent)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-3 py-1.5 text-xs font-semibold text-white transition-all hover:brightness-110"
                  >
                    Open
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}