import type {
  AgeGroup,
  ChasTier,
  HasChas,
  HealthConcern,
  HousingType,
  IncomeBand,
  Language,
  LivingArrangement,
  PlanningConcern,
  SeniorProfile,
  SocialConcern,
} from "./types";

export const PRIVACY_NOTE =
  "Do not enter NRIC, full name, exact address, biometric data, or unnecessary identifiers.";

export const MVP_DISCLAIMER =
  "This MVP is a decision-support prototype. It does not make final eligibility decisions.";

export const SAFETY_MESSAGE =
  "Potential safety concern. Follow SGO/service protocol and escalate to the appropriate staff member.";

export const EMPTY_RECOMMENDATION_MESSAGE =
  "No specific support category was triggered from the current inputs. Consider reviewing the visit notes or asking a senior volunteer/staff member.";

export const ageGroupOptions: AgeGroup[] = [
  "Below 60",
  "60–64",
  "65–74",
  "75+",
  "Unknown",
];

export const languageOptions: Language[] = [
  "English",
  "Chinese",
  "Malay",
  "Tamil",
  "Dialect",
  "Other/Unknown",
];

export const livingArrangementOptions: LivingArrangement[] = [
  "Alone",
  "With spouse",
  "With children/family",
  "With non-family",
  "Unknown",
];

export const incomeBandOptions: IncomeBand[] = [
  "Low",
  "Middle",
  "High",
  "No income",
  "Unknown / Prefer not to say",
];

export const housingTypeOptions: HousingType[] = [
  "HDB 1–2 room",
  "HDB 3 room",
  "HDB 4 room or larger",
  "Private property",
  "Unknown",
];

export const hasChasOptions: HasChas[] = ["Yes", "No", "Unknown"];

export const chasTierOptions: ChasTier[] = [
  "Blue",
  "Orange",
  "Green",
  "Unknown / Not applicable",
];

export const healthConcernOptions: HealthConcern[] = [
  "Chronic condition",
  "Vaccination question",
  "Dental/eyesight/hearing",
  "Mobility difficulty",
  "Frequent falls",
  "None mentioned",
];

export const socialConcernOptions: SocialConcern[] = [
  "Lives alone",
  "Rarely goes out",
  "Loneliness",
  "Feels unsafe/scared",
  "Caregiver stress",
  "None mentioned",
];

export const planningConcernOptions: PlanningConcern[] = [
  "No LPA",
  "Asked about future planning",
  "Family decision-making concern",
  "None mentioned",
];

export const initialProfile: SeniorProfile = {
  ageGroup: "Unknown",
  language: "Other/Unknown",
  livingArrangement: "Unknown",
  incomeBand: "Unknown / Prefer not to say",
  housingType: "Unknown",
  hasChas: "Unknown",
  chasTier: "Unknown / Not applicable",
  healthConcerns: ["None mentioned"],
  socialConcerns: ["None mentioned"],
  planningConcerns: ["None mentioned"],
};
