export type AgeGroup = "Below 60" | "60–64" | "65–74" | "75+" | "Unknown";

export type Language =
  | "English"
  | "Chinese"
  | "Malay"
  | "Tamil"
  | "Dialect"
  | "Other/Unknown";

export type LivingArrangement =
  | "Alone"
  | "With spouse"
  | "With children/family"
  | "With non-family"
  | "Unknown";

export type IncomeBand =
  | "Low"
  | "Middle"
  | "High"
  | "No income"
  | "Unknown / Prefer not to say";

export type HousingType =
  | "HDB 1–2 room"
  | "HDB 3 room"
  | "HDB 4 room or larger"
  | "Private property"
  | "Unknown";

export type HasChas = "Yes" | "No" | "Unknown";

export type ChasTier = "Blue" | "Orange" | "Green" | "Unknown / Not applicable";

export type HealthConcern =
  | "Chronic condition"
  | "Vaccination question"
  | "Dental/eyesight/hearing"
  | "Mobility difficulty"
  | "Frequent falls"
  | "None mentioned";

export type SocialConcern =
  | "Lives alone"
  | "Rarely goes out"
  | "Loneliness"
  | "Feels unsafe/scared"
  | "Caregiver stress"
  | "None mentioned";

export type PlanningConcern =
  | "No LPA"
  | "Asked about future planning"
  | "Family decision-making concern"
  | "None mentioned";

export type SchemeCategory =
  | "Healthcare subsidies"
  | "Preventive health"
  | "Future planning"
  | "Mobility and caregiving support"
  | "Social or mental well-being referral";

export interface SeniorProfile {
  ageGroup: AgeGroup;
  language: Language;
  livingArrangement: LivingArrangement;
  incomeBand: IncomeBand;
  housingType: HousingType;
  hasChas: HasChas;
  chasTier: ChasTier;
  healthConcerns: HealthConcern[];
  socialConcerns: SocialConcern[];
  planningConcerns: PlanningConcern[];
}

export interface Scheme {
  id: string;
  name: string;
  category: SchemeCategory;
  description: string;
  possibleWhen: string[];
  requiredInfo: string[];
  nextSteps: string[];
  sourceName: string;
  lastUpdated: string;
  disclaimer: string;
}

export interface Recommendation {
  scheme: Scheme;
  whyRelevant: string[];
}

export interface NeedCategory {
  category: SchemeCategory;
  explanation: string;
}
