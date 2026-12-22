import type { LucideIcon } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Property                                                           */
/* ------------------------------------------------------------------ */

export type PropertyType = 'apartment' | 'wg' | 'studio' | 'house';
export type FurnishedStatus = 'furnished' | 'unfurnished' | 'partially_furnished';

export interface Property {
  id: string;
  title: string;
  city: string;
  neighbourhood: string;
  /** Rent excluding operating costs (Kaltmiete) */
  coldRent: number;
  /** Additional operating costs (Nebenkosten) */
  operatingCosts: number;
  /** Rent including operating costs (Warmmiete) — always shown as the headline price */
  warmRent: number;
  rooms: number;
  areaSqm: number;
  furnished: FurnishedStatus;
  availableFrom: string; // ISO date
  anmeldungPossible: boolean;
  propertyType: PropertyType;
  occupants: number;
  /** Estimated commute in minutes when available in demo data */
  commuteMinutes?: number;
  description: string;
  /** Locally generated placeholder image — no external assets required */
  imageSeed: string;
  /** Clearly marks every listing as demonstration data */
  isDemo: true;
  /** Rental requirements summary */
  requirements: string[];
  /** Demo landlord contact label — no real identities */
  landlordContact: string;
}

/* ------------------------------------------------------------------ */
/*  Search Filters                                                     */
/* ------------------------------------------------------------------ */

export interface HousingSearchFilters {
  location: string;
  maxWarmRent: number | null;
  minRooms: number | null;
  maxRooms: number | null;
  minArea: number | null;
  maxArea: number | null;
  furnished: 'any' | FurnishedStatus;
  accommodationType: 'any' | 'entire' | 'shared';
  moveInDate: string;
  maxCommute: number | null;
  anmeldungRequired: boolean;
  occupants: number | null;
}

export type SortOption = 'newest' | 'lowest_rent' | 'best_match';

/* ------------------------------------------------------------------ */
/*  Applications                                                       */
/* ------------------------------------------------------------------ */

export type ApplicationStage =
  | 'saved'
  | 'contacted'
  | 'viewing_scheduled'
  | 'application_submitted'
  | 'accepted'
  | 'rejected';

export interface HousingApplication {
  propertyId: string;
  stage: ApplicationStage;
  updatedAt: string;
}

/* ------------------------------------------------------------------ */
/*  Chat                                                               */
/* ------------------------------------------------------------------ */

export interface HousingChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

/* ------------------------------------------------------------------ */
/*  Landlord Message Generator                                         */
/* ------------------------------------------------------------------ */

export interface LandlordEnquiry {
  salutation: string;
  propertyReference: string;
  occupants: number;
  moveInDate: string;
  status: 'student' | 'employed' | 'other';
  extraDetails: string;
}

/* ------------------------------------------------------------------ */
/*  Rental Documents                                                   */
/* ------------------------------------------------------------------ */

export interface RentalDocument {
  id: string;
  germanName: string;
  englishName: string;
  explanation: string;
  whyRequested: string;
  commonlyRequested: boolean;
  privacyWarning?: string;
}

/* ------------------------------------------------------------------ */
/*  Safety Tips                                                        */
/* ------------------------------------------------------------------ */

export interface SafetyTip {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}