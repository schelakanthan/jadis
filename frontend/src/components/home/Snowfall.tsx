'use client';

import { useMemo } from 'react';

/**
 * Pure-CSS snowfall.
 * - Two depth layers (far = small/slow, near = larger/faster)
 * - Randomised per-flake via deterministic seeded values (no hydration mismatch)
 * - Respects prefers-reduced-motion (handled in globals.css)
 * - Non-interactive: pointer-events-none
 */

interface Flake {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

function makeFlakes(count: number, seed: number, minSize: number, maxSize: number, minDur: number, maxDur: number): Flake[] {
  // Deterministic pseudo-random (LCG) so SSR and client match
  let s = seed;
  const rand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  return Array.from({ length: count }, () => ({
    left: rand() * 100,
    size: minSize + rand() * (maxSize - minSize),
    duration: minDur + rand() * (maxDur - minDur),
    delay: -rand() * maxDur,
    drift: (rand() - 0.5) * 80,
    opacity: 0.3 + rand() * 0.6,
  }));
}

export default function Snowfall() {
  const far = useMemo(() => makeFlakes(24, 1337, 1.5, 3, 14, 26), []);
  const near = useMemo(() => makeFlakes(10, 4242, 3, 5.5, 8, 16), []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {/* Far layer — small, slow, dim */}
      {far.map((f, i) => (
        <span
          key={`far-${i}`}
          className="snowflake snowflake-far"
          style={{
            left: `${f.left}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity * 0.7,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            // @ts-expect-error custom property
            '--drift': `${f.drift}px`,
          }}
        />
      ))}
      {/* Near layer — larger, faster, brighter, blurred for depth */}
      {near.map((f, i) => (
        <span
          key={`near-${i}`}
          className="snowflake snowflake-near"
          style={{
            left: `${f.left}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            filter: 'blur(0.6px)',
            // @ts-expect-error custom property
            '--drift': `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}