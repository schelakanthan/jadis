'use client';

import { useState, useMemo } from 'react';
import { Plus, Check, Flag, Trash2 } from 'lucide-react';
import type { Task, TaskPriority, TaskCategory } from '../../types/dashboard';

interface TasksWidgetProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onAdd: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_META: Record<TaskPriority, { label: string; cls: string }> = {
  high: { label: 'High', cls: 'text-rose-400 border-rose-500/30 bg-rose-500/10' },
  medium: { label: 'Medium', cls: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
  low: { label: 'Low', cls: 'text-[#A78BFA] border-violet-500/30 bg-violet-500/10' },
};

const CATEGORIES: TaskCategory[] = [
  'University',
  'Housing',
  'Jobs',
  'Immigration',
  'Language',
  'Student Life',
  'Documents',
];

function formatDue(iso: string): string {
  const d = new Date(iso);
  const today = new Date();
  const diffMs = d.getTime() - today.getTime();
  const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  if (days < 0) return `Overdue by ${Math.abs(days)}d`;
  if (days === 0) return 'Due today';
  if (days === 1) return 'Due tomorrow';
  if (days <= 7) return `Due in ${days}d`;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export default function TasksWidget({ tasks, onToggle, onAdd, onDelete }: TasksWidgetProps) {
  const [filter, setFilter] = useState<'all' | TaskPriority>('all');
  const [adding, setAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<TaskCategory>('University');
  const [newPriority, setNewPriority] = useState<TaskPriority>('medium');
  const [newDue, setNewDue] = useState('');

  const filtered = useMemo(() => {
    return tasks
      .filter((t) => (filter === 'all' ? true : t.priority === filter))
      .sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      });
  }, [tasks, filter]);

  const handleAdd = () => {
    if (!newTitle.trim() || !newDue) return;
    onAdd({
      title: newTitle.trim(),
      category: newCategory,
      priority: newPriority,
      dueDate: new Date(newDue).toISOString(),
      completed: false,
    });
    setNewTitle('');
    setNewDue('');
    setAdding(false);
  };

  return (
    <section className="rounded-2xl border border-slate-700/30 bg-[#111827] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">Tasks &amp; Deadlines</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            {tasks.filter((t) => !t.completed).length} pending · {tasks.filter((t) => t.completed).length} completed
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label="Filter tasks by priority"
            value={filter}
            onChange={(e) => setFilter(e.target.value as 'all' | TaskPriority)}
            className="rounded-lg border border-slate-700/40 bg-[#0E1422] px-3 py-1.5 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
          >
            <option value="all">All priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <button
            type="button"
            onClick={() => setAdding((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-3 py-1.5 text-sm font-semibold text-white transition-all hover:brightness-110"
          >
            <Plus className="h-4 w-4" />
            Add task
          </button>
        </div>
      </div>

      {/* Add form */}
      {adding && (
        <div className="mt-4 rounded-xl border border-slate-700/30 bg-[#0E1422] p-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Task title"
              aria-label="New task title"
              className="rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none focus:border-violet-500/60 sm:col-span-2"
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as TaskCategory)}
              aria-label="New task category"
              className="rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={newPriority}
              onChange={(e) => setNewPriority(e.target.value as TaskPriority)}
              aria-label="New task priority"
              className="rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            >
              <option value="low">Low priority</option>
              <option value="medium">Medium priority</option>
              <option value="high">High priority</option>
            </select>
            <input
              type="date"
              value={newDue}
              onChange={(e) => setNewDue(e.target.value)}
              aria-label="New task due date"
              className="rounded-lg border border-slate-700/40 bg-[#111827] px-3 py-2 text-sm text-[#F8FAFC] outline-none focus:border-violet-500/60"
            />
          </div>
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="rounded-lg border border-slate-700/40 px-3 py-1.5 text-sm text-[#94A3B8] hover:text-[#F8FAFC]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAdd}
              disabled={!newTitle.trim() || !newDue}
              className="rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-3 py-1.5 text-sm font-semibold text-white transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Save task
            </button>
          </div>
        </div>
      )}

      {/* Task list */}
      <ul className="mt-5 space-y-2">
        {filtered.length === 0 ? (
          <li className="rounded-xl border border-dashed border-slate-700/40 px-4 py-8 text-center text-sm text-[#94A3B8]">
            No tasks match this filter.
          </li>
        ) : (
          filtered.map((t) => {
            const prio = PRIORITY_META[t.priority];
            return (
              <li
                key={t.id}
                className="group flex items-start gap-3 rounded-xl border border-slate-700/30 bg-[#0E1422] px-4 py-3"
              >
                <button
                  type="button"
                  onClick={() => onToggle(t.id)}
                  aria-label={t.completed ? 'Mark task as incomplete' : 'Mark task as complete'}
                  className={`mt-0.5 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border transition-colors ${
                    t.completed
                      ? 'border-[#8B5CF6] bg-[#8B5CF6] text-white'
                      : 'border-slate-600/60 text-transparent hover:border-[#8B5CF6]'
                  }`}
                >
                  <Check className="h-3 w-3" />
                </button>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-medium ${
                      t.completed ? 'text-[#94A3B8] line-through' : 'text-[#F8FAFC]'
                    }`}
                  >
                    {t.title}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="rounded-full border border-slate-700/40 px-2 py-0.5 text-[#94A3B8]">
                      {t.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 ${prio.cls}`}
                    >
                      <Flag className="h-3 w-3" />
                      {prio.label}
                    </span>
                    <span className="text-[#94A3B8]">{formatDue(t.dueDate)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onDelete(t.id)}
                  aria-label="Delete task"
                  className="mt-0.5 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md text-[#94A3B8] opacity-0 transition-colors hover:bg-rose-500/10 hover:text-rose-400 group-hover:opacity-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            );
          })
        )}
      </ul>
    </section>
  );
}