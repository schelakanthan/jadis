import {
  GraduationCap,
  Home as HomeIcon,
  Briefcase,
  ShieldCheck,
  Languages,
  Compass,
  FileText,
  ListChecks,
  Bot,
  type LucideIcon,
} from 'lucide-react';
import type {
  StudentProfile,
  StatCardData,
  DashboardStats,
  JourneyStage,
  Agent,
  Task,
  Notification,
  Recommendation,
  ActivityItem,
} from '../types/dashboard';

/* ------------------------------------------------------------------ */
/*  Profile (demo)                                                     */
/* ------------------------------------------------------------------ */

export const DEMO_PROFILE: StudentProfile = {
  id: 'demo-user-001',
  firstName: 'Amara',
  lastName: 'Okafor',
  email: 'amara.okafor@example.com',
  avatarInitials: 'AO',
  status: 'Applicant',
  university: 'Technical University of Munich',
  city: 'Munich',
  countryOfOrigin: 'Nigeria',
  isDemo: true,
};

/* ------------------------------------------------------------------ */
/*  Stats (demo)                                                       */
/* ------------------------------------------------------------------ */

const apps: StatCardData = {
  id: 'applications',
  title: 'My Applications',
  icon: GraduationCap,
  primary: '4',
  primaryLabel: 'Total applications',
  secondary: '2',
  secondaryLabel: 'Pending',
  tertiary: '2',
  tertiaryLabel: 'Completed',
  accent: 'violet',
};

const docs: StatCardData = {
  id: 'documents',
  title: 'My Documents',
  icon: FileText,
  primary: '7',
  primaryLabel: 'Uploaded documents',
  secondary: '2',
  secondaryLabel: 'Missing',
  tertiary: 'Verified',
  tertiaryLabel: 'Verification status',
  accent: 'indigo',
};

const tasksStat: StatCardData = {
  id: 'tasks',
  title: 'My Tasks',
  icon: ListChecks,
  primary: '3',
  primaryLabel: 'Pending tasks',
  secondary: '2',
  secondaryLabel: 'Completed',
  tertiary: '2',
  tertiaryLabel: 'Due this week',
  accent: 'amber',
};

const agentsStat: StatCardData = {
  id: 'agents',
  title: 'AI Agents',
  icon: Bot,
  primary: '6',
  primaryLabel: 'Available agents',
  secondary: '2',
  secondaryLabel: 'Active conversations',
  tertiary: 'Active',
  tertiaryLabel: 'Agent activity',
  accent: 'emerald',
};

export const DEMO_STATS: DashboardStats = {
  applications: apps,
  documents: docs,
  tasks: tasksStat,
  agents: agentsStat,
};

/* ------------------------------------------------------------------ */
/*  Journey (demo)                                                     */
/* ------------------------------------------------------------------ */

export const DEMO_JOURNEY: JourneyStage[] = [
  {
    id: 'research',
    order: 1,
    title: 'Research & Planning',
    description: 'Explore programmes, cities and requirements.',
    status: 'completed',
    progress: 100,
    tasksTotal: 4,
    tasksDone: 4,
  },
  {
    id: 'applications',
    order: 2,
    title: 'University Applications',
    description: 'Prepare documents and submit applications.',
    status: 'in_progress',
    progress: 65,
    tasksTotal: 6,
    tasksDone: 4,
  },
  {
    id: 'admission',
    order: 3,
    title: 'Admission & Enrollment',
    description: 'Accept offers and complete enrollment.',
    status: 'in_progress',
    progress: 30,
    tasksTotal: 5,
    tasksDone: 1,
  },
  {
    id: 'accommodation',
    order: 4,
    title: 'Accommodation',
    description: 'Find and secure housing near campus.',
    status: 'not_started',
    progress: 0,
    tasksTotal: 4,
    tasksDone: 0,
  },
  {
    id: 'visa',
    order: 5,
    title: 'Visa & Immigration',
    description: 'Apply for residence permit and prepare documents.',
    status: 'not_started',
    progress: 0,
    tasksTotal: 5,
    tasksDone: 0,
  },
  {
    id: 'arrival',
    order: 6,
    title: 'Arrival & Anmeldung',
    description: 'City registration, banking and admin essentials.',
    status: 'not_started',
    progress: 0,
    tasksTotal: 5,
    tasksDone: 0,
  },
  {
    id: 'life',
    order: 7,
    title: 'Student Life & Career',
    description: 'Settle in, build networks and start your career.',
    status: 'not_started',
    progress: 0,
    tasksTotal: 6,
    tasksDone: 0,
  },
];

/* ------------------------------------------------------------------ */
/*  Agents (demo)                                                      */
/* ------------------------------------------------------------------ */

export const AGENTS: Agent[] = [
  {
    id: 'university',
    name: 'University & Admissions Agent',
    shortName: 'University',
    description:
      'Discover programmes, understand admission requirements and prepare your application documents.',
    capabilities: ['University discovery', 'Application assistance', 'Admission requirements'],
    icon: GraduationCap,
    accent: 'from-violet-500 to-indigo-500',
    status: 'available',
    route: '/university-agent',
  },
  {
    id: 'housing',
    name: 'Housing Agent',
    shortName: 'Housing',
    description:
      'Find apartments and WG rooms, understand rental contracts and communicate with landlords.',
    capabilities: ['Accommodation discovery', 'Rental applications', 'Landlord communication'],
    icon: HomeIcon,
    accent: 'from-emerald-500 to-teal-500',
    status: 'available',
    route: '/room-agent',
  },
  {
    id: 'jobs',
    name: 'Jobs & Employment Agent',
    shortName: 'Jobs',
    description: 'Discover Werkstudent roles, internships and Minijobs that fit your schedule.',
    capabilities: ['Werkstudent positions', 'Internships & Minijobs', 'Career opportunities'],
    icon: Briefcase,
    accent: 'from-sky-500 to-blue-500',
    status: 'available',
    route: '/job-agent',
  },
  {
    id: 'immigration',
    name: 'Immigration & Germany Guide',
    shortName: 'Immigration',
    description:
      'Navigate residence permits, Anmeldung and official document guidance with clear steps.',
    capabilities: ['Residence permits', 'Anmeldung guidance', 'Official document guidance'],
    icon: ShieldCheck,
    accent: 'from-rose-500 to-pink-500',
    status: 'available',
    route: '/visa-agent',
  },
  {
    id: 'language',
    name: 'German Language & Integration',
    shortName: 'Language',
    description:
      'Build practical German, translate documents and integrate smoothly into daily life.',
    capabilities: ['German learning', 'Translation', 'Daily communication'],
    icon: Languages,
    accent: 'from-amber-500 to-orange-500',
    status: 'available',
    route: '/language-agent',
  },
  {
    id: 'life',
    name: 'Student Life & Career',
    shortName: 'Student Life',
    description:
      'Plan your budget, build a professional network and develop your career in Germany.',
    capabilities: ['Budget planning', 'Professional networking', 'Career development'],
    icon: Compass,
    accent: 'from-fuchsia-500 to-purple-500',
    status: 'available',
    route: '/career-agent',
  },
];

/* ------------------------------------------------------------------ */
/*  Tasks (demo)                                                       */
/* ------------------------------------------------------------------ */

const now = new Date();
const addDays = (d: number): string => {
  const dt = new Date(now);
  dt.setDate(dt.getDate() + d);
  return dt.toISOString();
};

export const DEMO_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Check university admission requirements',
    category: 'University',
    priority: 'high',
    dueDate: addDays(3),
    completed: false,
    createdAt: addDays(-5),
  },
  {
    id: 'task-2',
    title: 'Prepare enrollment documents',
    category: 'Documents',
    priority: 'high',
    dueDate: addDays(7),
    completed: false,
    createdAt: addDays(-4),
  },
  {
    id: 'task-3',
    title: 'Search for accommodation near campus',
    category: 'Housing',
    priority: 'medium',
    dueDate: addDays(14),
    completed: false,
    createdAt: addDays(-3),
  },
  {
    id: 'task-4',
    title: 'Review residence permit documents',
    category: 'Immigration',
    priority: 'medium',
    dueDate: addDays(21),
    completed: false,
    createdAt: addDays(-2),
  },
  {
    id: 'task-5',
    title: 'Update German language learning goals',
    category: 'Language',
    priority: 'low',
    dueDate: addDays(30),
    completed: true,
    createdAt: addDays(-10),
  },
  {
    id: 'task-6',
    title: 'Set up budget plan for first semester',
    category: 'Student Life',
    priority: 'low',
    dueDate: addDays(45),
    completed: false,
    createdAt: addDays(-1),
  },
];

/* ------------------------------------------------------------------ */
/*  Notifications (demo)                                               */
/* ------------------------------------------------------------------ */

export const DEMO_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    kind: 'deadline',
    title: 'Upcoming deadline',
    message: 'Enrollment documents due in 7 days.',
    timestamp: addDays(-1),
    read: false,
  },
  {
    id: 'n2',
    kind: 'task',
    title: 'Task reminder',
    message: 'Check university admission requirements.',
    timestamp: addDays(-1),
    read: false,
  },
  {
    id: 'n3',
    kind: 'profile',
    title: 'Complete your profile',
    message: 'Add your study goals to improve recommendations.',
    timestamp: addDays(-2),
    read: true,
  },
  {
    id: 'n4',
    kind: 'agent',
    title: 'University Agent update',
    message: 'Two new programmes match your preferences.',
    timestamp: addDays(-3),
    read: true,
  },
];

/* ------------------------------------------------------------------ */
/*  Recommendations (demo)                                             */
/* ------------------------------------------------------------------ */

export const DEMO_RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'r1',
    category: 'university',
    title: 'M.Sc. Computer Science (English-taught)',
    location: 'Munich, Germany',
    description:
      'Demonstration programme matching your interests. Admission requirements and deadlines are sample data.',
    actionLabel: 'View programme',
    actionHref: '/university-agent',
  },
  {
    id: 'r2',
    category: 'housing',
    title: 'WG room near campus',
    location: 'Munich, Germany',
    description:
      'Demonstration listing. Real accommodation listings will appear once the Housing Agent is connected.',
    actionLabel: 'Open Housing Agent',
    actionHref: '/room-agent',
  },
  {
    id: 'r3',
    category: 'job',
    title: 'Werkstudent — Software Engineering',
    location: 'Remote / Munich',
    description:
      'Demonstration opportunity. Live job listings will appear once the Jobs Agent is connected.',
    actionLabel: 'Open Jobs Agent',
    actionHref: '/job-agent',
  },
  {
    id: 'r4',
    category: 'admin',
    title: 'Anmeldung reminder',
    location: 'Germany',
    description:
      'Remember to register your address within 14 days of moving into your accommodation.',
    actionLabel: 'Open Immigration Agent',
    actionHref: '/visa-agent',
  },
];


/* ------------------------------------------------------------------ */
/*  Sidebar navigation                                                 */
/* ------------------------------------------------------------------ */

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  implemented: boolean;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}
/* ------------------------------------------------------------------ */
/*  Activity (demo)                                                    */
/* ------------------------------------------------------------------ */

export const DEMO_ACTIVITY: ActivityItem[] = [
  {
    id: 'a1',
    kind: 'profile',
    title: 'Profile updated',
    description: 'You added your target study city.',
    timestamp: addDays(-1),
  },
  {
    id: 'a2',
    kind: 'task',
    title: 'New task added',
    description: 'Set up budget plan for first semester.',
    timestamp: addDays(-1),
  },
  {
    id: 'a3',
    kind: 'agent',
    title: 'AI conversation started',
    description: 'University Agent — programme discovery.',
    timestamp: addDays(-2),
  },
  {
    id: 'a4',
    kind: 'document',
    title: 'Document uploaded',
    description: 'Transcript of records (demo).',
    timestamp: addDays(-3),
  },
  {
    id: 'a5',
    kind: 'application',
    title: 'Application status changed',
    description: 'Technical University of Munich — In review.',
    timestamp: addDays(-4),
  },
];

/* ------------------------------------------------------------------ */
/*  Sidebar navigation groups                                          */
/* ------------------------------------------------------------------ */

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  implemented: boolean;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Overview',
    items: [{ label: 'Dashboard', href: '/dashboard', icon: ListChecks, implemented: true }],
  },
 {
  label: 'AI Ecosystem',
  items: [
    { label: 'AI Agents', href: '/dashboard/agents', icon: Bot, implemented: true },
    { label: 'AI Assistant', href: '/dashboard/assistant', icon: Compass, implemented: false },
  ],
},
  {
    label: 'Your Germany Journey',
    items: [
{ label: 'Universities', href: '/dashboard/universities', icon: GraduationCap, implemented: true },      { label: 'Housing', href: '/dashboard/housing', icon: HomeIcon, implemented: true },
{ label: 'Jobs & Careers', href: '/dashboard/jobs', icon: Briefcase, implemented: true },      { label: 'Immigration', href: '/visa-agent', icon: ShieldCheck, implemented: true },
      { label: 'German Learning', href: '/language-agent', icon: Languages, implemented: true },
      { label: 'Student Life', href: '/career-agent', icon: Compass, implemented: true },
    ],
  },
  {
    label: 'Management',
    items: [
      { label: 'My Documents', href: '/dashboard/documents', icon: FileText, implemented: false },
      { label: 'Tasks & Deadlines', href: '/dashboard/tasks', icon: ListChecks, implemented: false },
      {
        label: 'Applications',
        href: '/dashboard/applications',
        icon: GraduationCap,
        implemented: false,
      },
      { label: 'Calendar', href: '/dashboard/calendar', icon: ListChecks, implemented: false },
    ],
  },
];