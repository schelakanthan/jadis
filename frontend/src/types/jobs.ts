import type { LucideIcon } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Company                                                            */
/* ------------------------------------------------------------------ */

export interface Company {
  id: string;
  name: string;
  industry: string;
  size: 'startup' | 'smb' | 'mid-size' | 'enterprise';
  city: string;
  description: string;
  isDemo: true;
}

/* ------------------------------------------------------------------ */
/*  Job                                                                */
/* ------------------------------------------------------------------ */

export type EmploymentType =
  | 'werkstudent'
  | 'internship'
  | 'minijob'
  | 'part_time'
  | 'full_time'
  | 'graduate';

export type WorkArrangement = 'remote' | 'hybrid' | 'on_site';

export type LanguageRequirement = 'english' | 'german' | 'both' | 'no_german_required';

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  city: string;
  employmentType: EmploymentType;
  workArrangement: WorkArrangement;
  language: LanguageRequirement;
  /** Optional — demo salaries only, may be undefined */
  salaryRange?: string;
  weeklyHours: number;
  contractDuration: string;
  startDate: string; // ISO
  postedDate: string; // ISO
  requiredSkills: string[];
  description: string;
  responsibilities: string[];
  qualifications: string[];
  benefits: string[];
  applicationRequirements: string[];
  isDemo: true;
  /** Local image seed for placeholder */
  imageSeed: string;
}

/* ------------------------------------------------------------------ */
/*  Search filters                                                     */
/* ------------------------------------------------------------------ */

export interface JobSearchFilters {
  query: string;
  employmentTypes: EmploymentType[];
  workArrangements: WorkArrangement[];
  language: 'any' | LanguageRequirement;
  salaryMin: number | null;
  salaryMax: number | null;
  weeklyHoursMin: number | null;
  weeklyHoursMax: number | null;
  contractDuration: 'any' | 'short' | 'medium' | 'long';
  startDate: string;
  location: string;
  noGermanRequired: boolean;
}

export type JobSortOption = 'newest' | 'salary_high_low' | 'best_match' | 'weekly_hours';

/* ------------------------------------------------------------------ */
/*  Student career profile                                             */
/* ------------------------------------------------------------------ */

export interface StudentCareerProfile {
  education: string;
  degreeSubject: string;
  technicalSkills: string[];
  workExperience: string;
  germanLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'Native';
  englishLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'Native';
  preferredEmploymentTypes: EmploymentType[];
  desiredWeeklyHours: number;
  preferredCities: string[];
  salaryExpectation: number;
  careerInterests: string[];
}

/* ------------------------------------------------------------------ */
/*  Job match                                                          */
/* ------------------------------------------------------------------ */

export interface JobMatch {
  jobId: string;
  /** Demo recommendation score — not a hiring probability */
  matchScore: number;
  matchingSkills: string[];
  missingSkills: string[];
  languageCompatibility: string;
  locationCompatibility: string;
  suggestions: string[];
}

/* ------------------------------------------------------------------ */
/*  Application                                                        */
/* ------------------------------------------------------------------ */

export type ApplicationStage =
  | 'saved'
  | 'preparing'
  | 'applied'
  | 'assessment'
  | 'interview_scheduled'
  | 'offer_received'
  | 'rejected';

export interface JobApplication {
  id: string;
  jobId: string;
  stage: ApplicationStage;
  notes: string;
  interviewDate?: string;
  companyContact?: string;
  createdAt: string;
  updatedAt: string;
}

/* ------------------------------------------------------------------ */
/*  CV + cover letter                                                  */
/* ------------------------------------------------------------------ */

export interface CVProfile {
  fullName: string;
  headline: string;
  summary: string;
  skills: string[];
  experience: string;
  education: string;
}

export interface CoverLetter {
  jobTitle: string;
  companyName: string;
  language: 'english' | 'german';
  body: string;
}

/* ------------------------------------------------------------------ */
/*  Interview                                                          */
/* ------------------------------------------------------------------ */

export interface InterviewQuestion {
  id: string;
  category: 'general' | 'technical' | 'hr' | 'german_workplace' | 'behavioral';
  language: 'english' | 'german';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  suggestedAnswer: string;
}

export interface InterviewSession {
  jobCategory: string;
  language: 'english' | 'german';
  experienceLevel: 'student' | 'graduate' | 'entry_level';
  difficulty: 'easy' | 'medium' | 'hard';
}

/* ------------------------------------------------------------------ */
/*  Career roadmap                                                     */
/* ------------------------------------------------------------------ */

export interface CareerRoadmap {
  id: string;
  title: string;
  description: string;
  durationMonths: number;
  steps: {
    title: string;
    description: string;
    focus: string;
  }[];
  recommendedSkills: string[];
  portfolioIdeas: string[];
}

/* ------------------------------------------------------------------ */
/*  Employment guide                                                   */
/* ------------------------------------------------------------------ */

export interface EmploymentGuideEntry {
  id: string;
  title: string;
  summary: string;
  details: string[];
  icon: LucideIcon;
  warning?: string;
}

/* ------------------------------------------------------------------ */
/*  Chat                                                               */
/* ------------------------------------------------------------------ */

export interface CareerChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}