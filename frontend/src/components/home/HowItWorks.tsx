'use client';

import { useEffect, useRef, useState } from 'react';
import { Compass, Brain, ListChecks, TrendingUp } from 'lucide-react';

const STEPS = [
  { n: '01', title: 'Discover', description: 'Tell JADIS about your goals, qualifications and situation.', icon: Compass },
  { n: '02', title: 'Understand', description: 'Your AI ecosystem helps identify the important steps in your journey.', icon: Brain },
  { n: '03', title: 'Take Action', description: 'Discover opportunities, prepare documents and organise your applications.', icon: ListChecks },
  { n: '04', title: 'Progress', description: 'Track your progress and move towards your future in Germany.', icon: TrendingUp },
];

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

export default function HowItWorks() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="how-it-works" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#A5D8F3]/25 bg-[#0A1221]/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#A5D8F3]">
            How JADIS Works
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
            A clear path through a complex world.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B8C7D9]">
            Four steps that turn a thousand open questions into a single guided journey.
          </p>
        </div>

        <div ref={ref} className="relative mt-20">
          {/* Journey line — desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-7 hidden h-[2px] lg:block"
          >
            <div className="mx-auto h-full max-w-5xl overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#67E8F9] via-[#8B5CF6] to-[#67E8F9] transition-all duration-[1600ms] ease-out"
                style={{ width: visible ? '100%' : '0%' }}
              />
            </div>
          </div>

          <ol className="relative grid gap-12 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step, i) => (
              <li
                key={step.n}
                className="relative flex flex-col items-start transition-all duration-700 ease-out"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(24px)',
                  transitionDelay: `${i * 150}ms`,
                }}
              >
                {/* Node */}
                <div className="node-pulse relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#A5D8F3]/40 bg-[#050914] text-[#A5D8F3]">
                  <step.icon className="h-5 w-5" />
                </div>
                <span className="mt-5 text-xs font-semibold tracking-[0.25em] text-[#A5D8F3]">{step.n}</span>
                <h3 className="mt-1.5 text-lg font-semibold text-[#F8FAFC]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8C7D9]">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}