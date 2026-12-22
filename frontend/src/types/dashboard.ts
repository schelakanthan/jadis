import type { LucideIcon } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Student Profile                                                    */
/* ------------------------------------------------------------------ */

export interface StudentProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatarInitials: string;
  status: 'Prospective Student' | 'Applicant' | 'Admitted' | 'Enrolled';
  university: string | null;
  city: string | null;
  countryOfOrigin: string;
  /** Demo flag so UI can label sample data */
  isDemo: boolean;
}

/* ------------------------------------------------------------------ */
/*  Overview Stats                                                     */
/* ------------------------------------------------------------------ */

export interface StatCardData {
  id: string;
  title: string;
  icon: LucideIcon;
  primary: string;
  primaryLabel: string;
  secondary: string;
  secondaryLabel: string;
  tertiary?: string;
  tertiaryLabel?: string;
  accent: 'violet' | 'indigo' | 'emerald' | 'amber' | 'rose';
}

export interface DashboardStats {
  applications: StatCardData;
  documents: StatCardData;
  tasks: StatCardData;
  agents: StatCardData;
}

/* ------------------------------------------------------------------ */
/*  Journey                                                            */
/* ------------------------------------------------------------------ */

export type JourneyStageStatus = 'completed' | 'in_progress' | 'not_started';

export interface JourneyStage {
  id: string;
  order: number;
  title: string;
  description: string;
  status: JourneyStageStatus;
  progress: number; // 0–100
  tasksTotal: number;
  tasksDone: number;
}

/* ------------------------------------------------------------------ */
/*  Agents                                                             */
/* ------------------------------------------------------------------ */

export type AgentStatus = 'available' | 'busy' | 'maintenance';

export interface Agent {
  id: string;
  name: string;
  shortName: string;
  description: string;
  capabilities: [string, string, string];
  icon: LucideIcon;
  accent: string;
  status: AgentStatus;
  route: string;
}

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

/* ------------------------------------------------------------------ */
/*  Tasks                                                              */
/* ------------------------------------------------------------------ */

export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskCategory =
  | 'University'
  | 'Housing'
  | 'Jobs'
  | 'Immigration'
  | 'Language'
  | 'Student Life'
  | 'Documents';

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  priority: TaskPriority;
  dueDate: string; // ISO date string
  completed: boolean;
  createdAt: string;
}

/* ------------------------------------------------------------------ */
/*  Notifications                                                      */
/* ------------------------------------------------------------------ */

export type NotificationKind = 'task' | 'deadline' | 'profile' | 'agent';

export interface Notification {
  id: string;
  kind: NotificationKind;
  title: string;
  message: string;
  timestamp: string; // ISO
  read: boolean;
}

/* ------------------------------------------------------------------ */
/*  Recommendations                                                    */
/* ------------------------------------------------------------------ */

export interface Recommendation {
  id: string;
  category: 'university' | 'housing' | 'job' | 'admin';
  title: string;
  location: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}

/* ------------------------------------------------------------------ */
/*  Activity                                                           */
/* ------------------------------------------------------------------ */

export type ActivityKind =
  | 'profile'
  | 'task'
  | 'agent'
  | 'document'
  | 'application';

export interface ActivityItem {
  id: string;
  kind: ActivityKind;
  title: string;
  description: string;
  timestamp: string; // ISO
}