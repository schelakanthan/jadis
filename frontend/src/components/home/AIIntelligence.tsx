'use client';

import { useEffect, useRef, useState } from 'react';
import {
  GraduationCap,
  Home as HomeIcon,
  Briefcase,
  ShieldCheck,
  Languages,
  Compass,
  Sparkles,
} from 'lucide-react';

const NODES = [
  { label: 'University', icon: GraduationCap, angle: -90 },
  { label: 'Housing', icon: HomeIcon, angle: -30 },
  { label: 'Jobs', icon: Briefcase, angle: 30 },
  { label: 'Immigration', icon: ShieldCheck, angle: 90 },
  { label: 'Language', icon: Languages, angle: 150 },
  { label: 'Student Life', icon: Compass, angle: 210 },
];

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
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

export default function AIIntelligence() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  // SVG geometry: viewBox 0 0 600 600, hub at (300,300), radius 210
  const R = 210;
  const hub = { x: 300, y: 300 };

  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(139,92,246,0.15)_0%,_transparent_65%)] blur-2xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#A5D8F3]/25 bg-[#0A1221]/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#A5D8F3]">
            AI Intelligence
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
            Six Agents. One Intelligent Ecosystem.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B8C7D9]">
            Six specialised agents connect to a central JADIS intelligence hub — the orchestration layer where context,
            progress and next steps come together.
          </p>
        </div>

        {/* Diagram — FIX: explicit square via aspect-square */}
        <div ref={ref} className="mt-16 flex justify-center">
          <div className="relative aspect-square w-full max-w-[560px]">
            {/* SVG connections — now fills a square container */}
            <svg
              viewBox="0 0 600 600"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="conn-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.65" />
                  <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#67E8F9" stopOpacity="0.65" />
                </linearGradient>
              </defs>

              {/* faint ring connecting the six nodes */}
              <circle
                cx={hub.x}
                cy={hub.y}
                r={R}
                fill="none"
                stroke="rgba(165,216,243,0.12)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />

              {NODES.map((node, i) => {
                const rad = (node.angle * Math.PI) / 180;
                const x = hub.x + R * Math.cos(rad);
                const y = hub.y + R * Math.sin(rad);
                return (
                  <line
                    key={node.label}
                    x1={hub.x}
                    y1={hub.y}
                    x2={x}
                    y2={y}
                    stroke="url(#conn-grad)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    style={{
                      strokeDasharray: 400,
                      strokeDashoffset: visible ? 0 : 400,
                      opacity: visible ? 1 : 0,
                      transition: `stroke-dashoffset 1100ms ease ${i * 120}ms, opacity 400ms ease ${i * 120}ms`,
                    }}
                  />
                );
              })}
            </svg>

            {/* Hub — centered */}
            <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-full border border-[#A5D8F3]/50 bg-[#0A1221] shadow-[0_0_50px_rgba(139,92,246,0.55)]">
                <Sparkles className="h-6 w-6 text-[#A5D8F3]" />
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DDE8F0]">
                  JADIS
                </span>
                <span className="text-[8px] uppercase tracking-[0.18em] text-[#A5D8F3]/70">Core</span>
              </div>
            </div>

            {/* Agent nodes — positioned by percentage of the square */}
            {NODES.map((node, i) => {
              const rad = (node.angle * Math.PI) / 180;
              const x = hub.x + R * Math.cos(rad);
              const y = hub.y + R * Math.sin(rad);
              const leftPct = (x / 600) * 100;
              const topPct = (y / 600) * 100;
              return (
                <div
                  key={node.label}
                  className="absolute z-10 flex flex-col items-center"
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    // FIX: apply both centering and scale in a single transform
                    transform: `translate(-50%, -50%) scale(${visible ? 1 : 0.7})`,
                    opacity: visible ? 1 : 0,
                    transition: `opacity 600ms ease ${i * 140}ms, transform 600ms ease ${i * 140}ms`,
                  }}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#0A1221]/90 text-[#A5D8F3] shadow-lg shadow-black/40 backdrop-blur-md">
                    <node.icon className="h-5 w-5" />
                  </div>
                  <span className="mt-2 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.14em] text-[#B8C7D9]">
                    {node.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Caption */}
        <p className="mx-auto mt-10 max-w-2xl rounded-2xl border border-white/10 bg-[#0A1221]/60 p-4 text-center text-xs leading-relaxed text-[#B8C7D9]">
          The diagram illustrates the intended orchestration architecture: a central intelligence layer that coordinates
          context across six specialised agents. Cross-agent orchestration is a design goal — where an individual agent
          is available today, it operates independently on your behalf.
        </p>
      </div>
    </section>
  );
}