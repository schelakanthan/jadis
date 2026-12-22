'use client';

import type { DashboardStats } from '../../types/dashboard';

interface OverviewCardsProps {
  stats: DashboardStats;
}

const ACCENT_MAP: Record<string, string> = {
  violet: 'from-violet-500/20 to-indigo-500/20 text-[#A78BFA]',
  indigo: 'from-indigo-500/20 to-blue-500/20 text-indigo-300',
  emerald: 'from-emerald-500/20 to-teal-500/20 text-emerald-300',
  amber: 'from-amber-500/20 to-orange-500/20 text-amber-300',
  rose: 'from-rose-500/20 to-pink-500/20 text-rose-300',
};

export default function OverviewCards({ stats }: OverviewCardsProps) {
  const cards = [stats.applications, stats.documents, stats.tasks, stats.agents];

  return (
    <section aria-label="Overview statistics" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        const accent = ACCENT_MAP[card.accent] ?? ACCENT_MAP.violet;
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
                <p className="mt-2 text-2xl font-semibold text-[#F8FAFC]">{card.primary}</p>
                <p className="text-xs text-[#94A3B8]">{card.primaryLabel}</p>
              </div>
              <span
                className={`inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${accent}`}
              >
                <Icon className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-700/30 pt-3 text-xs">
              <div>
                <span className="font-medium text-[#F8FAFC]">{card.secondary}</span>{' '}
                <span className="text-[#94A3B8]">{card.secondaryLabel}</span>
              </div>
              {card.tertiary && (
                <div>
                  <span className="font-medium text-[#F8FAFC]">{card.tertiary}</span>{' '}
                  <span className="text-[#94A3B8]">{card.tertiaryLabel}</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}