import type { LucideIcon } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  University                                                         */
/* ------------------------------------------------------------------ */

export type UniversityType = 'public' | 'private';

export interface University {
  id: string;
  name: string;
  city: string;
  federalState: string;
  type: UniversityType;
  /** Optional verified official website URL — leave blank if not verified */
  officialWebsite?: string;
  isDemo: true;
}

/* ------------------------------------------------------------------ */
/*  Study Programme                                                    */
/* ------------------------------------------------------------------ */

export type DegreeLevel = 'bachelor' | 'master';
export type ProgrammeLanguage = 'english' | 'german' | 'both';
export type StudyFormat = 'on_campus' | 'online' | 'hybrid';
export type Semester = 'winter' | 'summer' | 'both';

export type SubjectCategory =
  | 'Artificial Intelligence'
  | 'Data Science'
  | 'Machine Learning'
  | 'Robotics'
  | 'Automotive Software Engineering'
  | 'Computer Science'
  | 'Software Engineering'
  | 'Embedded Systems'
  | 'Cybersecurity'
  | 'Business Informatics'
  | 'Engineering';

export interface AdmissionRequirement {
  previousDegree: string;
  academicRequirements: string[];
  minimumGrade?: string;
  englishRequirement: string;
  germanRequirement?: string;
  creditsRequired?: string;
  otherRequirements?: string[];
}

export interface ProgrammeCosts {
  /** Tuition per semester — 0 means no tuition (only semester contribution) */
  tuitionPerSemester: number;
  currency: 'EUR';
  /** Semester contribution (Semesterbeitrag) if known */
  semesterContribution?: number;
  /** Other known fees */
  otherFees?: string;
}

export interface ProgrammeDocument {
  id: string;
  name: string;
  status: 'required' | 'optional' | 'depends';
  note?: string;
}

export interface StudyProgramme {
  id: string;
  universityId: string;
  universityName: string;
  programmeName: string;
  city: string;
  federalState: string;
  degreeLevel: DegreeLevel;
  subjectCategory: SubjectCategory;
  language: ProgrammeLanguage;
  durationSemesters: number;
  studyFormat: StudyFormat;
  applicationDeadline: string; // ISO date
  applicationDeadlineNote?: string;
  semesterStart: Semester;
  admissionRestricted: boolean;
  /** Leave undefined if not verified — never fabricate official URLs */
  officialUrl?: string;
  tuitionPerSemester: number;
  semesterContribution?: number;
  otherFees?: string;
  description: string;
  admission: AdmissionRequirement;
  documents: ProgrammeDocument[];
  applicationMethod?: string;
  applicationFee?: string;
  isDemo: true;
  /** Local image seed for CSS-based placeholder */
  imageSeed: string;
}

/* ------------------------------------------------------------------ */
/*  Student Academic Profile                                           */
/* ------------------------------------------------------------------ */

export interface StudentAcademicProfile {
  previousDegree: string;
  academicSubject: string;
  grade: string;
  countryOfEducation: string;
  englishProficiency: string;
  germanProficiency: string;
  preferredDegree: DegreeLevel;
  preferredSubject: SubjectCategory | 'Any';
  preferredLocation: string;
  maxTuitionBudget: number;
}

/* ------------------------------------------------------------------ */
/*  Programme Match                                                    */
/* ------------------------------------------------------------------ */

export interface ProgrammeMatch {
  programmeId: string;
  /** Demo recommendation score 0–100 — NOT an admission probability */
  matchScore: number;
  reasons: string[];
  gaps: string[];
  missingDocuments: string[];
  languageNotes: string[];
}

/* ------------------------------------------------------------------ */
/*  Application                                                        */
/* ------------------------------------------------------------------ */

export type ApplicationStage =
  | 'interested'
  | 'shortlisted'
  | 'documents_preparing'
  | 'ready_to_apply'
  | 'submitted'
  | 'under_review'
  | 'interview'
  | 'admitted'
  | 'rejected';

export interface UniversityApplication {
  id: string;
  programmeId: string;
  stage: ApplicationStage;
  notes: string;
  deadline?: string;
  createdAt: string;
  updatedAt: string;
}

/* ------------------------------------------------------------------ */
/*  Chat                                                               */
/* ------------------------------------------------------------------ */

export interface UniversityChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

/* ------------------------------------------------------------------ */
/*  Knowledge centre                                                   */
/* ------------------------------------------------------------------ */

export interface KnowledgeCard {
  id: string;
  title: string;
  shortExplanation: string;
  icon: LucideIcon;
}