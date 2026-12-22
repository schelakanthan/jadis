'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Header from '../../components/dashboard/Header';
import Sidebar from '../../components/dashboard/Sidebar';
import {
  Home as HomeIcon,
  Plus,
  History,
  Wrench,
  Settings,
  Send,
  Copy,
  RotateCcw,
  X,
  Menu,
  Search,
  Trash2,
  Pencil,
  Check,
  AlertTriangle,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  MapPin,
  BedDouble,
  Maximize2,
  MessageSquare,
  FileText,
  ShieldAlert,
  Mail,
  Loader2,
  Sparkles,
} from 'lucide-react';
import type { Notification, StudentProfile } from '../../types/dashboard';
import {
  DEMO_PROPERTIES,
  STAGE_LABELS,
  STAGE_ORDER,
} from '../../lib/housing/mock-data';
import type { ApplicationStage, HousingApplication } from '../../types/housing';
import { createClient } from '../../lib/supabase/client';

/* ------------------------------------------------------------------ */
/*  Configurable API layer                                            */
/* ------------------------------------------------------------------ */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const API = {
  chat: `${API_BASE}/api/v1/housing/chat`,
  conversations: `${API_BASE}/api/v1/housing/conversations`,
  conversation: (id: string) => `${API_BASE}/api/v1/housing/conversations/${id}`,
  properties: `${API_BASE}/api/v1/housing/properties`,
  property: (id: string) => `${API_BASE}/api/v1/housing/properties/${id}`,
  favourites: `${API_BASE}/api/v1/housing/favourites`,
  favourite: (id: string) => `${API_BASE}/api/v1/housing/favourites/${id}`,
  applications: `${API_BASE}/api/v1/housing/applications`,
  application: (id: string) => `${API_BASE}/api/v1/housing/applications/${id}`,
};

async function getAccessToken(): Promise<string | null> {
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();
  return session?.access_token ?? null;
}

async function apiFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const token = await getAccessToken();
  const headers = new Headers(init?.headers);
  headers.set('Content-Type', 'application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const res = await fetch(url, { ...init, headers });
  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.detail) {
        detail = typeof body.detail === 'string' ? body.detail : JSON.stringify(body.detail);
      }
    } catch {
      const text = await res.text().catch(() => '');
      if (text) detail = text;
    }
    throw new Error(detail);
  }
  // 204 No Content
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

/* ------------------------------------------------------------------ */
/*  Local types                                                       */
/* ------------------------------------------------------------------ */

interface PropertyResult {
  id: string;
  title: string;
  description?: string;
  address?: string;
  city: string;
  postal_code?: string;
  neighbourhood?: string;
  warmmiete?: number;
  kaltmiete?: number;
  nebenkosten?: number;
  deposit?: number;
  rooms?: number;
  area_sqm?: number;
  furnished?: boolean;
  property_type?: string;
  anmeldung_possible?: boolean | null;
  source?: string;
  last_verified_at?: string;
  listing_url?: string;
  image_url?: string;
  is_demo?: boolean;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  properties?: PropertyResult[];
  error?: boolean;
}

interface ConversationSummary {
  id: string;
  title: string;
  updated_at?: string;
}

/* ------------------------------------------------------------------ */
/*  Complete fallback profile — includes every required field         */
/* ------------------------------------------------------------------ */

const FALLBACK_PROFILE: StudentProfile = {
  id: 'demo-student',
  firstName: 'Student',
  lastName: '',
  email: '',
  avatarInitials: 'ST',
  status: 'Prospective Student',
  university: null,
  city: null,
  countryOfOrigin: '',
  isDemo: true,
};

const SUGGESTED_PROMPTS = [
  { icon: HomeIcon, label: 'Find an apartment in Germany', prompt: 'Find an apartment in Germany.' },
  { icon: FileText, label: 'Help me understand German rental costs', prompt: 'Help me understand German rental costs.' },
  { icon: Mail, label: 'Write a message to a landlord', prompt: 'Write a message to a landlord.' },
  { icon: ShieldAlert, label: 'Check whether a rental advertisement looks suspicious', prompt: 'Check whether a rental advertisement looks suspicious.' },
];

const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */

export default function HousingPage() {
  /* Shared chrome state */
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarMobileOpen, setSidebarMobileOpen] = useState(false);

  /* Chat state */
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [backendError, setBackendError] = useState<string | null>(null);

  /* Drawers */
  const [historyOpen, setHistoryOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toolPanel, setToolPanel] = useState<
    null | 'find' | 'landlord' | 'documents' | 'scam' | 'saved' | 'applications'
  >(null);

  /* History / saved / tracker */
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [historyQuery, setHistoryQuery] = useState('');
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [applications, setApplications] = useState<HousingApplication[]>([]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const profile = FALLBACK_PROFILE;
  const unreadCount = notifications.filter((n) => !n.read).length;

  /* Auto-scroll chat */
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, sending]);

  /* Auto-grow textarea */
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 200) + 'px';
  }, [input]);

  /* Load history */
  const loadConversations = useCallback(async () => {
    try {
      const data = await apiFetch<ConversationSummary[]>(API.conversations);
      setConversations(Array.isArray(data) ? data : []);
    } catch {
      /* silent — history just stays empty */
    }
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  const openConversation = useCallback(async (id: string) => {
    try {
      const data = await apiFetch<{ id: string; title: string; messages: ChatMessage[] }>(
        API.conversation(id)
      );
      setMessages(data.messages || []);
      setConversationId(id);
      setHistoryOpen(false);
    } catch (e: any) {
      setBackendError(e?.message || 'Could not load this conversation.');
    }
  }, []);

  const newChat = useCallback(() => {
    setMessages([]);
    setConversationId(null);
    setInput('');
    setBackendError(null);
    setHistoryOpen(false);
    textareaRef.current?.focus();
  }, []);

  const renameConversation = useCallback(
    async (id: string, title: string) => {
      try {
        await apiFetch(API.conversation(id), {
          method: 'PATCH',
          body: JSON.stringify({ title }),
        });
        loadConversations();
      } catch (e: any) {
        setBackendError(e?.message || 'Rename failed.');
      }
    },
    [loadConversations]
  );

  const deleteConversation = useCallback(
    async (id: string) => {
      try {
        await apiFetch(API.conversation(id), { method: 'DELETE' });
        if (id === conversationId) newChat();
        loadConversations();
      } catch (e: any) {
        setBackendError(e?.message || 'Delete failed.');
      }
    },
    [conversationId, loadConversations, newChat]
  );

  /* Send message */
  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || sending) return;

      setMessages((prev) => [...prev, { id: uid(), role: 'user', content: trimmed }]);
      setInput('');
      setSending(true);
      setBackendError(null);

      try {
        const data = await apiFetch<{
          conversation_id?: string;
          reply?: string;
          response?: string;
          answer?: string;
          properties?: PropertyResult[];
        }>(API.chat, {
          method: 'POST',
          body: JSON.stringify({ message: trimmed, conversation_id: conversationId }),
        });

        if (data.conversation_id) setConversationId(data.conversation_id);
        const reply = data.reply ?? data.response ?? data.answer ?? '';

        setMessages((prev) => [
          ...prev,
          {
            id: uid(),
            role: 'assistant',
            content: reply || '(The service returned an empty reply.)',
            properties: data.properties,
          },
        ]);
        loadConversations();
      } catch (e: any) {
        const msg = e?.message || 'The Housing Agent backend is not reachable.';
        setMessages((prev) => [
          ...prev,
          {
            id: uid(),
            role: 'assistant',
            content:
              `I couldn't reach the Housing Agent service right now.\n\n` +
              `Technical detail: ${msg}\n\n` +
              `If you're the developer: confirm the endpoint at POST ${API.chat} exists on your FastAPI app and that you are signed in.`,
            error: true,
          },
        ]);
      } finally {
        setSending(false);
        textareaRef.current?.focus();
      }
    },
    [conversationId, sending, loadConversations]
  );

  const retryLast = useCallback(() => {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (!lastUser) return;
    const idx = messages.lastIndexOf(lastUser);
    setMessages(messages.slice(0, idx + 1));
    sendMessage(lastUser.content);
  }, [messages, sendMessage]);

  /* Save + stage — now persisted to backend */
  const toggleSave = useCallback(async (p: PropertyResult) => {
    const isSaved = savedIds.has(p.id);
    try {
      if (isSaved) {
        await apiFetch(API.favourite(p.id), { method: 'DELETE' });
        setSavedIds((prev) => {
          const next = new Set(prev);
          next.delete(p.id);
          return next;
        });
      } else {
        await apiFetch(API.favourite(p.id), { method: 'POST' });
        setSavedIds((prev) => {
          const next = new Set(prev);
          next.add(p.id);
          return next;
        });
      }
    } catch (e: any) {
      setBackendError(e?.message || 'Could not update saved properties.');
    }
  }, [savedIds]);

  const changeStage = useCallback(async (propertyId: string, stage: ApplicationStage) => {
    try {
      const existing = applications.find((a) => a.propertyId === propertyId);
      if (existing) {
        await apiFetch(API.application(propertyId), {
          method: 'PUT',
          body: JSON.stringify({ stage }),
        });
      } else {
        await apiFetch(API.applications, {
          method: 'POST',
          body: JSON.stringify({ property_id: propertyId, stage }),
        });
      }
      setApplications((prev) => {
        const existing = prev.find((a) => a.propertyId === propertyId);
        if (existing) {
          return prev.map((a) =>
            a.propertyId === propertyId ? { ...a, stage, updatedAt: new Date().toISOString() } : a
          );
        }
        return [...prev, { propertyId, stage, updatedAt: new Date().toISOString() }];
      });
    } catch (e: any) {
      setBackendError(e?.message || 'Could not update application.');
    }
  }, [applications]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const filteredConversations = useMemo(() => {
    const q = historyQuery.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter((c) => c.title.toLowerCase().includes(q));
  }, [conversations, historyQuery]);

  const showWelcome = messages.length === 0 && !sending;

  /* ---------------------------------------------------------------- */
  /*  Render                                                           */
  /* ---------------------------------------------------------------- */

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#050914] text-[#F8FAFC]">
      {/* Real dashboard Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
        mobileOpen={sidebarMobileOpen}
        onMobileClose={() => setSidebarMobileOpen(false)}
        profile={profile}
      />

      {/* Right column: Header + Housing chat shell */}
      <div
        className={`flex min-w-0 flex-1 flex-col transition-all duration-300 ${
          sidebarCollapsed ? 'lg:pl-16' : 'lg:pl-64'
        }`}
      >
        {/* Real dashboard Header — passes onMobileMenuOpen to toggle the sidebar */}
        <Header
          profile={profile}
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkRead={(id) =>
            setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
          }
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
          onMobileMenuOpen={() => setSidebarMobileOpen(true)}
        />

        {/* Housing Agent bar */}
        <header className="flex flex-shrink-0 items-center gap-2 border-b border-white/10 bg-[#050914]/95 px-3 py-2.5 backdrop-blur-md sm:px-4">
          <button
            type="button"
            aria-label="Open conversation history"
            onClick={() => setHistoryOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#B8C7D9] hover:bg-white/5 hover:text-white lg:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#A5D8F3]/30 bg-[#8B5CF6]/15 text-[#A5D8F3]">
              <HomeIcon className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-[#F8FAFC]">Housing Assistant</p>
              <p className="flex items-center gap-1.5 text-[11px] text-[#A5D8F3]/80">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#67E8F9] shadow-[0_0_6px_2px_rgba(103,232,249,0.6)]" />
                JADIS AI
              </p>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={newChat}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-[#DDE8F0] hover:border-[#A5D8F3]/40 hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">New Chat</span>
            </button>
            <button
              type="button"
              aria-label="Open tools"
              onClick={() => setToolsOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#B8C7D9] hover:bg-white/5 hover:text-white"
            >
              <Wrench className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Open conversation history"
              onClick={() => setHistoryOpen(true)}
              className="hidden h-9 w-9 items-center justify-center rounded-lg text-[#B8C7D9] hover:bg-white/5 hover:text-white lg:inline-flex"
            >
              <History className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Settings"
              onClick={() => setSettingsOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#B8C7D9] hover:bg-white/5 hover:text-white"
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Body */}
        <div className="flex min-h-0 flex-1">
          {/* Desktop history sidebar */}
          <aside className="hidden w-64 flex-shrink-0 flex-col border-r border-white/10 bg-[#0A1221]/60 lg:flex">
            <div className="p-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B7A8F]" />
                <input
                  value={historyQuery}
                  onChange={(e) => setHistoryQuery(e.target.value)}
                  placeholder="Search conversations"
                  aria-label="Search conversations"
                  className="w-full rounded-lg border border-white/10 bg-[#050914]/70 py-1.5 pl-8 pr-2 text-xs text-[#F8FAFC] placeholder-[#6B7A8F] outline-none focus:border-[#A5D8F3]/40"
                />
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
              {filteredConversations.length === 0 ? (
                <p className="px-2 py-3 text-[11px] leading-relaxed text-[#6B7A8F]">
                  No conversations yet. Start chatting and they'll appear here.
                </p>
              ) : (
                <ul className="space-y-0.5">
                  {filteredConversations.map((c) => (
                    <li key={c.id}>
                      <ConversationRow
                        conversation={c}
                        active={c.id === conversationId}
                        onOpen={() => openConversation(c.id)}
                        onRename={(t) => renameConversation(c.id, t)}
                        onDelete={() => deleteConversation(c.id)}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>

          {/* Chat column */}
          <main className="relative flex min-h-0 flex-1 flex-col">
            {backendError && (
              <div className="flex items-start gap-2 border-b border-amber-500/20 bg-amber-500/10 px-4 py-2 text-xs text-amber-200">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
                <span className="flex-1">{backendError}</span>
                <button
                  type="button"
                  aria-label="Dismiss"
                  onClick={() => setBackendError(null)}
                  className="text-amber-200/70 hover:text-amber-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
              {showWelcome ? (
                <WelcomeState onPick={(p) => sendMessage(p)} />
              ) : (
                <div className="mx-auto w-full max-w-3xl space-y-5 px-4 py-6 sm:px-6">
                  {messages.map((m, idx) => (
                    <ChatBubble
                      key={m.id}
                      message={m}
                      isLast={idx === messages.length - 1}
                      onCopy={() => navigator.clipboard?.writeText(m.content)}
                      onRetry={m.role === 'assistant' && m.error ? retryLast : undefined}
                      savedIds={savedIds}
                      onToggleSave={toggleSave}
                    />
                  ))}
                  {sending && <TypingIndicator />}
                </div>
              )}
            </div>

            {/* Composer */}
            <div className="flex-shrink-0 border-t border-white/10 bg-[#050914]/95 px-3 py-3 sm:px-4">
              <div className="mx-auto flex w-full max-w-3xl items-end gap-2">
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  rows={1}
                  placeholder="Tell JADIS what kind of accommodation you're looking for…"
                  aria-label="Message the Housing Assistant"
                  className="max-h-[200px] min-h-[44px] flex-1 resize-none rounded-2xl border border-white/10 bg-[#0A1221]/70 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder-[#6B7A8F] outline-none focus:border-[#A5D8F3]/40"
                />
                <button
                  type="button"
                  aria-label="Send message"
                  disabled={!input.trim() || sending}
                  onClick={() => sendMessage(input)}
                  className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#67E8F9] text-[#050914] shadow-[0_0_18px_rgba(139,92,246,0.35)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                </button>
              </div>
              <p className="mx-auto mt-2 max-w-3xl text-center text-[10px] text-[#6B7A8F]">
                Enter to send · Shift+Enter for a new line · JADIS can make mistakes — verify important information.
              </p>
            </div>
          </main>
        </div>
      </div>

      {/* ---------- Drawers ---------- */}
      {historyOpen && (
        <Drawer title="Conversations" onClose={() => setHistoryOpen(false)}>
          <div className="p-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B7A8F]" />
              <input
                value={historyQuery}
                onChange={(e) => setHistoryQuery(e.target.value)}
                placeholder="Search conversations"
                aria-label="Search conversations"
                className="w-full rounded-lg border border-white/10 bg-[#050914]/70 py-2 pl-8 pr-2 text-xs text-[#F8FAFC] placeholder-[#6B7A8F] outline-none focus:border-[#A5D8F3]/40"
              />
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
            {filteredConversations.length === 0 ? (
              <p className="px-2 py-3 text-xs text-[#6B7A8F]">No conversations yet.</p>
            ) : (
              <ul className="space-y-0.5">
                {filteredConversations.map((c) => (
                  <li key={c.id}>
                    <ConversationRow
                      conversation={c}
                      active={c.id === conversationId}
                      onOpen={() => openConversation(c.id)}
                      onRename={(t) => renameConversation(c.id, t)}
                      onDelete={() => deleteConversation(c.id)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Drawer>
      )}

      {toolsOpen && (
        <ToolsDrawer
          onClose={() => setToolsOpen(false)}
          onSelect={(tool) => {
            setToolsOpen(false);
            setToolPanel(tool);
          }}
        />
      )}

      {settingsOpen && <SettingsPopover onClose={() => setSettingsOpen(false)} />}

      {toolPanel && (
        <ToolPanel
          panel={toolPanel}
          onClose={() => setToolPanel(null)}
          onAskAgent={(prompt) => {
            setToolPanel(null);
            sendMessage(prompt);
          }}
          savedIds={savedIds}
          applications={applications}
          onChangeStage={changeStage}
          onToggleSave={toggleSave}
        />
      )}
    </div>
  );
}

/* ================================================================== */
/*  Welcome                                                            */
/* ================================================================== */

function WelcomeState({ onPick }: { onPick: (prompt: string) => void }) {
  return (
    <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col items-center justify-center px-4 py-10 text-center sm:px-6">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#A5D8F3]/30 bg-[#8B5CF6]/15 text-[#A5D8F3] shadow-[0_0_28px_rgba(139,92,246,0.35)]">
        <Sparkles className="h-6 w-6" />
      </span>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
        Find your place in Germany.
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B8C7D9]">
        Tell me what kind of accommodation you're looking for. I'll help you find options, understand rental
        requirements and communicate with landlords.
      </p>

      <div className="mt-8 grid w-full gap-2.5 sm:grid-cols-2">
        {SUGGESTED_PROMPTS.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => onPick(s.prompt)}
            className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0A1221]/70 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[#A5D8F3]/40 hover:bg-[#10243B]/50"
          >
            <span className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white/5 text-[#A5D8F3] transition-colors group-hover:bg-[#8B5CF6]/20">
              <s.icon className="h-4 w-4" />
            </span>
            <span className="text-sm font-medium leading-snug text-[#DDE8F0]">{s.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Chat bubble                                                       */
/* ================================================================== */

function ChatBubble({
  message,
  isLast,
  onCopy,
  onRetry,
  savedIds,
  onToggleSave,
}: {
  message: ChatMessage;
  isLast: boolean;
  onCopy: () => void;
  onRetry?: () => void;
  savedIds: Set<string>;
  onToggleSave: (p: PropertyResult) => void;
}) {
  const isUser = message.role === 'user';
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopy();
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[92%] flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
            isUser
              ? 'rounded-br-sm bg-gradient-to-r from-[#8B5CF6] to-[#67E8F9] text-[#050914]'
              : message.error
                ? 'rounded-bl-sm border border-amber-500/30 bg-amber-500/10 text-amber-100'
                : 'rounded-bl-sm border border-white/10 bg-[#0A1221]/80 text-[#F8FAFC]'
          }`}
        >
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>

        {message.properties && message.properties.length > 0 && (
          <div className="mt-3 grid w-full gap-3 sm:grid-cols-2">
            {message.properties.map((p) => (
              <PropertyCard
                key={p.id}
                property={p}
                saved={savedIds.has(p.id)}
                onToggleSave={() => onToggleSave(p)}
              />
            ))}
          </div>
        )}

        {!isUser && (
          <div className="mt-1.5 flex items-center gap-1">
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy response"
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] text-[#6B7A8F] hover:bg-white/5 hover:text-[#DDE8F0]"
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                aria-label="Retry response"
                className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] text-[#6B7A8F] hover:bg-white/5 hover:text-[#DDE8F0]"
              >
                <RotateCcw className="h-3 w-3" />
                Retry
              </button>
            )}
            {isLast && <span className="ml-1 text-[10px] text-[#6B7A8F]/70">JADIS</span>}
          </div>
        )}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-white/10 bg-[#0A1221]/80 px-4 py-3">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#A5D8F3] [animation-delay:-0.3s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#A5D8F3] [animation-delay:-0.15s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#A5D8F3]" />
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Property card                                                     */
/* ================================================================== */

function PropertyCard({
  property,
  saved,
  onToggleSave,
}: {
  property: PropertyResult;
  saved: boolean;
  onToggleSave: () => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0A1221]/80">
      <div className="relative h-32 w-full overflow-hidden bg-[#10243B]">
        {property.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={property.image_url}
            alt={property.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#6B7A8F]">
            <HomeIcon className="h-6 w-6" />
          </div>
        )}
        {property.is_demo && (
          <span className="absolute left-2 top-2 rounded-full bg-amber-500/90 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#050914]">
            Demo data
          </span>
        )}
        <button
          type="button"
          aria-label={saved ? 'Remove from saved' : 'Save property'}
          onClick={onToggleSave}
          className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#050914]/80 text-[#DDE8F0] hover:bg-[#050914]"
        >
          {saved ? <BookmarkCheck className="h-3.5 w-3.5 text-[#67E8F9]" /> : <Bookmark className="h-3.5 w-3.5" />}
        </button>
      </div>

      <div className="p-3.5">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-[#F8FAFC]">
          {property.title}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-[11px] text-[#B8C7D9]">
          <MapPin className="h-3 w-3" />
          {property.neighbourhood ? `${property.neighbourhood}, ${property.city}` : property.city}
        </p>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#B8C7D9]">
          {property.warmmiete != null && (
            <span className="font-semibold text-[#F8FAFC]">
              €{property.warmmiete.toLocaleString()} warm
            </span>
          )}
          {property.rooms != null && (
            <span className="inline-flex items-center gap-1">
              <BedDouble className="h-3 w-3" />
              {property.rooms} room{property.rooms === 1 ? '' : 's'}
            </span>
          )}
          {property.area_sqm != null && (
            <span className="inline-flex items-center gap-1">
              <Maximize2 className="h-3 w-3" />
              {property.area_sqm} m²
            </span>
          )}
          {property.furnished && <span>Furnished</span>}
        </div>

        <div className="mt-2.5 space-y-1 text-[10px] text-[#6B7A8F]">
          <p>
            Anmeldung:{' '}
            {property.anmeldung_possible === true ? (
              <span className="text-[#67E8F9]">possible</span>
            ) : property.anmeldung_possible === false ? (
              <span className="text-rose-300">not possible</span>
            ) : (
              <span>not verified</span>
            )}
          </p>
          {property.source && <p>Source: {property.source}</p>}
          {property.last_verified_at && (
            <p>Last verified: {new Date(property.last_verified_at).toLocaleDateString()}</p>
          )}
        </div>

        {property.listing_url && (
          <a
            href={property.listing_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#A5D8F3] hover:text-white"
          >
            View details
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Conversation row                                                  */
/* ================================================================== */

function ConversationRow({
  conversation,
  active,
  onOpen,
  onRename,
  onDelete,
}: {
  conversation: ConversationSummary;
  active: boolean;
  onOpen: () => void;
  onRename: (title: string) => void;
  onDelete: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(conversation.title);

  return (
    <div
      className={`group flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs ${
        active ? 'bg-[#8B5CF6]/20 text-[#F8FAFC]' : 'text-[#B8C7D9] hover:bg-white/5'
      }`}
    >
      {editing ? (
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => {
            setEditing(false);
            if (title.trim() && title.trim() !== conversation.title) onRename(title.trim());
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
            if (e.key === 'Escape') {
              setTitle(conversation.title);
              setEditing(false);
            }
          }}
          className="min-w-0 flex-1 rounded bg-[#050914] px-1.5 py-0.5 text-xs text-[#F8FAFC] outline-none ring-1 ring-[#A5D8F3]/40"
        />
      ) : (
        <button
          type="button"
          onClick={onOpen}
          className="min-w-0 flex-1 truncate text-left"
          title={conversation.title}
        >
          {conversation.title || 'Untitled conversation'}
        </button>
      )}

      {!editing && (
        <span className="flex items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            type="button"
            aria-label="Rename conversation"
            onClick={() => setEditing(true)}
            className="inline-flex h-6 w-6 items-center justify-center rounded text-[#6B7A8F] hover:bg-white/10 hover:text-[#F8FAFC]"
          >
            <Pencil className="h-3 w-3" />
          </button>
          <button
            type="button"
            aria-label="Delete conversation"
            onClick={onDelete}
            className="inline-flex h-6 w-6 items-center justify-center rounded text-[#6B7A8F] hover:bg-white/10 hover:text-rose-300"
          >
            <Trash2 className="h-3 w-3" />
          </button>
        </span>
      )}
    </div>
  );
}

/* ================================================================== */
/*  Drawer shell                                                      */
/* ================================================================== */

function Drawer({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />
      <div className="relative ml-auto flex h-full w-full max-w-sm flex-col border-l border-white/10 bg-[#050914] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <h2 className="text-sm font-semibold text-[#F8FAFC]">{title}</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#B8C7D9] hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Tools drawer                                                      */
/* ================================================================== */

function ToolsDrawer({
  onClose,
  onSelect,
}: {
  onClose: () => void;
  onSelect: (tool: 'find' | 'landlord' | 'documents' | 'scam' | 'saved' | 'applications') => void;
}) {
  const tools: { id: Parameters<typeof onSelect>[0]; label: string; desc: string; icon: any }[] = [
    { id: 'find', label: 'Find accommodation', desc: 'Ask JADIS to search for places that match your needs.', icon: HomeIcon },
    { id: 'landlord', label: 'German landlord message generator', desc: 'Draft a polite message in German to a landlord.', icon: MessageSquare },
    { id: 'documents', label: 'Rental document guide', desc: 'Understand Schufa, payslips and what landlords expect.', icon: FileText },
    { id: 'scam', label: 'Scam checker', desc: 'Paste a listing or message to check for common warning signs.', icon: ShieldAlert },
    { id: 'saved', label: 'Saved properties', desc: 'Review properties you have saved.', icon: Bookmark },
    { id: 'applications', label: 'My applications', desc: 'Track where you have applied.', icon: Check },
  ];

  return (
    <Drawer title="Tools" onClose={onClose}>
      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        <ul className="space-y-2">
          {tools.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => onSelect(t.id)}
                className="flex w-full items-start gap-3 rounded-xl border border-white/10 bg-[#0A1221]/70 p-3 text-left transition-colors hover:border-[#A5D8F3]/40 hover:bg-[#10243B]/50"
              >
                <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white/5 text-[#A5D8F3]">
                  <t.icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-[#F8FAFC]">{t.label}</span>
                  <span className="mt-0.5 block text-[11px] leading-relaxed text-[#B8C7D9]">{t.desc}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 px-1 text-[10px] leading-relaxed text-[#6B7A8F]">
          Tools connect to the existing Housing Agent backend endpoints. If an endpoint is not yet implemented, the tool
          will clearly say so instead of producing an answer.
        </p>
      </div>
    </Drawer>
  );
}

/* ================================================================== */
/*  Settings popover                                                  */
/* ================================================================== */

function SettingsPopover({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Settings">
      <button
        type="button"
        aria-label="Close settings"
        onClick={onClose}
        className="absolute inset-0 bg-black/40"
      />
      <div className="absolute right-3 top-14 w-64 rounded-xl border border-white/10 bg-[#0A1221] p-2 shadow-2xl">
        <p className="px-2 py-1.5 text-[11px] font-medium uppercase tracking-wider text-[#6B7A8F]">
          Preferences
        </p>
        <button
          type="button"
          onClick={onClose}
          className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-xs text-[#DDE8F0] hover:bg-white/5"
        >
          <span>Language</span>
          <span className="text-[#6B7A8F]">English</span>
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-xs text-[#DDE8F0] hover:bg-white/5"
        >
          <span>Appearance</span>
          <span className="text-[#6B7A8F]">Dark</span>
        </button>
        <p className="mt-1 px-2 py-1.5 text-[10px] leading-relaxed text-[#6B7A8F]">
          Settings here are placeholders until the preferences API is connected.
        </p>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Tool panel                                                        */
/* ================================================================== */

function ToolPanel({
  panel,
  onClose,
  onAskAgent,
  savedIds,
  applications,
  onChangeStage,
  onToggleSave,
}: {
  panel: 'find' | 'landlord' | 'documents' | 'scam' | 'saved' | 'applications';
  onClose: () => void;
  onAskAgent: (prompt: string) => void;
  savedIds: Set<string>;
  applications: HousingApplication[];
  onChangeStage: (propertyId: string, stage: ApplicationStage) => void;
  onToggleSave: (p: PropertyResult) => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0A1221] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
          <h2 className="text-sm font-semibold text-[#F8FAFC]">{panelTitle(panel)}</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#B8C7D9] hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto p-5">
          <ToolPanelBody
            panel={panel}
            onAskAgent={onAskAgent}
            savedIds={savedIds}
            applications={applications}
            onChangeStage={onChangeStage}
            onToggleSave={onToggleSave}
          />
        </div>
      </div>
    </div>
  );
}

function panelTitle(p: string) {
  switch (p) {
    case 'find':
      return 'Find accommodation';
    case 'landlord':
      return 'German landlord message generator';
    case 'documents':
      return 'Rental document guide';
    case 'scam':
      return 'Scam checker';
    case 'saved':
      return 'Saved properties';
    case 'applications':
      return 'My applications';
    default:
      return '';
  }
}

function ToolPanelBody({
  panel,
  onAskAgent,
  savedIds,
  applications,
  onChangeStage,
  onToggleSave,
}: {
  panel: 'find' | 'landlord' | 'documents' | 'scam' | 'saved' | 'applications';
  onAskAgent: (prompt: string) => void;
  savedIds: Set<string>;
  applications: HousingApplication[];
  onChangeStage: (propertyId: string, stage: ApplicationStage) => void;
  onToggleSave: (p: PropertyResult) => void;
}) {
  if (panel === 'find') {
    return (
      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-[#B8C7D9]">
          The simplest way to find accommodation is to tell JADIS directly. Describe your city, budget and requirements
          in your own words and I will take it from there.
        </p>
        <button
          type="button"
          onClick={() => onAskAgent('I am looking for an apartment. Let me describe my requirements.')}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#67E8F9] px-4 py-2.5 text-sm font-semibold text-[#050914] hover:brightness-110"
        >
          Start a conversation
        </button>
      </div>
    );
  }
  if (panel === 'landlord') {
    return (
      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-[#B8C7D9]">
          Tell JADIS what you want to say to a landlord, and in which city. The message generator will draft it in
          German with an English translation.
        </p>
        <button
          type="button"
          onClick={() => onAskAgent('Write a polite German message to a landlord asking for a viewing appointment.')}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#67E8F9] px-4 py-2.5 text-sm font-semibold text-[#050914] hover:brightness-110"
        >
          Draft a landlord message
        </button>
      </div>
    );
  }
  if (panel === 'documents') {
    return (
      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-[#B8C7D9]">
          Ask JADIS which documents landlords typically request in Germany — Schufa, payslips,
          Mietschuldenfreiheitsbescheinigung and more. I will explain each one and how to obtain it.
        </p>
        <button
          type="button"
          onClick={() =>
            onAskAgent('Which documents do German landlords usually ask for? Please explain each one.')
          }
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#67E8F9] px-4 py-2.5 text-sm font-semibold text-[#050914] hover:brightness-110"
        >
          Explain rental documents
        </button>
      </div>
    );
  }
  if (panel === 'scam') {
    return (
      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-[#B8C7D9]">
          Paste a suspicious listing or message into the chat and ask JADIS to check it. I will look for typical
          warning signs such as upfront payments, unusual payment methods and unclear ownership.
        </p>
        <button
          type="button"
          onClick={() => onAskAgent('Please check this rental advertisement for scam warning signs: ')}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#67E8F9] px-4 py-2.5 text-sm font-semibold text-[#050914] hover:brightness-110"
        >
          Check an advertisement
        </button>
      </div>
    );
  }
  if (panel === 'saved') {
    const items = DEMO_PROPERTIES.filter((p) => savedIds.has(p.id));
    return (
      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="text-sm leading-relaxed text-[#B8C7D9]">
            You haven't saved any properties yet. When JADIS returns listings in the chat, tap the bookmark icon to save
            them here.
          </p>
        ) : (
          <ul className="space-y-2">
            {items.map((p) => (
              <li
                key={p.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-[#050914]/70 p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#F8FAFC]">{p.title}</p>
                  <p className="text-[11px] text-[#B8C7D9]">
                    {p.neighbourhood}, {p.city} · €{p.warmRent} warm
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleSave({ id: p.id, title: p.title, city: p.city })}
                  aria-label="Remove from saved"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#6B7A8F] hover:bg-white/5 hover:text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {applications.length === 0 ? (
        <p className="text-sm leading-relaxed text-[#B8C7D9]">
          No applications yet. Save a property to start tracking it.
        </p>
      ) : (
        <ul className="space-y-2">
          {applications.map((a) => {
            const p = DEMO_PROPERTIES.find((x) => x.id === a.propertyId);
            return (
              <li
                key={a.propertyId}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#050914]/70 p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#F8FAFC]">
                    {p?.title ?? a.propertyId}
                  </p>
                  <p className="text-[11px] text-[#B8C7D9]">
                    {p?.neighbourhood}, {p?.city} · €{p?.warmRent} warm
                  </p>
                </div>
                <select
                  aria-label={`Application stage for ${p?.title ?? a.propertyId}`}
                  value={a.stage}
                  onChange={(e) => onChangeStage(a.propertyId, e.target.value as ApplicationStage)}
                  className="rounded-lg border border-white/10 bg-[#050914] px-2 py-1 text-xs text-[#F8FAFC] outline-none focus:border-[#A5D8F3]/50"
                >
                  {STAGE_ORDER.map((s) => (
                    <option key={s} value={s}>
                      {STAGE_LABELS[s]}
                    </option>
                  ))}
                </select>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}