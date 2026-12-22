import {
  GraduationCap,
  Building2,
  CheckCircle2,
  Globe,
  BookOpen,
  Calendar,
  Award,
  Coins,
  Shield,
  Languages,
  FileCheck,
} from 'lucide-react';
import type {
  StudyProgramme,
  ApplicationStage,
  KnowledgeCard,
  ProgrammeDocument,
  StudentAcademicProfile,
  SubjectCategory,
} from '../../types/university';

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
/*  Shared document sets                                               */
/* ------------------------------------------------------------------ */

const COMMON_DOCS: ProgrammeDocument[] = [
  { id: 'passport', name: 'Passport or ID', status: 'required' },
  { id: 'transcripts', name: 'Academic transcripts', status: 'required' },
  { id: 'degree', name: 'Degree certificate', status: 'depends', note: 'Required if already graduated' },
  { id: 'cv', name: 'Curriculum Vitae (CV)', status: 'required' },
  { id: 'motivation', name: 'Motivation letter', status: 'required' },
  { id: 'english', name: 'English language certificate', status: 'required' },
  { id: 'german', name: 'German language certificate', status: 'depends', note: 'Only for German-taught programmes' },
  { id: 'grading', name: 'University grading explanation', status: 'optional', note: 'Helpful for international applicants' },
  { id: 'uni_assist', name: 'Uni-assist evaluation', status: 'depends', note: 'Only when applying via uni-assist' },
  { id: 'aps', name: 'APS certificate', status: 'depends', note: 'Applicable for certain countries of education' },
];

/* ------------------------------------------------------------------ */
/*  Demo programmes                                                    */
/* ------------------------------------------------------------------ */

export const DEMO_PROGRAMMES: StudyProgramme[] = [
  {
    id: 'prog-1',
    universityId: 'uni-1',
    universityName: 'Technical University of Munich',
    programmeName: 'M.Sc. Computer Science',
    city: 'Munich',
    federalState: 'Bavaria',
    degreeLevel: 'master',
    subjectCategory: 'Computer Science',
    language: 'english',
    durationSemesters: 4,
    studyFormat: 'on_campus',
    applicationDeadline: addDays(45),
    applicationDeadlineNote: 'Demonstration deadline — confirm on the university website',
    semesterStart: 'winter',
    admissionRestricted: true,
    tuitionPerSemester: 0,
    semesterContribution: 85,
    description:
      'Demonstration listing. A research-oriented Master\u2019s programme covering algorithms, software engineering and AI foundations. Sample data only — verify programme details on the official university website.',
    admission: {
      previousDegree: 'Bachelor\u2019s degree in Computer Science or closely related field',
      academicRequirements: [
        'Strong background in mathematics and programming',
        'Demonstrated programming proficiency',
      ],
      minimumGrade: 'Demonstration minimum grade — verify with university',
      englishRequirement: 'English proficiency (e.g. IELTS or TOEFL) — verify thresholds with university',
      creditsRequired: 'Demonstration minimum ECTS credits in Computer Science',
    },
    documents: COMMON_DOCS,
    applicationMethod: 'Online portal (demonstration)',
    applicationFee: 'Check official website',
    isDemo: true,
    imageSeed: 'tum-cs',
  },
  {
    id: 'prog-2',
    universityId: 'uni-2',
    universityName: 'RWTH Aachen University',
    programmeName: 'M.Sc. Data Science',
    city: 'Aachen',
    federalState: 'North Rhine-Westphalia',
    degreeLevel: 'master',
    subjectCategory: 'Data Science',
    language: 'english',
    durationSemesters: 4,
    studyFormat: 'on_campus',
    applicationDeadline: addDays(60),
    semesterStart: 'winter',
    admissionRestricted: true,
    tuitionPerSemester: 0,
    semesterContribution: 320,
    description:
      'Demonstration listing. Data science and analytics programme. Sample data only — confirm all programme details on the official university website.',
    admission: {
      previousDegree: 'Bachelor\u2019s degree in Computer Science, Data Science or related field',
      academicRequirements: [
        'Mathematics and statistics foundation',
        'Programming experience',
      ],
      englishRequirement: 'English proficiency certificate required',
      creditsRequired: 'Demonstration minimum ECTS credits',
    },
    documents: COMMON_DOCS,
    isDemo: true,
    imageSeed: 'rwth-ds',
  },
  {
    id: 'prog-3',
    universityId: 'uni-3',
    universityName: 'Technical University of Berlin',
    programmeName: 'M.Sc. Artificial Intelligence',
    city: 'Berlin',
    federalState: 'Berlin',
    degreeLevel: 'master',
    subjectCategory: 'Artificial Intelligence',
    language: 'english',
    durationSemesters: 4,
    studyFormat: 'on_campus',
    applicationDeadline: addDays(30),
    semesterStart: 'winter',
    admissionRestricted: true,
    tuitionPerSemester: 0,
    semesterContribution: 350,
    description:
      'Demonstration listing. AI-focused Master\u2019s programme covering machine learning, robotics and applied AI. Sample data only.',
    admission: {
      previousDegree: 'Bachelor\u2019s degree in Computer Science or equivalent',
      academicRequirements: ['Strong programming background', 'Linear algebra and probability fundamentals'],
      englishRequirement: 'English proficiency certificate required',
    },
    documents: COMMON_DOCS,
    isDemo: true,
    imageSeed: 'tub-ai',
  },
  {
    id: 'prog-4',
    universityId: 'uni-4',
    universityName: 'University of Stuttgart',
    programmeName: 'M.Sc. Automotive Software Engineering',
    city: 'Stuttgart',
    federalState: 'Baden-W\u00fcrttemberg',
    degreeLevel: 'master',
    subjectCategory: 'Automotive Software Engineering',
    language: 'english',
    durationSemesters: 4,
    studyFormat: 'on_campus',
    applicationDeadline: addDays(75),
    semesterStart: 'winter',
    admissionRestricted: true,
    tuitionPerSemester: 0,
    semesterContribution: 175,
    description:
      'Demonstration listing. Software engineering for automotive systems. Sample data only — confirm with the official university website.',
    admission: {
      previousDegree: 'Bachelor\u2019s degree in Computer Science or Engineering',
      academicRequirements: ['Software engineering background', 'Systems thinking'],
      englishRequirement: 'English proficiency certificate required',
    },
    documents: COMMON_DOCS,
    isDemo: true,
    imageSeed: 'ustuttgart-ase',
  },
  {
    id: 'prog-5',
    universityId: 'uni-5',
    universityName: 'Technical University of Dresden',
    programmeName: 'M.Sc. Robotics',
    city: 'Dresden',
    federalState: 'Saxony',
    degreeLevel: 'master',
    subjectCategory: 'Robotics',
    language: 'english',
    durationSemesters: 4,
    studyFormat: 'on_campus',
    applicationDeadline: addDays(90),
    semesterStart: 'winter',
    admissionRestricted: false,
    tuitionPerSemester: 0,
    semesterContribution: 300,
    description:
      'Demonstration listing. Robotics and intelligent systems programme. Sample data only — verify details on the official university website.',
    admission: {
      previousDegree: 'Bachelor\u2019s degree in Engineering, Computer Science or related field',
      academicRequirements: ['Control systems background helpful', 'Mathematics foundation'],
      englishRequirement: 'English proficiency certificate required',
    },
    documents: COMMON_DOCS,
    isDemo: true,
    imageSeed: 'tud-robotics',
  },
  {
    id: 'prog-6',
    universityId: 'uni-6',
    universityName: 'Leibniz University Hannover',
    programmeName: 'M.Sc. Cybersecurity',
    city: 'Hannover',
    federalState: 'Lower Saxony',
    degreeLevel: 'master',
    subjectCategory: 'Cybersecurity',
    language: 'english',
    durationSemesters: 4,
    studyFormat: 'hybrid',
    applicationDeadline: addDays(50),
    semesterStart: 'winter',
    admissionRestricted: true,
    tuitionPerSemester: 0,
    semesterContribution: 400,
    description:
      'Demonstration listing. Cybersecurity and information security programme. Sample data only — verify with the official university website.',
    admission: {
      previousDegree: 'Bachelor\u2019s degree in Computer Science or related field',
      academicRequirements: ['Computer networks and operating systems foundation'],
      englishRequirement: 'English proficiency certificate required',
    },
    documents: COMMON_DOCS,
    isDemo: true,
    imageSeed: 'leibniz-cyber',
  },
];

/* ------------------------------------------------------------------ */
/*  Application stages                                                 */
/* ------------------------------------------------------------------ */

export const APPLICATION_STAGES: ApplicationStage[] = [
  'interested',
  'shortlisted',
  'documents_preparing',
  'ready_to_apply',
  'submitted',
  'under_review',
  'interview',
  'admitted',
  'rejected',
];

export const APPLICATION_STAGE_LABELS: Record<ApplicationStage, string> = {
  interested: 'Interested',
  shortlisted: 'Shortlisted',
  documents_preparing: 'Documents preparing',
  ready_to_apply: 'Ready to apply',
  submitted: 'Submitted',
  under_review: 'Under review',
  interview: 'Interview / assessment',
  admitted: 'Admitted',
  rejected: 'Rejected',
};

export const APPLICATION_STAGE_STYLE: Record<ApplicationStage, string> = {
  interested: 'border-slate-700/40 bg-slate-800/40 text-[#94A3B8]',
  shortlisted: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
  documents_preparing: 'border-violet-500/30 bg-violet-500/10 text-[#A78BFA]',
  ready_to_apply: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300',
  submitted: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  under_review: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  interview: 'border-pink-500/30 bg-pink-500/10 text-pink-300',
  admitted: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  rejected: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
};

/* ------------------------------------------------------------------ */
/*  Subject categories                                                 */
/* ------------------------------------------------------------------ */

export const SUBJECT_CATEGORIES: SubjectCategory[] = [
  'Artificial Intelligence',
  'Data Science',
  'Machine Learning',
  'Robotics',
  'Automotive Software Engineering',
  'Computer Science',
  'Software Engineering',
  'Embedded Systems',
  'Cybersecurity',
  'Business Informatics',
  'Engineering',
];

/* ------------------------------------------------------------------ */
/*  Chat suggestions                                                   */
/* ------------------------------------------------------------------ */

export const SUGGESTED_QUESTIONS = [
  'Find English-taught AI Master\u2019s programmes in Germany.',
  'Find public universities with no tuition fees.',
  'Which universities accept my academic qualifications?',
  'Explain the admission requirements for this programme.',
  'What documents do I need to apply?',
  'Compare Computer Science and Automotive Software Engineering programmes.',
  'Help me prepare a university application.',
];

/* ------------------------------------------------------------------ */
/*  Default student academic profile (demo)                            */
/* ------------------------------------------------------------------ */

export const DEFAULT_STUDENT_PROFILE: StudentAcademicProfile = {
  previousDegree: "Bachelor's degree",
  academicSubject: 'Computer Science',
  grade: 'Demonstration grade',
  countryOfEducation: 'Nigeria',
  englishProficiency: 'IELTS — demonstration score',
  germanProficiency: 'A1 (demonstration)',
  preferredDegree: 'master',
  preferredSubject: 'Artificial Intelligence',
  preferredLocation: 'Any',
  maxTuitionBudget: 0,
};

/* ------------------------------------------------------------------ */
/*  Knowledge centre cards                                             */
/* ------------------------------------------------------------------ */

export const KNOWLEDGE_CARDS: KnowledgeCard[] = [
  {
    id: 'public-private',
    title: 'Public vs private universities',
    shortExplanation:
      'Public universities in Germany are state-funded and generally do not charge tuition fees (semester contribution only). Private universities are often fee-based and may have different admission criteria.',
    icon: Building2,
  },
  {
    id: 'uni-vs-hs',
    title: 'Universität vs Hochschule (UAS)',
    shortExplanation:
      'Universitäten are research-oriented. Hochschulen (Universities of Applied Sciences) focus on practice-oriented education. Both are recognised degree-awarding institutions.',
    icon: GraduationCap,
  },
  {
    id: 'uni-assist',
    title: 'Uni-assist',
    shortExplanation:
      'A central service some universities use to evaluate international academic credentials. Not every university requires it — check the programme\u2019s official website.',
    icon: FileCheck,
  },
  {
    id: 'hochschulstart',
    title: 'Hochschulstart',
    shortExplanation:
      'The central allocation portal for certain German degree programmes — mostly medicine, dentistry, pharmacy and veterinary medicine. Many other programmes use their own application systems.',
    icon: CheckCircle2,
  },
  {
    id: 'ects',
    title: 'ECTS credits',
    shortExplanation:
      'The European Credit Transfer and Accumulation System. Credits express the workload of a programme. A typical Master\u2019s programme comprises 120 ECTS credits over two years.',
    icon: BookOpen,
  },
  {
    id: 'semesters',
    title: 'Winter vs summer semester',
    shortExplanation:
      'The winter semester typically begins around October. The summer semester typically begins around April. Not every programme has intakes in both semesters.',
    icon: Calendar,
  },
  {
    id: 'nc',
    title: 'NC and zulassungsfrei',
    shortExplanation:
      'Numerus clausus (NC) means a programme has restricted admission — usually based on grades. zulassungsfrei means the programme is open and may not have a grade-based selection.',
    icon: Award,
  },
  {
    id: 'semester-contribution',
    title: 'Semester contribution',
    shortExplanation:
      'A mandatory fee paid every semester — separate from tuition. It typically covers student services, transport tickets and administrative costs. Amount varies by university.',
    icon: Coins,
  },
  {
    id: 'tuition-fees',
    title: 'Tuition fees',
    shortExplanation:
      'Public universities in Germany generally do not charge tuition, though there are exceptions (e.g. some non-EU student fees in specific states). Private universities often charge tuition. Always verify current fee rules for the specific programme.',
    icon: Coins,
  },
  {
    id: 'recognition',
    title: 'Recognition of international qualifications',
    shortExplanation:
      'International applicants may need to have their previous qualifications recognised. Universities may request evaluation via uni-assist or a similar body, depending on the programme.',
    icon: Globe,
  },
  {
    id: 'aps',
    title: 'APS certificate',
    shortExplanation:
      'An Academic Evaluation Centre certificate required for applicants from certain countries. Whether it is required depends on your country of education and the programme.',
    icon: Shield,
  },
  {
    id: 'language-certs',
    title: 'Language certificates',
    shortExplanation:
      'English-taught programmes typically require IELTS or TOEFL. German-taught programmes typically require TestDaF, DSH or equivalent. Requirements differ by programme — check the official source.',
    icon: Languages,
  },
];