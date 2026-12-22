'use client';

import { useEffect } from 'react';
import { X, CheckCircle2, Circle, ArrowRight, Sparkles, Plug } from 'lucide-react';
import type { AgentDefinition } from '../../types/agents';

interface AgentDetailsProps {
  agent: AgentDefinition | null;
  onClose: () => void;
  onOpenAgent: () => void;
}

export default function AgentDetails({ agent, onClose, onOpenAgent }: AgentDetailsProps) {
  useEffect(() => {
    if (!agent) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [agent, onClose]);

  if (!agent) return null;

  const Icon = agent.icon;
  const isAvailable = agent.availability === 'available';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Agent details: ${agent.name}`}
    >
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />

      <div className="relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-2xl border border-slate-700/40 bg-[#111827] shadow-2xl sm:max-w-2xl sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-700/30 p-5">
          <div className="flex items-start gap-3">
            <span
              className={`inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${agent.accent} text-white shadow-lg`}
            >
              <Icon className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#A78BFA]">
                {agent.category}
              </p>
              <h2 className="mt-0.5 text-lg font-semibold text-[#F8FAFC]">{agent.name}</h2>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs">
                {isAvailable ? (
                  <span className="inline-flex items-center gap-1 text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Available
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-amber-300">
                    <Circle className="h-3.5 w-3.5" /> Coming soon
                  </span>
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg text-[#94A3B8] transition-colors hover:bg-slate-800/40 hover:text-[#F8FAFC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {/* Description */}
          <section className="mb-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Description
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F8FAFC]">{agent.description}</p>
          </section>

          {/* Purpose */}
          <section className="mb-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Purpose
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F8FAFC]">{agent.purpose}</p>
          </section>

          {/* Capabilities */}
          <section className="mb-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Capabilities
            </h3>
            <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {agent.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2 text-sm text-[#F8FAFC]">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[#A78BFA]" />
                  {cap}
                </li>
              ))}
            </ul>
          </section>

          {/* Example questions */}
          <section className="mb-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Example questions
            </h3>
            <ul className="mt-2 space-y-1.5">
              {agent.exampleQuestions.map((q) => (
                <li key={q} className="rounded-lg border border-slate-700/30 bg-[#0E1422] px-3 py-2 text-xs text-[#94A3B8]">
                  &ldquo;{q}&rdquo;
                </li>
              ))}
            </ul>
          </section>

          {/* Current implementation status */}
          <section className="mb-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Current implementation status
            </h3>
            <div className="mt-2 rounded-xl border border-slate-700/30 bg-[#0E1422] p-3">
              {isAvailable ? (
                <p className="text-sm text-[#F8FAFC]">
                  <span className="text-emerald-300">Frontend page available</span> at{' '}
                  <code className="rounded bg-[#111827] px-1.5 py-0.5 text-xs text-[#A78BFA]">
                    {agent.route}
                  </code>
                  . The page runs on demo data — a real AI backend is not connected yet.
                </p>
              ) : (
                <p className="text-sm text-[#F8FAFC]">
                  <span className="text-amber-300">Coming soon.</span> This agent does not yet have an
                  implemented frontend page. It is planned for future development.
                </p>
              )}
            </div>
          </section>

          {/* Future integrations */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Future integrations
            </h3>
            <ul className="mt-2 space-y-1.5">
              {agent.futureIntegrations.map((i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#94A3B8]">
                  <Plug className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[#64748B]" />
                  {i}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Footer */}
        {isAvailable && (
          <div className="border-t border-slate-700/30 bg-[#0E1422] p-4">
            <button
              type="button"
              onClick={onOpenAgent}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
            >
              Open agent
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}