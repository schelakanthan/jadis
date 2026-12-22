import {
  Shield,
  Euro,
  AlertCircle,
  UserPlus,
  Tag,
  AlertTriangle,
} from 'lucide-react';
import type {
  Property,
  RentalDocument,
  SafetyTip,
  ApplicationStage,
} from '../../types/housing';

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
/*  Demo Properties                                                    */
/* ------------------------------------------------------------------ */

export const DEMO_PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'Bright 2-room apartment near city centre',
    city: 'Leipzig',
    neighbourhood: 'Südvorstadt',
    coldRent: 480,
    operatingCosts: 170,
    warmRent: 650,
    rooms: 2,
    areaSqm: 54,
    furnished: 'unfurnished',
    availableFrom: addDays(30),
    anmeldungPossible: true,
    propertyType: 'apartment',
    occupants: 1,
    commuteMinutes: 18,
    description:
      'Demonstration listing. Well-lit apartment on the third floor with a separate kitchen, balcony and cellar compartment. Close to tram lines and university.',
    imageSeed: 'leipzig-sud',
    isDemo: true,
    requirements: ['SCHUFA-Bonitätsauskunft', 'Proof of income', 'Mieterselbstauskunft'],
    landlordContact: 'Demo landlord — contact placeholder',
  },
  {
    id: 'prop-2',
    title: 'Furnished studio for international student',
    city: 'Leipzig',
    neighbourhood: 'Zentrum-Nord',
    coldRent: 520,
    operatingCosts: 160,
    warmRent: 680,
    rooms: 1,
    areaSqm: 32,
    furnished: 'furnished',
    availableFrom: addDays(14),
    anmeldungPossible: true,
    propertyType: 'studio',
    occupants: 1,
    commuteMinutes: 12,
    description:
      'Demonstration listing. Fully furnished studio with bed, desk, kitchenette and washing machine. Ideal for a student starting a new semester.',
    imageSeed: 'leipzig-nord',
    isDemo: true,
    requirements: ['SCHUFA-Bonitätsauskunft', 'University enrolment certificate', 'ID or passport'],
    landlordContact: 'Demo landlord — contact placeholder',
  },
  {
    id: 'prop-3',
    title: 'Shared flat room in a quiet neighbourhood',
    city: 'Dresden',
    neighbourhood: 'Plauen',
    coldRent: 320,
    operatingCosts: 130,
    warmRent: 450,
    rooms: 1,
    areaSqm: 18,
    furnished: 'partially_furnished',
    availableFrom: addDays(21),
    anmeldungPossible: true,
    propertyType: 'wg',
    occupants: 1,
    commuteMinutes: 25,
    description:
      'Demonstration listing. Private room in a 3-person shared flat with shared kitchen and bathroom. Two other students already living there.',
    imageSeed: 'dresden-plauen',
    isDemo: true,
    requirements: ['Mieterselbstauskunft', 'Proof of income or funding'],
    landlordContact: 'Demo landlord — contact placeholder',
  },
  {
    id: 'prop-4',
    title: 'Modern 3-room apartment for small family',
    city: 'Chemnitz',
    neighbourhood: 'Kaßberg',
    coldRent: 540,
    operatingCosts: 210,
    warmRent: 750,
    rooms: 3,
    areaSqm: 78,
    furnished: 'unfurnished',
    availableFrom: addDays(45),
    anmeldungPossible: true,
    propertyType: 'apartment',
    occupants: 3,
    commuteMinutes: 15,
    description:
      'Demonstration listing. Spacious apartment with fitted kitchen, child-friendly area and good connections to public transport.',
    imageSeed: 'chemnitz-kassberg',
    isDemo: true,
    requirements: ['SCHUFA-Bonitätsauskunft', 'Proof of income', 'Mieterselbstauskunft'],
    landlordContact: 'Demo landlord — contact placeholder',
  },
  {
    id: 'prop-5',
    title: 'Compact apartment with quick city access',
    city: 'Halle',
    neighbourhood: 'Südstadt',
    coldRent: 380,
    operatingCosts: 140,
    warmRent: 520,
    rooms: 1,
    areaSqm: 34,
    furnished: 'unfurnished',
    availableFrom: addDays(10),
    anmeldungPossible: true,
    propertyType: 'apartment',
    occupants: 1,
    commuteMinutes: 20,
    description:
      'Demonstration listing. Compact apartment suitable for a single student or professional. Near shops, university and tram line.',
    imageSeed: 'halle-suedstadt',
    isDemo: true,
    requirements: ['SCHUFA-Bonitätsauskunft', 'University enrolment certificate'],
    landlordContact: 'Demo landlord — contact placeholder',
  },
  {
    id: 'prop-6',
    title: 'Central apartment for two occupants',
    city: 'Berlin',
    neighbourhood: 'Neukölln',
    coldRent: 690,
    operatingCosts: 220,
    warmRent: 910,
    rooms: 2,
    areaSqm: 62,
    furnished: 'unfurnished',
    availableFrom: addDays(60),
    anmeldungPossible: false,
    propertyType: 'apartment',
    occupants: 2,
    commuteMinutes: 30,
    description:
      'Demonstration listing. Centrally located apartment for two occupants. Anmeldung is not guaranteed by the landlord in this sample listing.',
    imageSeed: 'berlin-neukoelln',
    isDemo: true,
    requirements: ['SCHUFA-Bonitätsauskunft', 'Proof of income', 'Mieterselbstauskunft'],
    landlordContact: 'Demo landlord — contact placeholder',
  },
];

/* ------------------------------------------------------------------ */
/*  Application stages                                                 */
/* ------------------------------------------------------------------ */

export const STAGE_ORDER: ApplicationStage[] = [
  'saved',
  'contacted',
  'viewing_scheduled',
  'application_submitted',
  'accepted',
  'rejected',
];

export const STAGE_LABELS: Record<ApplicationStage, string> = {
  saved: 'Saved',
  contacted: 'Contacted',
  viewing_scheduled: 'Viewing scheduled',
  application_submitted: 'Application submitted',
  accepted: 'Accepted',
  rejected: 'Rejected',
};

/* ------------------------------------------------------------------ */
/*  Chat suggestions                                                   */
/* ------------------------------------------------------------------ */

export const SUGGESTED_QUESTIONS = [
  'Find furnished apartments in Leipzig under €700 warm rent.',
  'Find a private apartment for two people.',
  'Explain the German rental application process.',
  'Write a message to a landlord in German.',
  'What documents do I need to rent an apartment?',
];

/* ------------------------------------------------------------------ */
/*  Rental documents                                                   */
/* ------------------------------------------------------------------ */

export const RENTAL_DOCUMENTS: RentalDocument[] = [
  {
    id: 'schufa',
    germanName: 'SCHUFA-Bonitätsauskunft',
    englishName: 'SCHUFA credit report',
    explanation:
      'A credit report issued by SCHUFA showing your creditworthiness. Landlords commonly request this to assess reliability.',
    whyRequested: 'Many landlords use SCHUFA reports to assess whether a tenant can reliably pay rent.',
    commonlyRequested: true,
    privacyWarning:
      'Contains personal financial information. Only share when necessary and with landlords you have verified.',
  },
  {
    id: 'selbstauskunft',
    germanName: 'Mieterselbstauskunft',
    englishName: 'Tenant self-disclosure form',
    explanation:
      'A form completed by the tenant summarising personal and financial information relevant to a rental application.',
    whyRequested: 'Landlords use it to understand who is applying and their general background.',
    commonlyRequested: true,
  },
  {
    id: 'einkommen',
    germanName: 'Einkommensnachweis',
    englishName: 'Proof of income',
    explanation:
      'Documents such as recent payslips, a funding confirmation, or a blocked account statement showing you can pay rent.',
    whyRequested: 'Landlords commonly ask for proof that rent can be paid reliably over the lease term.',
    commonlyRequested: true,
  },
  {
    id: 'arbeitsvertrag',
    germanName: 'Arbeitsvertrag',
    englishName: 'Employment contract',
    explanation:
      'A copy of your employment contract — typically requested for employed applicants.',
    whyRequested: 'Shows stable income when an applicant is employed.',
    commonlyRequested: true,
  },
  {
    id: 'immatrikulation',
    germanName: 'Immatrikulationsbescheinigung',
    englishName: 'University enrolment certificate',
    explanation:
      'Proof that you are enrolled at a German university. Useful for student applicants who may lack payslips.',
    whyRequested: 'Helps landlords understand student applicants and their funding sources.',
    commonlyRequested: true,
  },
  {
    id: 'id',
    germanName: 'Personalausweis / Reisepass',
    englishName: 'ID card or passport',
    explanation:
      'Official identification. Landlords usually only need to verify identity — avoid sending full scans unnecessarily.',
    whyRequested: 'Identity verification during the rental process.',
    commonlyRequested: true,
    privacyWarning:
      'Highly sensitive. Do not share full scans until you have verified the landlord or letting process.',
  },
  {
    id: 'bank',
    germanName: 'Bankverbindung',
    englishName: 'Bank account details',
    explanation:
      'Your bank account information, typically shared only after a rental agreement has been finalised for future rent payments.',
    whyRequested: 'Needed to set up ongoing rent payments once a lease is signed.',
    commonlyRequested: false,
    privacyWarning:
      'Only share bank details when a legitimate rental agreement is being prepared.',
  },
];

/* ------------------------------------------------------------------ */
/*  Safety tips                                                        */
/* ------------------------------------------------------------------ */

export const SAFETY_TIPS: SafetyTip[] = [
  {
    id: 'deposit',
    icon: Euro,
    title: 'Deposit before viewing',
    description:
      'Be cautious if someone asks for a deposit before you have viewed the property or signed a legitimate contract.',
  },
  {
    id: 'pressure',
    icon: Shield,
    title: 'High pressure to pay',
    description:
      'Urgent messages demanding immediate payment are a common scam pattern — especially with international applicants.',
  },
  {
    id: 'channels',
    icon: AlertCircle,
    title: 'Unusual payment channels',
    description:
      'Requests to transfer money through unusual payment services, gift cards or crypto are serious warning signs.',
  },
  {
    id: 'abroad',
    icon: UserPlus,
    title: 'Landlord abroad',
    description:
      'Landlords claiming to be abroad and unable to show the property are a very common scam setup.',
  },
  {
    id: 'price',
    icon: Tag,
    title: 'Unusually low prices',
    description:
      'Listings well below market value for the location and size are often bait for fraudulent offers.',
  },
  {
    id: 'identity',
    icon: AlertTriangle,
    title: 'Inconsistent details',
    description:
      'Mismatched names, addresses or property ownership documents should make you pause before proceeding.',
  },
];

/* ------------------------------------------------------------------ */
/*  Demo landlord message templates                                    */
/* ------------------------------------------------------------------ */

export const GENERATED_MESSAGE_TEMPLATES = {
  student: {
    german:
      'Guten Tag {salutation},\n\nich interessiere mich sehr für Ihre Wohnung ({reference}). Ich bin {occupants} Person(en) und plane, ab {moveIn} einzuziehen. Derzeit studiere ich und kann entsprechende Nachweise (Immatrikulationsbescheinigung, Einkommensnachweis) vorlegen.\n\n{extra}Über eine Rückmeldung würde ich mich sehr freuen.\n\nMit freundlichen Grüßen',
    english:
      'Hello {salutation},\n\nI am very interested in your apartment ({reference}). I am {occupants} person(s) and plan to move in from {moveIn}. I am currently a student and can provide the relevant documents (enrolment certificate, proof of income).\n\n{extra}I would be very grateful for a reply.\n\nKind regards',
  },
  employed: {
    german:
      'Guten Tag {salutation},\n\nich interessiere mich sehr für Ihre Wohnung ({reference}). Ich bin {occupants} Person(en) und plane, ab {moveIn} einzuziehen. Ich bin berufstätig und kann meinen Arbeitsvertrag sowie Einkommensnachweise vorlegen.\n\n{extra}Über eine Rückmeldung würde ich mich sehr freuen.\n\nMit freundlichen Grüßen',
    english:
      'Hello {salutation},\n\nI am very interested in your apartment ({reference}). I am {occupants} person(s) and plan to move in from {moveIn}. I am employed and can provide my employment contract and proof of income.\n\n{extra}I would be very grateful for a reply.\n\nKind regards',
  },
  other: {
    german:
      'Guten Tag {salutation},\n\nich interessiere mich sehr für Ihre Wohnung ({reference}). Ich bin {occupants} Person(en) und plane, ab {moveIn} einzuziehen.\n\n{extra}Über eine Rückmeldung würde ich mich sehr freuen.\n\nMit freundlichen Grüßen',
    english:
      'Hello {salutation},\n\nI am very interested in your apartment ({reference}). I am {occupants} person(s) and plan to move in from {moveIn}.\n\n{extra}I would be very grateful for a reply.\n\nKind regards',
  },
} as const;