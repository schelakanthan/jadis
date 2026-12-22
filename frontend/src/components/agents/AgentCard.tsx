'use client';

import { ArrowRight, CheckCircle2, Circle, Sparkles } from 'lucide-react';
import type { AgentDefinition } from '../../types/agents';

interface AgentCardProps {
  agent: AgentDefinition;
  onOpenDetails: () => void;
  onOpenAgent: () => void;
}

export default function AgentCard({ agent, onOpenDetails, onOpenAgent }: AgentCardProps) {
  const Icon = agent.icon;
  const isAvailable = agent.availability === 'available';

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-700/30 bg-[#111827] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/40">
      {/* Hover glow */}
      <div
        className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${agent.accent} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20`}
        aria-hidden="true"
      />

      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <span
            className={`inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${agent.accent} text-white shadow-lg`}
          >
            <Icon className="h-5 w-5" />
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium ${
              isAvailable
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
            }`}
          >
            {isAvailable ? (
              <>
                <CheckCircle2 className="h-3 w-3" /> Available
              </>
            ) : (
              <>
                <Circle className="h-3 w-3" /> Coming soon
              </>
            )}
          </span>
        </div>

        {/* Category */}
        <p className="mt-4 text-[11px] font-medium uppercase tracking-wider text-[#A78BFA]">
          {agent.category}
        </p>

        {/* Name */}
        <h3 className="mt-1 text-base font-semibold text-[#F8FAFC]">{agent.name}</h3>

        {/* Description */}
        <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{agent.description}</p>

        {/* Highlighted capabilities */}
        <ul className="mt-3 space-y-1.5">
          {agent.highlightedCapabilities.map((cap) => (
            <li key={cap} className="flex items-center gap-2 text-xs text-[#94A3B8]">
              <Sparkles className="h-3 w-3 flex-shrink-0 text-[#A78BFA]" />
              {cap}
            </li>
          ))}
        </ul>

        {/* Stats */}
        <p className="mt-3 text-[11px] text-[#64748B]">
          {agent.capabilities.length} supported feature{agent.capabilities.length === 1 ? '' : 's'}
        </p>

        {/* Actions */}
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={onOpenDetails}
            className="flex-1 rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-violet-500/40"
          >
            More details
          </button>
          <button
            type="button"
            onClick={onOpenAgent}
            disabled={!isAvailable}
            className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
              isAvailable
                ? 'bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-white hover:brightness-110'
                : 'cursor-not-allowed border border-slate-700/40 bg-[#0E1422] text-[#64748B]'
            }`}
          >
            {isAvailable ? (
              <span className="inline-flex items-center justify-center gap-1.5">
                Open agent
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            ) : (
              'Coming soon'
            )}
          </button>
        </div>
      </div>
    </article>
  );
}