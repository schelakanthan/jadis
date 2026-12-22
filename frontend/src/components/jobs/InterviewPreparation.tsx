'use client';

import { useState } from 'react';
import { MessageCircle, Send, Play, RotateCw } from 'lucide-react';
import { INTERVIEW_QUESTIONS } from '../../lib/jobs/mock-data';
import type { InterviewQuestion } from '../../types/jobs';

export default function InterviewPreparation() {
  const [category, setCategory] = useState<InterviewQuestion['category'] | 'all'>('all');
  const [language, setLanguage] = useState<'english' | 'german' | 'all'>('all');
  const [difficulty, setDifficulty] = useState<InterviewQuestion['difficulty'] | 'all'>('all');
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const filtered = INTERVIEW_QUESTIONS.filter((q) => {
    if (category !== 'all' && q.category !== category) return false;
    if (language !== 'all' && q.language !== language) return false;
    if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
    return true;
  });

  const current = filtered[index];

  const start = () => {
    setStarted(true);
    setIndex(0);
    setAnswer('');
    setFeedback(null);
  };

  const submitAnswer = () => {
    if (!answer.trim() || !current) return;
    // Demo feedback logic — no real AI evaluation
    const len = answer.trim().length;
    let fb = 'Demo feedback: ';
    if (len < 40) fb += 'Your answer is very short. Try expanding with a concrete example.';
    else if (len < 120) fb += 'Good start. Consider adding one specific example or metric.';
    else fb += 'Solid answer. Make sure it stays focused and directly addresses the question.';
    fb += `\n\nSuggested improved answer:\n${current.suggestedAnswer}`;
    setFeedback(fb);
  };

  const next = () => {
    setIndex((i) => (i + 1) % Math.max(1, filtered.length));
    setAnswer('');
    setFeedback(null);
  };

  const reset = () => {
    setStarted(false);
    setIndex(0);
    setAnswer('');
    setFeedback(null);
  };

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex items-center gap-2">
        <MessageCircle className="h-4 w-4 text-[#A78BFA]" />
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">Interview preparation</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Simulated interview practice — feedback is demo logic, not a real AI evaluation.
          </p>
        </div>
      </div>

      {!started ? (
        <div className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-[#94A3B8]">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as typeof category)}
                className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              >
                <option value="all">All</option>
                <option value="general">General</option>
                <option value="technical">Technical</option>
                <option value="hr">HR</option>
                <option value="german_workplace">German workplace</option>
                <option value="behavioral">Behavioral</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#94A3B8]">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as typeof language)}
                className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              >
                <option value="all">All</option>
                <option value="english">English</option>
                <option value="german">German</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#94A3B8]">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as typeof difficulty)}
                className="mt-1.5 w-full rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
              >
                <option value="all">All</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>

          <p className="text-sm text-[#94A3B8]">
            {filtered.length} question{filtered.length === 1 ? '' : 's'} match your selection.
          </p>

          <button
            type="button"
            onClick={start}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Play className="h-4 w-4" />
            Start simulated interview
          </button>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          <div className="flex items-center justify-between text-xs text-[#94A3B8]">
            <span>
              Question {index + 1} of {filtered.length}
            </span>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/40 px-2.5 py-1 text-xs text-[#94A3B8] hover:text-[#F8FAFC]"
            >
              <RotateCw className="h-3 w-3" /> Restart
            </button>
          </div>

          {current && (
            <>
              <div className="rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#A78BFA]">
                  {current.category.replace(/_/g, ' ')} · {current.difficulty} · {current.language}
                </p>
                <p className="mt-2 text-sm font-medium text-[#F8FAFC]">{current.question}</p>
              </div>

              <div>
                <label htmlFor="interview-answer" className="block text-xs font-medium text-[#94A3B8]">
                  Your answer
                </label>
                <textarea
                  id="interview-answer"
                  rows={4}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Type your answer here…"
                  className="mt-1.5 w-full resize-none rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={submitAnswer}
                  disabled={!answer.trim()}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2 text-sm font-semibold text-white transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  Submit answer
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700/40 bg-[#0E1422] px-4 py-2 text-sm text-[#F8FAFC] hover:border-violet-500/40"
                >
                  Next question →
                </button>
              </div>

              {feedback && (
                <div className="rounded-xl border border-violet-500/30 bg-violet-500/10 p-4 text-sm text-[#F8FAFC]">
                  <pre className="whitespace-pre-wrap font-sans leading-relaxed">{feedback}</pre>
                </div>
              )}

              <p className="text-[11px] text-[#64748B]">
                Demo interview simulation — no real AI evaluation is performed.
              </p>
            </>
          )}
        </div>
      )}
    </section>
  );
}