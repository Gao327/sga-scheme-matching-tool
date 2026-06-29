import type { Scheme } from "../types";
import { MVP_DISCLAIMER } from "../constants";

export const schemes: Scheme[] = [
  {
    id: "chas-healthcare-subsidy-check",
    name: "CHAS / healthcare subsidy check",
    category: "Healthcare subsidies",
    description:
      "A volunteer should check CHAS status or tier and refer the senior to official CHAS application information or relevant staff.",
    possibleWhen: [
      "CHAS status is No or Unknown.",
      "Health concerns include a chronic condition.",
      "Health concerns include dental, eyesight, or hearing support needs.",
    ],
    requiredInfo: [
      "Citizenship",
      "Household income per person or annual value of home",
      "Existing CHAS card tier",
    ],
    nextSteps: [
      "Check whether the senior already has a CHAS card and note the tier if known.",
      "Refer to official CHAS application guidance or the relevant staff member.",
      "Avoid advising that the senior is eligible until official criteria are checked.",
    ],
    sourceName: "Prototype sample based on public CHAS referral workflow",
    lastUpdated: "2026-06-29",
    disclaimer: MVP_DISCLAIMER,
  },
  {
    id: "shingles-vaccination-subsidy-information",
    name: "Shingles vaccination subsidy information",
    category: "Preventive health",
    description:
      "Vaccination subsidy information may be relevant and should be checked against official eligibility criteria.",
    possibleWhen: [
      "Age group is 60–64, 65–74, or 75+.",
      "Health concerns include a vaccination question.",
    ],
    requiredInfo: [
      "Age",
      "Residency status",
      "CHAS / Pioneer Generation / Merdeka Generation status",
      "Vaccination history",
    ],
    nextSteps: [
      "Note the vaccination question for follow-up.",
      "Check official criteria before providing any guidance.",
      "Encourage the senior to consult a healthcare professional if medical advice is needed.",
    ],
    sourceName: "Prototype sample for preventive health subsidy information",
    lastUpdated: "2026-06-29",
    disclaimer: MVP_DISCLAIMER,
  },
  {
    id: "lasting-power-of-attorney-information",
    name: "Lasting Power of Attorney information",
    category: "Future planning",
    description:
      "LPA information may be relevant as future planning, but volunteers should not provide legal advice.",
    possibleWhen: [
      "Planning concerns include No LPA.",
      "Planning concerns include a future planning question.",
      "Planning concerns include family decision-making concerns.",
    ],
    requiredInfo: [
      "Whether the senior has mental capacity",
      "Trusted donee",
      "Whether they want to know more",
    ],
    nextSteps: [
      "Use neutral wording and avoid legal advice.",
      "Offer to note the question for official follow-up.",
      "Refer to trained staff or official LPA information channels.",
    ],
    sourceName: "Prototype sample for future planning referral information",
    lastUpdated: "2026-06-29",
    disclaimer: MVP_DISCLAIMER,
  },
  {
    id: "mobility-caregiving-support-referral",
    name: "Mobility/caregiving support referral",
    category: "Mobility and caregiving support",
    description:
      "Mobility, falls, or caregiver stress observations may require follow-up with relevant care or referral staff.",
    possibleWhen: [
      "Health concerns include mobility difficulty.",
      "Health concerns include frequent falls.",
      "Social concerns include caregiver stress.",
    ],
    requiredInfo: [
      "Mobility issue",
      "Caregiver availability",
      "Current care support",
    ],
    nextSteps: [
      "Ask only necessary follow-up questions and note the concern.",
      "Refer to relevant care or referral staff for assessment.",
      "Escalate promptly if there is immediate risk.",
    ],
    sourceName: "Prototype sample for care and support referral workflow",
    lastUpdated: "2026-06-29",
    disclaimer: MVP_DISCLAIMER,
  },
  {
    id: "social-mental-wellbeing-referral",
    name: "Social/mental well-being referral",
    category: "Social or mental well-being referral",
    description:
      "Sensitive social follow-up, active ageing centre or programme referral, or escalation may be relevant.",
    possibleWhen: [
      "Social concerns include lives alone.",
      "Social concerns include rarely goes out.",
      "Social concerns include loneliness.",
      "Social concerns include feels unsafe or scared.",
    ],
    requiredInfo: [
      "Consent",
      "Preferred activities",
      "Safety concern details",
    ],
    nextSteps: [
      "Use sensitive, non-judgmental language.",
      "Explore consent for follow-up or programme referral.",
      "Escalate to the appropriate staff member if safety concern is indicated.",
    ],
    sourceName: "Prototype sample for social and mental well-being referral",
    lastUpdated: "2026-06-29",
    disclaimer: MVP_DISCLAIMER,
  },
];
