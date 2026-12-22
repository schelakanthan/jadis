'use client';

import { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Loader2, MessageCircle, User as UserIcon } from 'lucide-react';
import { SUGGESTED_QUESTIONS } from '../../lib/universities/mock-data';
import type { UniversityChatMessage } from '../../types/university';

export default function UniversityAssistant() {
  const [messages, setMessages] = useState<UniversityChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hello! I'm your JADIS University Agent. I can help you find suitable German universities, understand admission requirements, prepare your documents and manage your applications.",
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, sending]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    setMessages((m) => [...m, { id: `u-${Date.now()}`, role: 'user', text: trimmed }]);
    setInput('');
    setSending(true);

    // Frontend-only demonstration response. Real AI backend not connected.
    window.setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: 'This is a simulated response. In the full JADIS experience, I would search demonstration programmes, explain admission requirements, or draft a document checklist for you. A real AI backend is not connected in this prototype.',
        },
      ]);
      setSending(false);
    }, 900);
  };

  return (
    <section className="flex h-full flex-col rounded-2xl border border-slate-700/30 bg-[#111827]">
      <div className="flex items-center gap-3 border-b border-slate-700/30 px-5 py-4">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#6366F1] text-white">
          <Sparkles className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-[#F8FAFC]">AI University Assistant</h2>
          <p className="truncate text-xs text-[#94A3B8]">Ask about universities and admissions.</p>
        </div>
        <span className="ml-auto rounded-full border border-slate-700/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#94A3B8]">
          Demo
        </span>
      </div>

      <div ref={scrollRef} className="max-h-80 flex-1 space-y-4 overflow-y-auto p-5" aria-live="polite">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <span
              className={`mt-0.5 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full ${
                m.role === 'user'
                  ? 'bg-slate-700/60 text-[#F8FAFC]'
                  : 'bg-gradient-to-br from-[#8B5CF6] to-[#6366F1] text-white'
              }`}
            >
              {m.role === 'user' ? (
                <UserIcon className="h-3.5 w-3.5" />
              ) : (
                <MessageCircle className="h-3.5 w-3.5" />
              )}
            </span>
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'bg-[#8B5CF6]/80 text-white'
                  : 'border border-slate-700/30 bg-[#0E1422] text-[#F8FAFC]'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}

        {sending && (
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#6366F1] text-white">
              <MessageCircle className="h-3.5 w-3.5" />
            </span>
            <div className="flex items-center gap-1.5 rounded-2xl border border-slate-700/30 bg-[#0E1422] px-3.5 py-3">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#A78BFA] [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#A78BFA] [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#A78BFA]" />
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-slate-700/30 bg-[#0E1422] px-4 py-3">
        <p className="mb-2 text-[11px] uppercase tracking-wider text-[#94A3B8]">Suggested questions</p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => send(q)}
              disabled={sending}
              className="rounded-full border border-slate-700/40 bg-[#111827] px-3 py-1 text-xs text-[#94A3B8] transition-colors hover:border-violet-500/40 hover:text-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 border-t border-slate-700/30 bg-[#0E1422] p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about universities and admissions…"
          aria-label="Message JADIS University Agent"
          className="flex-1 rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition-colors focus:border-violet-500/60"
        />
        <button
          type="submit"
          disabled={!input.trim() || sending}
          aria-label="Send message"
          className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-white transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </button>
      </form>
    </section>
  );
}