'use client';

import { useState } from 'react';
import { Sparkles, Send } from 'lucide-react';

const SAMPLES = [
  {
    q: 'I want to study AI in Germany.',
    a: 'Great starting point. JADIS would begin by reviewing English-taught AI and machine-learning programmes across German universities, comparing admission requirements and tuition models, and drafting an application checklist tailored to your qualifications.',
  },
  {
    q: 'Help me find an apartment.',
    a: 'The Housing Agent would help you shortlist WG rooms and apartments, understand rental contracts, and prepare the documents landlords expect — then guide you through arranging viewings and communicating in German.',
  },
  {
    q: 'Find student jobs in Leipzig.',
    a: 'The Jobs Agent would look for Werkstudent roles, internships and Minijobs matching your schedule and skills, then help tailor your CV and cover letter to German market conventions.',
  },
  {
    q: 'Explain Anmeldung.',
    a: 'Anmeldung is the mandatory registration of your residence with the local Meldebehörde after moving in. The Germany Guide Agent would walk you through the required documents, the appointment process, and common pitfalls — step by step.',
  },
  {
    q: 'Help me improve my German.',
    a: 'The Language Agent would build a practical learning path focused on everyday situations in Germany — appointments, shopping, university life and workplace communication.',
  },
];

export default function InteractiveDemo() {
  const [selected, setSelected] = useState<number>(0);
  const [input, setInput] = useState('');
  const [customAnswer, setCustomAnswer] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setCustomAnswer(
      'This is a frontend demonstration. In the full JADIS experience, this question would be routed to the relevant specialist agent and answered using real data and tools.'
    );
    setInput('');
    setSelected(-1);
  };

  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#A5D8F3]/25 bg-[#0A1221]/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#A5D8F3]">
            Interactive Preview
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
            Ask JADIS Anything.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B8C7D9]">
            Choose a question to see how JADIS would guide you. This is a clearly labelled sample preview — not a live
            AI response.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#0A1221]/80 shadow-2xl shadow-black/40 backdrop-blur-md">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#67E8F9] text-[#050914]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F8FAFC]">JADIS Assistant</p>
              <p className="text-[11px] text-[#A5D8F3]/80">Sample preview · not live AI</p>
            </div>
            <span className="ml-auto rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] text-[#B8C7D9]">
              Demo
            </span>
          </div>

          {/* Suggested questions */}
          <div className="border-b border-white/10 p-4">
            <p className="mb-2 text-[11px] uppercase tracking-[0.18em] text-[#A5D8F3]/80">Try a question</p>
            <div className="flex flex-wrap gap-2">
              {SAMPLES.map((s, i) => (
                <button
                  key={s.q}
                  type="button"
                  onClick={() => {
                    setSelected(i);
                    setCustomAnswer(null);
                  }}
                  className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                    selected === i
                      ? 'border-[#A5D8F3]/60 bg-[#8B5CF6]/25 text-[#F8FAFC]'
                      : 'border-white/15 bg-white/5 text-[#B8C7D9] hover:border-[#A5D8F3]/40 hover:text-[#F8FAFC]'
                  }`}
                >
                  {s.q}
                </button>
              ))}
            </div>
          </div>

          {/* Conversation area */}
          <div className="space-y-4 p-5">
            {selected >= 0 && (
              <>
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-r from-[#8B5CF6] to-[#67E8F9] px-4 py-2.5 text-sm text-[#050914]">
                    {SAMPLES[selected].q}
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-[88%] rounded-2xl rounded-bl-sm border border-white/10 bg-[#050914]/70 px-4 py-3 text-sm leading-relaxed text-[#DDE8F0]">
                    {SAMPLES[selected].a}
                    <span className="mt-2 block text-[10px] uppercase tracking-[0.16em] text-[#A5D8F3]/60">
                      Sample response
                    </span>
                  </div>
                </div>
              </>
            )}

            {customAnswer && (
              <>
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-r from-[#8B5CF6] to-[#67E8F9] px-4 py-2.5 text-sm text-[#050914]">
                    {input || 'Your question'}
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-[88%] rounded-2xl rounded-bl-sm border border-white/10 bg-[#050914]/70 px-4 py-3 text-sm leading-relaxed text-[#DDE8F0]">
                    {customAnswer}
                    <span className="mt-2 block text-[10px] uppercase tracking-[0.16em] text-[#A5D8F3]/60">
                      Demonstration only
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-white/10 p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask JADIS anything…"
              aria-label="Message JADIS assistant"
              className="flex-1 rounded-xl border border-white/10 bg-[#050914]/70 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder-[#6B7A8F] outline-none transition-colors focus:border-[#A5D8F3]/50"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!input.trim()}
              className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#67E8F9] text-[#050914] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}