import {
  GraduationCap,
  Home as HomeIcon,
  Briefcase,
  ShieldCheck,
  Languages,
  Compass,
} from 'lucide-react';
import type {
  AgentDefinition,
  AgentActivityItem,
  AgentRecommendation,
  DemoStudentProfile,
} from '../../types/agents';

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const now = new Date();
const addDays = (d: number): string => {
  const dt = new Date(now);
  dt.setDate(dt.getDate() + d);
  return dt.toISOString();
};

/* ------------------------------------------------------------------ */
/*  Six JADIS specialist agents                                        */
/* ------------------------------------------------------------------ */

export const AGENTS: AgentDefinition[] = [
  {
    id: 'university',
    name: 'University & Admissions Agent',
    shortName: 'University',
    description:
      'Find German universities, discover degree programmes, understand admission requirements and manage applications.',
    purpose:
      'Help international students discover suitable German universities, understand admission requirements and manage the full application process from first shortlist to submission.',
    category: 'Education',
    icon: GraduationCap,
    accent: 'from-violet-500 to-indigo-500',
    availability: 'available',
    route: '/dashboard/universities',
    capabilities: [
      'University discovery',
      'Programme matching',
      'Admission requirement explanations',
      'Application tracking',
      'Document checklist',
      'Application preparation',
    ],
    highlightedCapabilities: [
      'University discovery',
      'Programme matching',
      'Application tracking',
    ],
    exampleQuestions: [
      'Find English-taught AI Master\u2019s programmes in Germany.',
      'Find public universities with no tuition fees.',
      'What documents do I need to apply?',
    ],
    futureIntegrations: [
      'Verified university and programme data providers',
      'Official application portals',
      'Uni-assist information',
      'AI-driven eligibility suggestions',
    ],
  },
  {
    id: 'housing',
    name: 'Housing Agent',
    shortName: 'Housing',
    description:
      'Discover accommodation in Germany, manage rental applications and communicate with landlords.',
    purpose:
      'Help students find safe, appropriate accommodation and guide them through the German rental process — from apartment search to landlord communication.',
    category: 'Accommodation',
    icon: HomeIcon,
    accent: 'from-emerald-500 to-teal-500',
    availability: 'available',
    route: '/dashboard/housing',
    capabilities: [
      'Apartment discovery',
      'Smart property matching',
      'Rental document guidance',
      'German landlord message generator',
      'Application tracking',
      'Rental scam awareness',
    ],
    highlightedCapabilities: [
      'Apartment discovery',
      'Rental document guidance',
      'Rental scam awareness',
    ],
    exampleQuestions: [
      'Find furnished apartments in Leipzig under \u20ac700 warm rent.',
      'Explain the German rental application process.',
      'What documents do I need to rent an apartment?',
    ],
    futureIntegrations: [
      'Verified accommodation data providers',
      'Map and geolocation services',
      'Secure document storage for rental applications',
      'AI-driven scam detection',
    ],
  },
  {
    id: 'jobs',
    name: 'Jobs & Employment Agent',
    shortName: 'Jobs',
    description:
      'Find student jobs, internships and professional opportunities in Germany.',
    purpose:
      'Help international students find suitable work in Germany, prepare applications and understand German student employment regulations.',
    category: 'Employment',
    icon: Briefcase,
    accent: 'from-sky-500 to-blue-500',
    availability: 'available',
    route: '/dashboard/jobs',
    capabilities: [
      'Werkstudent search',
      'Internship discovery',
      'Minijob search',
      'CV assistance',
      'Cover letter generation',
      'Interview preparation',
      'Employment regulation guidance',
    ],
    highlightedCapabilities: [
      'Werkstudent search',
      'CV assistance',
      'Interview preparation',
    ],
    exampleQuestions: [
      'Find Werkstudent jobs in Leipzig.',
      'Explain the difference between Minijob and Werkstudent.',
      'Improve my CV for an AI Engineer position.',
    ],
    futureIntegrations: [
      'Verified job-search APIs and data providers',
      'Secure CV and document storage',
      'AI-powered CV analysis',
      'Interview simulation with real AI',
    ],
  },
  {
    id: 'immigration',
    name: 'Immigration & Germany Guide Agent',
    shortName: 'Immigration',
    description:
      'Understand German immigration procedures, residence permits and important administrative processes.',
    purpose:
      'Guide students through German immigration procedures, help them prepare for Ausl\u00e4nderbeh\u00f6rde appointments and track important administrative deadlines.',
    category: 'Immigration',
    icon: ShieldCheck,
    accent: 'from-rose-500 to-pink-500',
    availability: 'coming_soon',
    capabilities: [
      'Residence permit guidance',
      'Anmeldung guidance',
      'Ausl\u00e4nderbeh\u00f6rde preparation',
      'Document checklists',
      'Official correspondence assistance',
      'Administrative deadline tracking',
    ],
    highlightedCapabilities: [
      'Residence permit guidance',
      'Anmeldung guidance',
      'Document checklists',
    ],
    exampleQuestions: [
      'Explain my residence permit requirements.',
      'How do I complete my Anmeldung?',
      'What documents should I bring to the Ausl\u00e4nderbeh\u00f6rde?',
    ],
    futureIntegrations: [
      'Official immigration information (verified sources)',
      'Appointment preparation assistance',
      'Secure document checklists',
      'Deadline tracking and reminders',
    ],
  },
  {
    id: 'language',
    name: 'German Language & Integration Agent',
    shortName: 'German',
    description:
      'Improve German language skills and become confident communicating in everyday German life.',
    purpose:
      'Support German language learning from A1 to C1 and help students become confident with everyday German, exams and cultural integration.',
    category: 'Language',
    icon: Languages,
    accent: 'from-amber-500 to-orange-500',
    availability: 'coming_soon',
    capabilities: [
      'A1 to C1 learning support',
      'Goethe and telc exam preparation',
      'Grammar explanations',
      'Vocabulary learning',
      'Conversation practice',
      'German email writing',
      'Daily-life translation',
    ],
    highlightedCapabilities: [
      'A1 to C1 learning support',
      'Goethe and telc exam preparation',
      'Conversation practice',
    ],
    exampleQuestions: [
      'Help me prepare for the Goethe B1 exam.',
      'Explain the difference between "der", "die" and "das".',
      'Help me write a formal German email.',
    ],
    futureIntegrations: [
      'AI conversation practice with feedback',
      'Exam preparation materials',
      'Personalised vocabulary tracks',
      'Translation services',
    ],
  },
  {
    id: 'student_life',
    name: 'Student Life & Career Agent',
    shortName: 'Student Life',
    description:
      'Manage student life, finances, personal development and long-term career goals.',
    purpose:
      'Help students manage their finances, plan their career, build professional networks and integrate smoothly into German student life.',
    category: 'Student Life',
    icon: Compass,
    accent: 'from-fuchsia-500 to-purple-500',
    availability: 'coming_soon',
    capabilities: [
      'Student budgeting',
      'Cost-of-living guidance',
      'Career planning',
      'Networking',
      'Personal productivity',
      'Learning roadmaps',
      'Student integration',
    ],
    highlightedCapabilities: [
      'Student budgeting',
      'Career planning',
      'Learning roadmaps',
    ],
    exampleQuestions: [
      'Help me plan my monthly budget as a student.',
      'What is a realistic career path for an AI Engineer?',
      'How can I build a professional network in Germany?',
    ],
    futureIntegrations: [
      'Personalised learning roadmaps',
      'Career goal tracking',
      'Networking suggestions',
      'Budget planning tools',
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Categories                                                         */
/* ------------------------------------------------------------------ */

export const AGENT_CATEGORIES = [
  'Education',
  'Accommodation',
  'Employment',
  'Immigration',
  'Language',
  'Student Life',
] as const;

/* ------------------------------------------------------------------ */
/*  Demo activity                                                      */
/* ------------------------------------------------------------------ */

export const DEMO_ACTIVITY: AgentActivityItem[] = [
  {
    id: 'act-1',
    agentId: 'university',
    agentName: 'University Agent',
    action: 'Programme shortlist updated (demo)',
    timestamp: addDays(-1),
  },
  {
    id: 'act-2',
    agentId: 'housing',
    agentName: 'Housing Agent',
    action: 'Property search completed (demo)',
    timestamp: addDays(-2),
  },
  {
    id: 'act-3',
    agentId: 'jobs',
    agentName: 'Jobs Agent',
    action: 'Career profile reviewed (demo)',
    timestamp: addDays(-3),
  },
  {
    id: 'act-4',
    agentId: 'language',
    agentName: 'German Agent',
    action: 'Daily vocabulary practice completed (demo)',
    timestamp: addDays(-4),
  },
];

/* ------------------------------------------------------------------ */
/*  Demo student profile + recommendations                             */
/* ------------------------------------------------------------------ */

export const DEFAULT_STUDENT_PROFILE: DemoStudentProfile = {
  stage: 'new_student',
  isDemo: true,
};

export const DEMO_RECOMMENDATIONS: AgentRecommendation[] = [
  {
    id: 'rec-1',
    agentId: 'university',
    reason: 'Start with university and programme discovery.',
    priority: 'high',
  },
  {
    id: 'rec-2',
    agentId: 'immigration',
    reason: 'Prepare for residence permit and Anmeldung procedures.',
    priority: 'medium',
  },
  {
    id: 'rec-3',
    agentId: 'housing',
    reason: 'Search for accommodation near your preferred study location.',
    priority: 'medium',
  },
];

/* ------------------------------------------------------------------ */
/*  Journey order                                                      */
/* ------------------------------------------------------------------ */

export const JOURNEY_ORDER: string[] = [
  'university',
  'immigration',
  'housing',
  'language',
  'jobs',
  'student_life',
];