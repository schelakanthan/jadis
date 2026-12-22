import {
  Briefcase,
  Clock,
  FileText,
  Shield,
  Euro,
  Receipt,
  GraduationCap,
  Scale,
} from 'lucide-react';
import type {
  Company,
  Job,
  EmploymentGuideEntry,
  CareerRoadmap,
  InterviewQuestion,
  StudentCareerProfile,
  ApplicationStage,
} from '../../types/jobs';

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
/*  Demo companies                                                     */
/* ------------------------------------------------------------------ */

export const DEMO_COMPANIES: Company[] = [
  {
    id: 'co-1',
    name: 'Demo AI Labs GmbH',
    industry: 'Artificial Intelligence',
    size: 'startup',
    city: 'Leipzig',
    description: 'Demonstration company — fictional AI startup. All company details are sample data.',
    isDemo: true,
  },
  {
    id: 'co-2',
    name: 'Demo Mobility Systems AG',
    industry: 'Automotive',
    size: 'enterprise',
    city: 'Stuttgart',
    description: 'Demonstration company — fictional automotive software firm. Sample data only.',
    isDemo: true,
  },
  {
    id: 'co-3',
    name: 'Demo Robotics Works',
    industry: 'Robotics',
    size: 'mid-size',
    city: 'Dresden',
    description: 'Demonstration company — fictional robotics company. Sample data only.',
    isDemo: true,
  },
  {
    id: 'co-4',
    name: 'Demo Cloud Services',
    industry: 'Cloud & Software',
    size: 'mid-size',
    city: 'Berlin',
    description: 'Demonstration company — fictional cloud software provider. Sample data only.',
    isDemo: true,
  },
  {
    id: 'co-5',
    name: 'Demo Retail Group',
    industry: 'Retail',
    size: 'enterprise',
    city: 'Leipzig',
    description: 'Demonstration company — fictional retail chain. Sample data only.',
    isDemo: true,
  },
  {
    id: 'co-6',
    name: 'Demo Data Insights',
    industry: 'Data Science',
    size: 'startup',
    city: 'Halle',
    description: 'Demonstration company — fictional data science startup. Sample data only.',
    isDemo: true,
  },
];

/* ------------------------------------------------------------------ */
/*  Demo jobs                                                          */
/* ------------------------------------------------------------------ */

export const DEMO_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'AI / Machine Learning Working Student',
    companyId: 'co-1',
    companyName: 'Demo AI Labs GmbH',
    city: 'Leipzig',
    employmentType: 'werkstudent',
    workArrangement: 'hybrid',
    language: 'english',
    salaryRange: '€14–18/hour (demo)',
    weeklyHours: 20,
    contractDuration: '12 months',
    startDate: addDays(30),
    postedDate: addDays(-3),
    requiredSkills: ['Python', 'PyTorch or TensorFlow', 'Machine Learning basics'],
    description:
      'Demonstration listing. Support ML research and engineering tasks in a fictional AI startup. Sample data only — not a real vacancy.',
    responsibilities: [
      'Assist with model training and evaluation',
      'Write data pipelines in Python',
      'Document experiments',
    ],
    qualifications: [
      'Enrolled in a relevant degree programme',
      'Strong Python skills',
      'Basic ML theory',
    ],
    benefits: ['Flexible hours', 'Mentorship', 'Home office days (demo)'],
    applicationRequirements: ['CV', 'Short motivation note', 'Enrolment certificate'],
    isDemo: true,
    imageSeed: 'ml-leipzig',
  },
  {
    id: 'job-2',
    title: 'Software Developer Working Student',
    companyId: 'co-4',
    companyName: 'Demo Cloud Services',
    city: 'Berlin',
    employmentType: 'werkstudent',
    workArrangement: 'remote',
    language: 'english',
    salaryRange: '€15–20/hour (demo)',
    weeklyHours: 20,
    contractDuration: '6 months',
    startDate: addDays(21),
    postedDate: addDays(-5),
    requiredSkills: ['TypeScript or JavaScript', 'React', 'REST APIs'],
    description:
      'Demonstration listing. Build frontend features for a fictional cloud service. Sample data only — not a real vacancy.',
    responsibilities: [
      'Implement UI components',
      'Write API integration code',
      'Collaborate with senior engineers',
    ],
    qualifications: ['Enrolled student', 'React experience', 'Git workflow familiarity'],
    benefits: ['Fully remote (demo)', 'Learning budget (demo)'],
    applicationRequirements: ['CV', 'Portfolio link (optional)', 'Enrolment certificate'],
    isDemo: true,
    imageSeed: 'dev-berlin',
  },
  {
    id: 'job-3',
    title: 'Automotive Software Internship (Praktikum)',
    companyId: 'co-2',
    companyName: 'Demo Mobility Systems AG',
    city: 'Stuttgart',
    employmentType: 'internship',
    workArrangement: 'on_site',
    language: 'english',
    salaryRange: '€1,200–1,500/month (demo)',
    weeklyHours: 35,
    contractDuration: '6 months',
    startDate: addDays(45),
    postedDate: addDays(-10),
    requiredSkills: ['C/C++', 'Embedded systems basics', 'Software engineering fundamentals'],
    description:
      'Demonstration internship listing for a fictional automotive software team. Sample data only.',
    responsibilities: [
      'Develop and test embedded software components',
      'Support code reviews',
      'Document design decisions',
    ],
    qualifications: [
      'Enrolled in Computer Science, Software Engineering or related',
      'C/C++ experience',
      'Interest in automotive software',
    ],
    benefits: ['Mentorship', 'Subsidised canteen (demo)'],
    applicationRequirements: ['CV', 'Transcript', 'Motivation letter'],
    isDemo: true,
    imageSeed: 'auto-stuttgart',
  },
  {
    id: 'job-4',
    title: 'Robotics Internship (Praktikum)',
    companyId: 'co-3',
    companyName: 'Demo Robotics Works',
    city: 'Dresden',
    employmentType: 'internship',
    workArrangement: 'on_site',
    language: 'english',
    salaryRange: '€1,000–1,400/month (demo)',
    weeklyHours: 35,
    contractDuration: '6 months',
    startDate: addDays(60),
    postedDate: addDays(-8),
    requiredSkills: ['ROS', 'Python or C++', 'Control theory basics'],
    description:
      'Demonstration internship listing for a fictional robotics lab. Sample data only.',
    responsibilities: ['Prototype robotic components', 'Run simulation tests', 'Document results'],
    qualifications: ['Engineering or Computer Science student', 'ROS exposure', 'Python or C++'],
    benefits: ['Hands-on robotics work (demo)', 'Workshops (demo)'],
    applicationRequirements: ['CV', 'Short motivation note'],
    isDemo: true,
    imageSeed: 'robotics-dresden',
  },
  {
    id: 'job-5',
    title: 'Python Developer (Part-time)',
    companyId: 'co-6',
    companyName: 'Demo Data Insights',
    city: 'Halle',
    employmentType: 'part_time',
    workArrangement: 'hybrid',
    language: 'english',
    salaryRange: '€16–22/hour (demo)',
    weeklyHours: 16,
    contractDuration: 'Ongoing (demo)',
    startDate: addDays(14),
    postedDate: addDays(-2),
    requiredSkills: ['Python', 'SQL', 'Data processing'],
    description:
      'Demonstration part-time role at a fictional data science startup. Sample data only.',
    responsibilities: [
      'Build data processing scripts',
      'Maintain ETL pipelines',
      'Support analytics requests',
    ],
    qualifications: ['Python experience', 'SQL basics', 'Enrolled student or graduate'],
    benefits: ['Flexible schedule (demo)'],
    applicationRequirements: ['CV', 'Portfolio or GitHub link (optional)'],
    isDemo: true,
    imageSeed: 'python-halle',
  },
  {
    id: 'job-6',
    title: 'IT Support Student Assistant',
    companyId: 'co-4',
    companyName: 'Demo Cloud Services',
    city: 'Berlin',
    employmentType: 'werkstudent',
    workArrangement: 'on_site',
    language: 'german',
    salaryRange: '€12–15/hour (demo)',
    weeklyHours: 12,
    contractDuration: '12 months',
    startDate: addDays(10),
    postedDate: addDays(-4),
    requiredSkills: ['German B1+', 'Basic IT troubleshooting', 'Customer service'],
    description:
      'Demonstration student IT support role. Requires German. Sample data only.',
    responsibilities: ['Handle IT support tickets', 'Configure workstations', 'Document solutions'],
    qualifications: ['German B1 minimum', 'Basic IT knowledge', 'Enrolled student'],
    benefits: ['Training (demo)'],
    applicationRequirements: ['CV', 'Short motivation note'],
    isDemo: true,
    imageSeed: 'it-berlin',
  },
  {
    id: 'job-7',
    title: 'Supermarket Assistant (Minijob)',
    companyId: 'co-5',
    companyName: 'Demo Retail Group',
    city: 'Leipzig',
    employmentType: 'minijob',
    workArrangement: 'on_site',
    language: 'german',
    salaryRange: '€12/hour (demo)',
    weeklyHours: 10,
    contractDuration: 'Ongoing (demo)',
    startDate: addDays(7),
    postedDate: addDays(-1),
    requiredSkills: ['German A2+', 'Customer service', 'Reliability'],
    description:
      'Demonstration minijob listing at a fictional retail chain. Sample data only.',
    responsibilities: ['Assist customers', 'Stock shelves', 'Support checkout operations'],
    qualifications: ['German A2 minimum', 'Reliable schedule'],
    benefits: ['Flexible shifts (demo)'],
    applicationRequirements: ['Short CV'],
    isDemo: true,
    imageSeed: 'retail-leipzig',
  },
  {
    id: 'job-8',
    title: 'Restaurant Service Employee (Minijob)',
    companyId: 'co-5',
    companyName: 'Demo Retail Group',
    city: 'Chemnitz',
    employmentType: 'minijob',
    workArrangement: 'on_site',
    language: 'german',
    salaryRange: '€12/hour (demo)',
    weeklyHours: 8,
    contractDuration: 'Ongoing (demo)',
    startDate: addDays(5),
    postedDate: addDays(-1),
    requiredSkills: ['German A2+', 'Service orientation', 'Teamwork'],
    description:
      'Demonstration minijob listing for restaurant service. Sample data only.',
    responsibilities: ['Serve customers', 'Support kitchen coordination', 'Maintain cleanliness'],
    qualifications: ['German A2 minimum', 'Service-minded'],
    benefits: ['Tips possible (demo)'],
    applicationRequirements: ['Short CV'],
    isDemo: true,
    imageSeed: 'restaurant-chemnitz',
  },
];

/* ------------------------------------------------------------------ */
/*  Application stages                                                 */
/* ------------------------------------------------------------------ */

export const APPLICATION_STAGES: ApplicationStage[] = [
  'saved',
  'preparing',
  'applied',
  'assessment',
  'interview_scheduled',
  'offer_received',
  'rejected',
];

export const APPLICATION_STAGE_LABELS: Record<ApplicationStage, string> = {
  saved: 'Saved',
  preparing: 'Preparing application',
  applied: 'Applied',
  assessment: 'Assessment',
  interview_scheduled: 'Interview scheduled',
  offer_received: 'Offer received',
  rejected: 'Rejected',
};

export const APPLICATION_STAGE_STYLE: Record<ApplicationStage, string> = {
  saved: 'border-slate-700/40 bg-slate-800/40 text-[#94A3B8]',
  preparing: 'border-violet-500/30 bg-violet-500/10 text-[#A78BFA]',
  applied: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
  assessment: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300',
  interview_scheduled: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  offer_received: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  rejected: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
};

/* ------------------------------------------------------------------ */
/*  Chat suggestions                                                   */
/* ------------------------------------------------------------------ */

export const SUGGESTED_QUESTIONS = [
  'Find Werkstudent jobs in Leipzig.',
  'Find English-speaking AI and software internships.',
  'What jobs can international students do in Germany?',
  'Help me prepare a German cover letter.',
  'Improve my CV for an AI Engineer position.',
  'Prepare me for a German job interview.',
  'Explain the difference between Minijob and Werkstudent.',
];

/* ------------------------------------------------------------------ */
/*  Default career profile (demo)                                      */
/* ------------------------------------------------------------------ */

export const DEFAULT_CAREER_PROFILE: StudentCareerProfile = {
  education: 'Bachelor\u2019s degree (in progress)',
  degreeSubject: 'Computer Science',
  technicalSkills: ['Python', 'JavaScript', 'Git'],
  workExperience: 'Some project experience',
  germanLevel: 'A2',
  englishLevel: 'C1',
  preferredEmploymentTypes: ['werkstudent'],
  desiredWeeklyHours: 20,
  preferredCities: ['Leipzig', 'Berlin'],
  salaryExpectation: 15,
  careerInterests: ['AI Engineering', 'Software Development'],
};

/* ------------------------------------------------------------------ */
/*  Interview questions                                                */
/* ------------------------------------------------------------------ */

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'iq-1',
    category: 'general',
    language: 'english',
    difficulty: 'easy',
    question: 'Tell me about yourself.',
    suggestedAnswer:
      'Structure your answer around three parts: who you are, what you are studying or working on, and why this role interests you. Keep it under two minutes and focus on relevant details.',
  },
  {
    id: 'iq-2',
    category: 'hr',
    language: 'english',
    difficulty: 'medium',
    question: 'Why do you want to work for our company?',
    suggestedAnswer:
      'Connect your skills and interests to something specific about the company — its industry, product, culture, or a recent project. Avoid generic answers.',
  },
  {
    id: 'iq-3',
    category: 'technical',
    language: 'english',
    difficulty: 'medium',
    question: 'Explain the difference between supervised and unsupervised learning.',
    suggestedAnswer:
      'Supervised learning uses labelled data to learn a mapping from inputs to outputs. Unsupervised learning finds structure in unlabelled data (e.g. clustering, dimensionality reduction).',
  },
  {
    id: 'iq-4',
    category: 'behavioral',
    language: 'english',
    difficulty: 'medium',
    question: 'Describe a challenging project you worked on and how you handled it.',
    suggestedAnswer:
      'Use the STAR method: Situation, Task, Action, Result. Focus on your specific contributions and what you learned.',
  },
  {
    id: 'iq-5',
    category: 'german_workplace',
    language: 'german',
    difficulty: 'easy',
    question: 'Wie stellen Sie sich vor? (Please introduce yourself.)',
    suggestedAnswer:
      'Eine kurze Vorstellung mit Name, Studium/Beruf, relevanter Erfahrung und Interesse an der Stelle. Etwa 60\u201390 Sekunden.',
  },
  {
    id: 'iq-6',
    category: 'german_workplace',
    language: 'german',
    difficulty: 'medium',
    question: 'Warum möchten Sie bei uns arbeiten?',
    suggestedAnswer:
      'Verbinden Sie Ihre Fähigkeiten mit konkreten Aspekten des Unternehmens \u2014 Produkte, Branche oder Kultur. Vermeiden Sie allgemeine Antworten.',
  },
  {
    id: 'iq-7',
    category: 'technical',
    language: 'english',
    difficulty: 'hard',
    question: 'How would you design a system that recommends jobs to students?',
    suggestedAnswer:
      'Discuss data sources, features (skills, location, salary, preferences), recommendation approaches (content-based, collaborative), evaluation metrics, and privacy considerations.',
  },
  {
    id: 'iq-8',
    category: 'general',
    language: 'english',
    difficulty: 'easy',
    question: 'What are your strengths and weaknesses?',
    suggestedAnswer:
      'Pick one or two real strengths relevant to the role. For weaknesses, choose something you are actively improving and describe the steps.',
  },
];

/* ------------------------------------------------------------------ */
/*  Career roadmaps                                                    */
/* ------------------------------------------------------------------ */

export const CAREER_ROADMAPS: CareerRoadmap[] = [
  {
    id: 'ai-engineer',
    title: 'AI Engineer',
    description: 'Build and deploy machine learning models to production.',
    durationMonths: 12,
    steps: [
      {
        title: 'Month 1–2: Foundations',
        description: 'Strengthen Python and mathematics (linear algebra, probability, statistics).',
        focus: 'Python, maths, Git',
      },
      {
        title: 'Month 3–4: ML fundamentals',
        description: 'Learn supervised and unsupervised learning with scikit-learn and PyTorch.',
        focus: 'scikit-learn, PyTorch basics',
      },
      {
        title: 'Month 5–6: Deep learning',
        description: 'Study neural networks, CNNs, RNNs and transformer basics.',
        focus: 'Deep learning concepts',
      },
      {
        title: 'Month 7–8: MLOps',
        description: 'Learn model deployment, monitoring, and experiment tracking.',
        focus: 'Docker, MLflow, cloud basics',
      },
      {
        title: 'Month 9–10: Portfolio',
        description: 'Build 2\u20133 end-to-end ML projects and publish them.',
        focus: 'Portfolio, GitHub',
      },
      {
        title: 'Month 11–12: Job preparation',
        description: 'Practice interview questions and prepare German/English CV.',
        focus: 'Interview prep, CV',
      },
    ],
    recommendedSkills: ['Python', 'PyTorch', 'SQL', 'Docker', 'MLflow'],
    portfolioIdeas: [
      'Image classification API with a FastAPI backend',
      'Text summarisation app with a web UI',
      'A small recommendation engine',
    ],
  },
  {
    id: 'ml-engineer',
    title: 'Machine Learning Engineer',
    description: 'Bridge ML research and software engineering to ship models reliably.',
    durationMonths: 12,
    steps: [
      {
        title: 'Month 1–2: Engineering foundations',
        description: 'Software design, testing, and version control.',
        focus: 'Git, testing, system design basics',
      },
      {
        title: 'Month 3–4: ML systems',
        description: 'Understand data pipelines, model training pipelines, and inference.',
        focus: 'ML systems concepts',
      },
      {
        title: 'Month 5–6: Production ML',
        description: 'Learn deployment, monitoring, and rollback strategies.',
        focus: 'MLOps, cloud basics',
      },
      {
        title: 'Month 7–8: Data engineering',
        description: 'ETL, data quality, and pipelines with SQL and Python.',
        focus: 'SQL, pipelines',
      },
      {
        title: 'Month 9–10: Portfolio',
        description: 'Build an end-to-end ML system with monitoring.',
        focus: 'Portfolio, GitHub',
      },
      {
        title: 'Month 11–12: Job preparation',
        description: 'Interview practice and application preparation.',
        focus: 'Interviews, CV',
      },
    ],
    recommendedSkills: ['Python', 'SQL', 'Docker', 'Kubernetes basics', 'MLflow'],
    portfolioIdeas: [
      'A model serving API with monitoring dashboard',
      'A data pipeline that processes streaming data',
    ],
  },
  {
    id: 'software-developer',
    title: 'Software Developer',
    description: 'Design and build software products.',
    durationMonths: 10,
    steps: [
      {
        title: 'Month 1–2: Language depth',
        description: 'Deepen one primary language (e.g. TypeScript, Python, Java).',
        focus: 'Language fundamentals',
      },
      {
        title: 'Month 3–4: Web fundamentals',
        description: 'HTTP, APIs, databases, authentication basics.',
        focus: 'Web stack',
      },
      {
        title: 'Month 5–6: Architecture',
        description: 'Design patterns, testing strategies, code review practices.',
        focus: 'System design basics',
      },
      {
        title: 'Month 7–8: Portfolio',
        description: 'Build a full-stack project with tests and deployment.',
        focus: 'Full-stack project',
      },
      {
        title: 'Month 9–10: Job preparation',
        description: 'Algorithm practice and interview preparation.',
        focus: 'Interviews, portfolio',
      },
    ],
    recommendedSkills: ['TypeScript or Python', 'SQL', 'Testing', 'Git'],
    portfolioIdeas: [
      'A full-stack web application with authentication',
      'A CLI tool that solves a real problem',
    ],
  },
  {
    id: 'robotics-engineer',
    title: 'Robotics Engineer',
    description: 'Build systems that sense, plan, and act in the physical world.',
    durationMonths: 14,
    steps: [
      {
        title: 'Month 1–2: Foundations',
        description: 'C++ and Python, control theory basics.',
        focus: 'C++, Python, control theory',
      },
      {
        title: 'Month 3–4: ROS and simulation',
        description: 'Learn ROS 2 and simulation tools like Gazebo or Isaac.',
        focus: 'ROS, simulation',
      },
      {
        title: 'Month 5–6: Perception and planning',
        description: 'Computer vision, SLAM, and motion planning basics.',
        focus: 'Perception, planning',
      },
      {
        title: 'Month 7–9: Hardware integration',
        description: 'Interface with sensors, actuators, and embedded systems.',
        focus: 'Hardware, embedded',
      },
      {
        title: 'Month 10–12: Portfolio',
        description: 'Build a robot prototype or simulation project.',
        focus: 'Portfolio project',
      },
      {
        title: 'Month 13–14: Job preparation',
        description: 'Interview preparation and CV tailoring.',
        focus: 'Interviews, CV',
      },
    ],
    recommendedSkills: ['C++', 'ROS 2', 'Python', 'Control theory', 'Computer vision'],
    portfolioIdeas: [
      'A simulated mobile robot that navigates a course',
      'An object detection pipeline on a robot platform',
    ],
  },
  {
    id: 'automotive-software-engineer',
    title: 'Automotive Software Engineer',
    description: 'Develop software for vehicles, embedded systems and mobility platforms.',
    durationMonths: 12,
    steps: [
      {
        title: 'Month 1–2: Embedded basics',
        description: 'C/C++, memory, microcontrollers.',
        focus: 'C/C++, embedded',
      },
      {
        title: 'Month 3–4: Automotive protocols',
        description: 'CAN, LIN, AUTOSAR basics.',
        focus: 'Automotive protocols',
      },
      {
        title: 'Month 5–6: Safety and standards',
        description: 'ISO 26262 basics, MISRA C.',
        focus: 'Safety standards',
      },
      {
        title: 'Month 7–9: Real-time systems',
        description: 'RTOS, scheduling, timing analysis.',
        focus: 'RTOS, timing',
      },
      {
        title: 'Month 10–11: Portfolio',
        description: 'Build an embedded project with CAN communication.',
        focus: 'Portfolio',
      },
      {
        title: 'Month 12: Job preparation',
        description: 'Interview preparation and CV.',
        focus: 'Interviews, CV',
      },
    ],
    recommendedSkills: ['C/C++', 'AUTOSAR basics', 'CAN', 'RTOS'],
    portfolioIdeas: [
      'A small CAN-based control system prototype',
      'A real-time task scheduler simulation',
    ],
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    description: 'Analyse data to answer questions and drive decisions.',
    durationMonths: 10,
    steps: [
      {
        title: 'Month 1–2: Data foundations',
        description: 'SQL, Python data stack (pandas, numpy).',
        focus: 'SQL, pandas',
      },
      {
        title: 'Month 3–4: Statistics',
        description: 'Probability, hypothesis testing, experiment design.',
        focus: 'Statistics',
      },
      {
        title: 'Month 5–6: Modelling',
        description: 'Regression, classification, tree-based models.',
        focus: 'Modelling',
      },
      {
        title: 'Month 7–8: Communication',
        description: 'Dashboards, storytelling with data, reporting.',
        focus: 'Communication',
      },
      {
        title: 'Month 9–10: Portfolio + job prep',
        description: 'Build 2\u20133 data projects and prepare applications.',
        focus: 'Portfolio, interviews',
      },
    ],
    recommendedSkills: ['SQL', 'Python', 'Statistics', 'Visualisation'],
    portfolioIdeas: [
      'An analysis of an open dataset with clear findings',
      'A dashboard showing key metrics',
    ],
  },
  {
    id: 'full-stack-developer',
    title: 'Full-Stack Developer',
    description: 'Build complete web products end-to-end.',
    durationMonths: 10,
    steps: [
      {
        title: 'Month 1–2: Frontend',
        description: 'React, TypeScript, CSS frameworks.',
        focus: 'Frontend basics',
      },
      {
        title: 'Month 3–4: Backend',
        description: 'Node.js or Python, REST APIs, databases.',
        focus: 'Backend basics',
      },
      {
        title: 'Month 5–6: Infrastructure',
        description: 'Deployment, CI/CD, monitoring basics.',
        focus: 'Infrastructure',
      },
      {
        title: 'Month 7–8: Portfolio',
        description: 'Build a full-stack product with auth, database, deployment.',
        focus: 'Full-stack project',
      },
      {
        title: 'Month 9–10: Job preparation',
        description: 'Interview preparation and CV.',
        focus: 'Interviews, CV',
      },
    ],
    recommendedSkills: ['React', 'TypeScript', 'Node.js', 'SQL', 'Docker'],
    portfolioIdeas: [
      'A productivity app with users, auth and payments (demo)',
      'A real-time collaboration tool',
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Employment guide                                                   */
/* ------------------------------------------------------------------ */

export const EMPLOYMENT_GUIDE: EmploymentGuideEntry[] = [
  {
    id: 'werkstudent',
    icon: GraduationCap,
    title: 'Werkstudent employment',
    summary:
      'Students enrolled at a German university can work as Werkstudenten (working students). There are special social insurance rules for this employment type.',
    details: [
      'Typical employment is limited to 20 hours per week during the lecture period.',
      'During semester breaks, more hours may be permitted.',
      'Special social insurance rules apply to Werkstudent employment.',
      'Your residence permit and its supplementary sheet determine whether and how you can work.',
    ],
    warning:
      'Rules depend on your residence status. Always check your residence permit and supplementary sheet, and confirm with the responsible immigration authority.',
  },
  {
    id: 'minijob',
    icon: Euro,
    title: 'Minijob',
    summary:
      'A Minijob is a form of marginal employment — typically limited to a fixed monthly earnings threshold.',
    details: [
      'Minijobs are often exempt from certain social security contributions for the employee.',
      'Earnings limit rules can change — verify current thresholds with official sources.',
      'Minijobs are not the same as Werkstudent employment.',
      'Non-EU international students may face restrictions on Minijobs depending on their residence permit.',
    ],
    warning:
      'Whether you can do a Minijob depends on your residence permit. Check your supplementary sheet (Zusatzblatt) and confirm with the responsible immigration authority.',
  },
  {
    id: 'part_time',
    icon: Clock,
    title: 'Part-time employment',
    summary:
      'Part-time work is employment with reduced weekly hours compared to full-time work.',
    details: [
      'Part-time contracts may still be subject to social insurance.',
      'Rules for international students depend on residence status.',
      'Some residence permits allow limited part-time work.',
    ],
  },
  {
    id: 'internship',
    icon: Briefcase,
    title: 'Internship (Praktikum)',
    summary:
      'Internships can be voluntary or mandatory (Pflichtpraktikum). Mandatory internships linked to your studies may have different rules.',
    details: [
      'Mandatory internships (Pflichtpraktikum) tied to your degree may be treated differently from voluntary internships.',
      'Compensation rules vary — some internships are paid, some are not.',
      'Whether you can do an internship depends on your residence permit.',
    ],
  },
  {
    id: 'working_hours',
    icon: Clock,
    title: 'Working-time rules for international students',
    summary:
      'International students on a student residence permit typically face working-time limits. The specific rules depend on your residence permit and nationality.',
    details: [
      'A common rule for non-EU students is 140 full days or 280 half days per calendar year — but this is not universal.',
      'Students on certain residence permits may have different rules.',
      'Working-time limits may apply differently during semester breaks.',
      'Always check your residence permit and supplementary sheet.',
    ],
    warning:
      'Do not assume one rule applies to every international student. Your residence permit determines your working rights.',
  },
  {
    id: 'residence_permit',
    icon: Shield,
    title: 'Residence permit employment conditions',
    summary:
      'Your residence permit (Aufenthaltstitel) and its supplementary sheet (Zusatzblatt) state whether and how you can work in Germany.',
    details: [
      'The supplementary sheet often specifies any work restrictions.',
      'Conditions may change when you change your status.',
      'Consult the responsible immigration authority (Ausländerbehörde) for clarification.',
    ],
    warning: 'This is general information — not personal legal advice.',
  },
  {
    id: 'social_insurance',
    icon: Receipt,
    title: 'Social insurance considerations',
    summary:
      'Depending on your employment type, you may be subject to German social insurance contributions.',
    details: [
      'Werkstudent employment has special rules.',
      'Minijobs are generally exempt from most employee contributions.',
      'Your employer usually handles registration with social insurance.',
    ],
  },
  {
    id: 'contract',
    icon: FileText,
    title: 'Employment contract',
    summary:
      'Your employment contract (Arbeitsvertrag) specifies your role, hours, salary, notice period and other conditions.',
    details: [
      'Always read your contract carefully before signing.',
      'Key terms: role, weekly hours, salary, start date, notice period.',
      'You have the right to a written contract.',
    ],
  },
  {
    id: 'payslip',
    icon: Receipt,
    title: 'Payslip (Gehaltsabrechnung)',
    summary:
      'Your payslip shows your gross and net pay, deductions and social insurance contributions.',
    details: [
      'Check each payslip for accuracy.',
      'Keep payslips for tax and other purposes.',
      'If you see a discrepancy, ask your employer or HR.',
    ],
  },
  {
    id: 'steuer_id',
    icon: Scale,
    title: 'Tax identification number (Steuer-ID)',
    summary:
      'Your Steuer-ID is a permanent tax identification number assigned to you in Germany.',
    details: [
      'You typically receive it automatically after registering your address (Anmeldung).',
      'You provide it to your employer so they can handle payroll tax.',
      'Keep it safe — you will use it for many official processes.',
    ],
  },
];