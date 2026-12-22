'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import { Loader2 } from 'lucide-react';
import type { AuthChangeEvent, Session } from '@supabase/supabase-js';
import Sidebar from '../components/dashboard/Sidebar';
import Header from '../components/dashboard/Header';
import WelcomeSection from '../components/dashboard/WelcomeSection';
import OverviewCards from '../components/dashboard/OverviewCards';
import JourneyProgress from '../components/dashboard/JourneyProgress';
import AIAssistant from '../components/dashboard/AIAssistant';
import AgentCards from '../components/dashboard/AgentCards';
import TasksWidget from '../components/dashboard/TasksWidget';
import Recommendations from '../components/dashboard/Recommendations';
import RecentActivity from '../components/dashboard/RecentActivity';
import {
  DEMO_STATS,
  DEMO_JOURNEY,
  AGENTS,
  DEMO_TASKS,
  DEMO_NOTIFICATIONS,
  DEMO_RECOMMENDATIONS,
  DEMO_ACTIVITY,
} from '../data/dashboard';
import type { Notification, Task, StudentProfile } from '../types/dashboard';
import { createClient } from '../lib/supabase/client';
import { getCurrentUser, getProfile, type CurrentUser, type Profile } from '../lib/api/client';

const TASKS_STORAGE_KEY = 'jadis.demo.tasks.v1';
const NOTIFS_STORAGE_KEY = 'jadis.demo.notifications.v1';

const STATUS_MAP: Record<string, StudentProfile['status']> = {
  'Prospective Student': 'Prospective Student',
  Applicant: 'Applicant',
  Admitted: 'Admitted',
  Enrolled: 'Enrolled',
};

export default function DashboardPage() {
  const router = useRouter();

  /* ── Auth state ── */
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  /* ── UI state ── */
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [tasks, setTasks] = useState<Task[]>(DEMO_TASKS);
  const [notifications, setNotifications] = useState<Notification[]>(DEMO_NOTIFICATIONS);

  /* ── Auth guard: verify Supabase session + FastAPI identity ── */
  useEffect(() => {
    let mounted = true;
    let unsubscribe: (() => void) | undefined;

    const checkAuth = async () => {
      try {
        const supabase = createClient();
        const { data: { session } } = await supabase.auth.getSession();

        if (!session) {
          router.replace('/login');
          return;
        }

        // Verify the JWT against the FastAPI backend
        const verifiedUser = await getCurrentUser();
        if (!mounted) return;

        if (!verifiedUser) {
          // Backend rejected the token — clear the local session
          await supabase.auth.signOut();
          router.replace('/login');
          return;
        }

        setUser(verifiedUser);

        // Fetch the profile (created by the DB trigger on signup)
        const p = await getProfile();
        if (mounted) setProfile(p);

        // React to auth changes (logout in another tab, token expiry)
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
          (_event: AuthChangeEvent, session: Session | null) => {
            if (!session) router.replace('/login');
          }
        );
        unsubscribe = () => subscription.unsubscribe();
      } catch (err) {
        if (!mounted) return;
        const message =
          err instanceof Error
            ? err.message
            : 'Failed to initialize authentication.';
        setAuthError(message);
      } finally {
        if (mounted) setAuthLoading(false);
      }
    };

    checkAuth();

    return () => {
      mounted = false;
      unsubscribe?.();
    };
  }, [router]);

  /* ── Load demo state from localStorage ── */
  useEffect(() => {
    try {
      const storedTasks = window.localStorage.getItem(TASKS_STORAGE_KEY);
      if (storedTasks) setTasks(JSON.parse(storedTasks) as Task[]);
      const storedNotifs = window.localStorage.getItem(NOTIFS_STORAGE_KEY);
      if (storedNotifs) setNotifications(JSON.parse(storedNotifs) as Notification[]);
    } catch {
      /* ignore corrupted storage */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch { /* ignore quota */ }
  }, [tasks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTIFS_STORAGE_KEY, JSON.stringify(notifications));
    } catch { /* ignore quota */ }
  }, [notifications]);

  const handleToggleTask = useCallback((id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }, []);

  const handleAddTask = useCallback((task: Omit<Task, 'id' | 'createdAt'>) => {
    setTasks((prev) => [
      ...prev,
      { ...task, id: `task-${Date.now()}`, createdAt: new Date().toISOString() },
    ]);
  }, []);

  const handleDeleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleMarkRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const handleMarkAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch {
      /* fall through to redirect */
    }
    router.replace('/login');
  }, [router]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  /* ── Loading screen while verifying ── */
  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080B14] text-[#F8FAFC]">
        <div className="flex items-center gap-2 text-sm text-[#94A3B8]">
          <Loader2 className="h-4 w-4 animate-spin" />
          Verifying your session…
        </div>
      </div>
    );
  }

  /* ── Config / auth error screen ── */
  if (authError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080B14] p-6 text-[#F8FAFC]">
        <div className="max-w-md rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-center">
          <p className="text-sm font-semibold text-rose-400">Configuration error</p>
          <p className="mt-2 break-words text-xs text-[#94A3B8]">{authError}</p>
          <p className="mt-3 text-[11px] text-[#64748B]">
            Check that <code className="text-[#A78BFA]">NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
            <code className="text-[#A78BFA]">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> are set in your
            Vercel project, then trigger a new deployment.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-[#8B5CF6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#7C3AED]"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  /* ── Build a StudentProfile from the real user + profile ── */
  const fullName = profile?.full_name?.trim() || '';
  const [firstName = '', ...rest] = fullName.split(' ');
  const lastName = rest.join(' ');
  const initials =
    `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase() ||
    (user?.email?.[0] ?? '?').toUpperCase();

  const displayProfile: StudentProfile = {
    id: profile?.id ?? user?.id ?? '',
    firstName,
    lastName,
    email: user?.email ?? '',
    avatarInitials: initials,
    status: STATUS_MAP[profile?.study_status ?? ''] ?? 'Prospective Student',
    university: profile?.university ?? null,
    city: profile?.current_city ?? null,
    countryOfOrigin: profile?.country_of_origin ?? '',
    isDemo: false,
  };

  return (
    <div className="min-h-screen bg-[#080B14] text-[#F8FAFC] antialiased selection:bg-[#8B5CF6]/30 selection:text-white">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        profile={displayProfile}
        onLogout={handleLogout}
      />

      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:pl-16' : 'lg:pl-64'}`}>
        <Header
          profile={displayProfile}
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkRead={handleMarkRead}
          onMarkAllRead={handleMarkAllRead}
          onMobileMenuOpen={() => setMobileOpen(true)}
          onLogout={handleLogout}
        />

        <main className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <WelcomeSection
            profile={displayProfile}
            onEditProfile={() => { /* Future: open profile editor */ }}
          />

          <OverviewCards stats={DEMO_STATS} />

          <div className="grid gap-6 lg:grid-cols-2">
            <JourneyProgress stages={DEMO_JOURNEY} />
            <AIAssistant />
          </div>

          <AgentCards agents={AGENTS} />

          <div className="grid gap-6 lg:grid-cols-2">
            <TasksWidget
              tasks={tasks}
              onToggle={handleToggleTask}
              onAdd={handleAddTask}
              onDelete={handleDeleteTask}
            />
            <div className="space-y-6">
              <Recommendations items={DEMO_RECOMMENDATIONS} />
              <RecentActivity items={DEMO_ACTIVITY} />
            </div>
          </div>

          <p className="pb-4 text-center text-[11px] text-[#64748B]">
            Signed in as {user?.email ?? 'unknown user'}. Agent orchestration and data persistence
            will be enabled as each JADIS agent is connected.
          </p>
        </main>
      </div>
    </div>
  );
}