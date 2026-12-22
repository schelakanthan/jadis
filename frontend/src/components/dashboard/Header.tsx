'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Search,
  Bell,
  HelpCircle,
  ChevronDown,
  Menu,
  User as UserIcon,
  AlertCircle,
  ListChecks,
  Bot,
  Calendar,
  LogOut,
} from 'lucide-react';
import type { Notification, StudentProfile, NavItem } from '../../types/dashboard';
import { NAV_GROUPS } from '../../data/dashboard';

interface HeaderProps {
  profile: StudentProfile;
  notifications: Notification[];
  unreadCount: number;
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onMobileMenuOpen: () => void;
  onLogout?: () => void;
}

interface SearchResult {
  kind: 'nav' | 'task';
  label: string;
  sublabel?: string;
  href: string;
}

export default function Header({
  profile,
  notifications,
  unreadCount,
  onMarkRead,
  onMarkAllRead,
  onMobileMenuOpen,
  onLogout,
}: HeaderProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (notifRef.current && !notifRef.current.contains(t)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(t)) setProfileOpen(false);
      if (searchRef.current && !searchRef.current.contains(t)) setSearchOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const allNavItems: NavItem[] = NAV_GROUPS.flatMap((g) => g.items);

  const searchResults: SearchResult[] = searchQuery.trim()
    ? [
        ...allNavItems
          .filter((item) => item.label.toLowerCase().includes(searchQuery.toLowerCase()))
          .map((item) => ({
            kind: 'nav' as const,
            label: item.label,
            sublabel: 'Navigation',
            href: item.href,
          })),
        ...['Check university admission requirements', 'Prepare enrollment documents']
          .filter((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
          .map((t) => ({
            kind: 'task' as const,
            label: t,
            sublabel: 'Task',
            href: '/dashboard',
          })),
      ]
    : [];

  const kindIcon = (kind: Notification['kind']) => {
    switch (kind) {
      case 'task':
        return <ListChecks className="h-4 w-4 text-[#A78BFA]" />;
      case 'deadline':
        return <Calendar className="h-4 w-4 text-amber-400" />;
      case 'profile':
        return <UserIcon className="h-4 w-4 text-emerald-400" />;
      case 'agent':
        return <Bot className="h-4 w-4 text-sky-400" />;
    }
  };

  const displayName = `${profile.firstName} ${profile.lastName}`.trim() || profile.email;

  return (
    <header className="sticky top-0 z-20 border-b border-slate-700/30 bg-[#080B14]/80 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={onMobileMenuOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#94A3B8] transition-colors hover:bg-slate-800/40 hover:text-[#F8FAFC] lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <nav aria-label="Breadcrumb" className="hidden sm:block">
          <ol className="flex items-center gap-1.5 text-sm">
            <li className="text-[#94A3B8]">Dashboard</li>
          </ol>
        </nav>

        <div className="relative ml-auto flex-1 sm:flex-none sm:ml-0" ref={searchRef}>
          <div className="relative sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              placeholder="Search dashboard…"
              aria-label="Search dashboard"
              className="w-full rounded-lg border border-slate-700/40 bg-[#0E1422] py-2 pl-9 pr-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition-colors focus:border-[#8B5CF6]/60"
            />
          </div>

          {searchOpen && searchQuery.trim() && (
            <div className="absolute right-0 top-full mt-2 w-full overflow-hidden rounded-xl border border-slate-700/40 bg-[#111827] shadow-2xl shadow-black/50 sm:w-96">
              {searchResults.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-[#94A3B8]">
                  No results for “{searchQuery}”.
                </div>
              ) : (
                <ul className="max-h-80 overflow-y-auto p-1.5">
                  {searchResults.map((r, i) => (
                    <li key={`${r.kind}-${i}`}>
                      <Link
                        href={r.href}
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm text-[#F8FAFC] hover:bg-[#0E1422]"
                      >
                        <span className="truncate">{r.label}</span>
                        <span className="flex-shrink-0 text-[10px] uppercase tracking-wider text-[#94A3B8]">
                          {r.sublabel}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1">
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#94A3B8] transition-colors hover:bg-slate-800/40 hover:text-[#F8FAFC]"
              aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
              aria-expanded={notifOpen}
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#8B5CF6] px-1 text-[10px] font-semibold text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-full mt-2 w-80 overflow-hidden rounded-xl border border-slate-700/40 bg-[#111827] shadow-2xl shadow-black/50 sm:w-96">
                <div className="flex items-center justify-between border-b border-slate-700/30 px-4 py-3">
                  <span className="text-sm font-semibold text-[#F8FAFC]">Notifications</span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="text-xs font-medium text-[#A78BFA] hover:text-[#F8FAFC]"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>
                <ul className="max-h-96 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <li className="px-4 py-8 text-center text-sm text-[#94A3B8]">
                      You&apos;re all caught up.
                    </li>
                  ) : (
                    notifications.map((n) => (
                      <li key={n.id}>
                        <button
                          type="button"
                          onClick={() => onMarkRead(n.id)}
                          className={`flex w-full items-start gap-3 border-b border-slate-700/20 px-4 py-3 text-left transition-colors hover:bg-[#0E1422] ${
                            !n.read ? 'bg-[#8B5CF6]/5' : ''
                          }`}
                        >
                          <span className="mt-0.5">{kindIcon(n.kind)}</span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-2">
                              <span className="truncate text-sm font-medium text-[#F8FAFC]">
                                {n.title}
                              </span>
                              {!n.read && (
                                <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#8B5CF6]" />
                              )}
                            </span>
                            <span className="mt-0.5 block text-xs text-[#94A3B8]">
                              {n.message}
                            </span>
                          </span>
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            )}
          </div>

          <button
            type="button"
            className="hidden h-9 w-9 items-center justify-center rounded-lg text-[#94A3B8] transition-colors hover:bg-slate-800/40 hover:text-[#F8FAFC] sm:inline-flex"
            aria-label="Help"
            title="Help & Support (coming soon)"
            onClick={() => { /* Future: open help panel */ }}
          >
            <HelpCircle className="h-4 w-4" />
          </button>

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-[#F8FAFC] transition-colors hover:bg-slate-800/40"
              aria-expanded={profileOpen}
              aria-haspopup="true"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#6366F1] text-xs font-semibold text-white">
                {profile.avatarInitials}
              </span>
              <span className="hidden min-w-0 sm:block">
                <span className="block truncate text-xs font-semibold">{displayName}</span>
                <span className="block truncate text-[11px] text-[#94A3B8]">{profile.email}</span>
              </span>
              <ChevronDown className="hidden h-3.5 w-3.5 text-[#94A3B8] sm:block" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-xl border border-slate-700/40 bg-[#111827] shadow-2xl shadow-black/50">
                <div className="border-b border-slate-700/30 px-4 py-3">
                  <p className="truncate text-sm font-semibold text-[#F8FAFC]">{displayName}</p>
                  <p className="truncate text-xs text-[#94A3B8]">{profile.email}</p>
                </div>
                <div className="p-1.5">
                  <Link
                    href="/dashboard"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#F8FAFC] hover:bg-[#0E1422]"
                  >
                    <UserIcon className="h-4 w-4" />
                    View profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => setProfileOpen(false)}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#94A3B8] hover:bg-[#0E1422]"
                  >
                    <AlertCircle className="h-4 w-4" />
                    Settings (coming soon)
                  </button>
                  {onLogout && (
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        onLogout();
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-400 hover:bg-rose-500/10"
                    >
                      <LogOut className="h-4 w-4" />
                      Log out
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}