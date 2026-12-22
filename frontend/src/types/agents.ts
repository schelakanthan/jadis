import type { LucideIcon } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Agent status                                                       */
/* ------------------------------------------------------------------ */

export type AgentAvailability = 'available' | 'coming_soon';

export type AgentCategory =
  | 'Education'
  | 'Accommodation'
  | 'Employment'
  | 'Immigration'
  | 'Language'
  | 'Student Life';

/* ------------------------------------------------------------------ */
/*  Agent                                                              */
/* ------------------------------------------------------------------ */

export interface AgentDefinition {
  id: string;
  name: string;
  shortName: string;
  description: string;
  purpose: string;
  category: AgentCategory;
  icon: LucideIcon;
  accent: string;
  availability: AgentAvailability;
  /** Actual route if implemented. Undefined if coming soon. */
  route?: string;
  capabilities: string[];
  highlightedCapabilities: string[];
  exampleQuestions: string[];
  futureIntegrations: string[];
}

/* ------------------------------------------------------------------ */
/*  Activity                                                           */
/* ------------------------------------------------------------------ */

export interface AgentActivityItem {
  id: string;
  agentId: string;
  agentName: string;
  action: string;
  timestamp: string; // ISO
}

/* ------------------------------------------------------------------ */
/*  Recommendation                                                     */
/* ------------------------------------------------------------------ */

export interface AgentRecommendation {
  id: string;
  agentId: string;
  reason: string;
  priority: 'high' | 'medium' | 'low';
}

/* ------------------------------------------------------------------ */
/*  Student profile (demo)                                             */
/* ------------------------------------------------------------------ */

export interface DemoStudentProfile {
  stage: 'new_student' | 'searching_housing' | 'searching_jobs' | 'preparing_immigration' | 'improving_german';
  isDemo: true;
}