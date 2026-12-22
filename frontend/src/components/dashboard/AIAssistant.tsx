'use client';

import { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Loader2, Bot, User as UserIcon } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const SUGGESTIONS = [
  'Find English-taught universities in Germany.',
  'Help me find affordable accommodation.',
  'Find Werkstudent opportunities.',
  'Explain my residence permit requirements.',
];

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hi! I'm JADIS, your intelligent Germany journey assistant. Ask me anything about studying, living or working in Germany — I'll coordinate the right specialist agent for you.",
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

    // Frontend-only demonstration response. Real AI backend integration pending.
    window.setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: 'This is a frontend demonstration. In the full JADIS experience, I would delegate this to the most relevant specialist agent and return personalised, actionable results.',
        },
      ]);
      setSending(false);
    }, 900);
  };

  return (
    <section className="flex h-full flex-col rounded-2xl border border-slate-700/30 bg-[#111827]">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-700/30 px-5 py-4">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#6366F1] text-white">
          <Sparkles className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-[#F8FAFC]">Ask JADIS</h2>
          <p className="truncate text-xs text-[#94A3B8]">Your intelligent Germany journey assistant.</p>
        </div>
        <span className="ml-auto rounded-full border border-slate-700/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#94A3B8]">
          Demo
        </span>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="max-h-72 flex-1 space-y-4 overflow-y-auto p-5"
        aria-live="polite"
      >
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
                <Bot className="h-3.5 w-3.5" />
              )}
            </span>
            <div
              className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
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
              <Bot className="h-3.5 w-3.5" />
            </span>
            <div className="flex items-center gap-1.5 rounded-2xl border border-slate-700/30 bg-[#0E1422] px-3.5 py-3">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#A78BFA] [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#A78BFA] [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#A78BFA]" />
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      <div className="border-t border-slate-700/30 bg-[#0E1422] px-4 py-3">
        <p className="mb-2 text-[11px] uppercase tracking-wider text-[#94A3B8]">Suggested</p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => send(s)}
              disabled={sending}
              className="rounded-full border border-slate-700/40 bg-[#111827] px-3 py-1 text-xs text-[#94A3B8] transition-colors hover:border-violet-500/40 hover:text-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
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
          placeholder="Ask JADIS about your journey…"
          aria-label="Message JADIS assistant"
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