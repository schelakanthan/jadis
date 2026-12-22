'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Settings,
  LogOut,
  X,
} from 'lucide-react';
import { NAV_GROUPS } from '../../data/dashboard';
import type { StudentProfile } from '../../types/dashboard';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
  profile: StudentProfile;
  onLogout?: () => void;
}

function JadMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dashboard-logo" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" stroke="url(#dashboard-logo)" strokeWidth="1.5" />
      <path
        d="M20.5 9.5C18 9.5 16 11.5 16 14v6.5c0 1.1-.9 2-2 2s-2-.9-2-2"
        stroke="url(#dashboard-logo)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="20.5" cy="9.5" r="1.5" fill="#A78BFA" />
    </svg>
  );
}

export default function Sidebar({
  collapsed,
  onToggle,
  mobileOpen,
  onMobileClose,
  profile,
  onLogout,
}: SidebarProps) {
  const router = useRouter();
  const [comingSoon, setComingSoon] = useState<string | null>(null);

  const handleItemClick = (
    e: React.MouseEvent,
    href: string,
    implemented: boolean,
    label: string
  ) => {
    if (!implemented) {
      e.preventDefault();
      setComingSoon(label);
      window.setTimeout(() => setComingSoon(null), 2500);
    } else {
      onMobileClose();
    }
  };

  const isActive = (href: string) => {
    if (router.pathname === href) return true;
    return router.pathname.startsWith(`${href}/`);
  };

  const displayName = `${profile.firstName} ${profile.lastName}`.trim() || profile.email;

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0B1020]">
      <div
        className={`flex h-16 items-center border-b border-slate-700/30 px-3 ${
          collapsed ? 'justify-center' : 'justify-between'
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5" aria-label="JADIS home">
          <JadMark />
          {!collapsed && (
            <span className="text-base font-semibold tracking-tight text-[#F8FAFC]">JADIS</span>
          )}
        </Link>
        {!collapsed && (
          <button
            type="button"
            onClick={onToggle}
            className="hidden h-8 w-8 items-center justify-center rounded-lg text-[#94A3B8] transition-colors hover:bg-slate-800/40 hover:text-[#F8FAFC] lg:inline-flex"
            aria-label="Collapse sidebar"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}
      </div>

      {collapsed && (
        <div className="hidden justify-center border-b border-slate-700/30 py-2 lg:flex">
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#94A3B8] transition-colors hover:bg-slate-800/40 hover:text-[#F8FAFC]"
            aria-label="Expand sidebar"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      <nav aria-label="Dashboard navigation" className="flex-1 overflow-y-auto px-2 py-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="mb-5">
            {!collapsed && (
              <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                {group.label}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={(e) => handleItemClick(e, item.href, item.implemented, item.label)}
                      title={collapsed ? item.label : undefined}
                      className={`group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#8B5CF6]/15 text-[#A78BFA]'
                          : 'text-[#94A3B8] hover:bg-slate-800/40 hover:text-[#F8FAFC]'
                      } ${collapsed ? 'justify-center' : ''}`}
                    >
                      <Icon className="h-4 w-4 flex-shrink-0" />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-slate-700/30 p-2">
        <ul className="space-y-0.5">
          <li>
            <button
              type="button"
              onClick={() => {
                setComingSoon('Help & Support');
                window.setTimeout(() => setComingSoon(null), 2500);
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[#94A3B8] transition-colors hover:bg-slate-800/40 hover:text-[#F8FAFC] ${
                collapsed ? 'justify-center' : ''
              }`}
            >
              <HelpCircle className="h-4 w-4 flex-shrink-0" />
              {!collapsed && <span>Help &amp; Support</span>}
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => {
                setComingSoon('Settings');
                window.setTimeout(() => setComingSoon(null), 2500);
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[#94A3B8] transition-colors hover:bg-slate-800/40 hover:text-[#F8FAFC] ${
                collapsed ? 'justify-center' : ''
              }`}
            >
              <Settings className="h-4 w-4 flex-shrink-0" />
              {!collapsed && <span>Settings</span>}
            </button>
          </li>
        </ul>

        <div
          className={`mt-3 flex items-center gap-2.5 rounded-lg border border-slate-700/30 bg-[#0E1422] p-2 ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#6366F1] text-xs font-semibold text-white">
            {profile.avatarInitials}
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[#F8FAFC]">{displayName}</p>
              <p className="truncate text-[11px] text-[#94A3B8]">{profile.email}</p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            if (onLogout) {
              onLogout();
            } else {
              setComingSoon('Logout');
              window.setTimeout(() => setComingSoon(null), 2500);
            }
          }}
          className={`mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[#94A3B8] transition-colors hover:bg-rose-500/10 hover:text-rose-400 ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <LogOut className="h-4 w-4 flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>

      {comingSoon && (
        <div
          role="status"
          className="absolute bottom-24 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-200 shadow-lg"
        >
          {comingSoon} — coming soon
        </div>
      )}
    </div>
  );

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden border-r border-slate-700/30 transition-all duration-300 lg:block ${
          collapsed ? 'w-16' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div
          onClick={onMobileClose}
          className={`absolute inset-0 bg-black/60 transition-opacity duration-200 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          className={`absolute inset-y-0 left-0 w-64 max-w-[85vw] transform border-r border-slate-700/30 bg-[#0B1020] transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex h-full flex-col">
            <div className="flex h-16 items-center justify-between border-b border-slate-700/30 px-3">
              <Link href="/" className="flex items-center gap-2.5">
                <JadMark />
                <span className="text-base font-semibold tracking-tight text-[#F8FAFC]">JADIS</span>
              </Link>
              <button
                type="button"
                onClick={onMobileClose}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-slate-800/40 hover:text-[#F8FAFC]"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">{sidebarContent}</div>
          </div>
        </aside>
      </div>
    </>
  );
}