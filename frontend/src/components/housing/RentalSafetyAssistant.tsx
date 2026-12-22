'use client';

import { useState } from 'react';
import { Shield, CheckCircle2, X } from 'lucide-react';
import { SAFETY_TIPS } from '../../lib/housing/mock-data';

const SUSPICIOUS_KEYWORDS = [
  'western union',
  'moneygram',
  'bitcoin',
  'crypto',
  'gift card',
  'wire transfer',
  'pay before',
  'deposit before viewing',
  'send money now',
  'i am abroad',
  "i'm abroad",
  'cannot show the apartment',
  "can't show the apartment",
  'urgent payment',
  'immediate payment',
];

interface AnalysisResult {
  matched: string[];
  risk: 'low' | 'medium' | 'high';
}

export default function RentalSafetyAssistant() {
  const [checkerOpen, setCheckerOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const runCheck = () => {
    const text = message.toLowerCase();
    const matched = SUSPICIOUS_KEYWORDS.filter((kw) => text.includes(kw));
    let risk: AnalysisResult['risk'] = 'low';
    if (matched.length >= 2) risk = 'high';
    else if (matched.length === 1) risk = 'medium';
    setResult({ matched, risk });
  };

  const close = () => {
    setCheckerOpen(false);
    setMessage('');
    setResult(null);
  };

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <Shield className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-400" />
          <div>
            <h2 className="text-lg font-semibold text-[#F8FAFC]">Rental safety assistant</h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Common warning signs of rental scams in Germany.
            </p>
          </div>
        </div>
      </div>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {SAFETY_TIPS.map((tip) => {
          const Icon = tip.icon;
          return (
            <li
              key={tip.id}
              className="flex items-start gap-3 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4"
            >
              <span className="mt-0.5 inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#F8FAFC]">{tip.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">{tip.description}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-6">
        <button
          type="button"
          onClick={() => setCheckerOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-200 transition-colors hover:bg-amber-500/20"
        >
          <Shield className="h-4 w-4" />
          Check a suspicious rental message
        </button>
      </div>

      {checkerOpen && (
        <div className="mt-4 rounded-xl border border-slate-700/40 bg-[#0E1422] p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#F8FAFC]">Message checker (demo)</p>
            <button
              type="button"
              onClick={close}
              aria-label="Close checker"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-slate-800/40 hover:text-[#F8FAFC]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2 text-xs text-[#94A3B8]">
            Paste a suspicious rental message below. This demo checks for a small set of common scam
            keywords — it is not a real verification service.
          </p>

          <textarea
            rows={4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setResult(null);
            }}
            placeholder="Paste the rental message here…"
            aria-label="Suspicious rental message"
            className="mt-3 w-full resize-none rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-amber-500/60"
          />

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={runCheck}
              disabled={!message.trim()}
              className="rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-sm font-semibold text-white transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Check message
            </button>
            <button
              type="button"
              onClick={() => {
                setMessage('');
                setResult(null);
              }}
              className="rounded-lg border border-slate-700/40 px-4 py-2 text-sm text-[#94A3B8] hover:text-[#F8FAFC]"
            >
              Clear
            </button>
          </div>

          {result && (
            <div
              className={`mt-4 rounded-lg border px-3 py-2.5 text-sm ${
                result.risk === 'high'
                  ? 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                  : result.risk === 'medium'
                    ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                    : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
              }`}
            >
              <p className="inline-flex items-center gap-2 font-medium">
                {result.risk === 'low' ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <Shield className="h-4 w-4" />
                )}
                Risk level: {result.risk}
              </p>
              {result.matched.length > 0 ? (
                <p className="mt-1 text-xs">
                  Matched phrases: {result.matched.map((k) => `"${k}"`).join(', ')}. Be cautious and
                  verify the landlord through legitimate channels before paying anything.
                </p>
              ) : (
                <p className="mt-1 text-xs">
                  No common scam keywords were detected in this demo check. This does not guarantee the
                  message is safe — always verify the landlord and property independently.
                </p>
              )}
            </div>
          )}

          <p className="mt-3 text-[11px] text-[#64748B]">
            This checker is a frontend-only demonstration. No real verification service is connected.
          </p>
        </div>
      )}
    </section>
  );
}