import { schemes } from "../data/schemes";
import type {
  NeedCategory,
  Recommendation,
  SchemeCategory,
  SeniorProfile,
} from "../types";

const byId = Object.fromEntries(schemes.map((scheme) => [scheme.id, scheme]));

const addCategory = (
  categories: Map<SchemeCategory, string>,
  category: SchemeCategory,
  explanation: string,
) => {
  if (!categories.has(category)) {
    categories.set(category, explanation);
  }
};

// Deterministic rule-based prototype: no AI, no randomness, and no external eligibility calls.
export function getRecommendations(profile: SeniorProfile): Recommendation[] {
  const recommendations: Recommendation[] = [];

  const addRecommendation = (id: string, whyRelevant: string[]) => {
    const scheme = byId[id];
    if (scheme) {
      recommendations.push({ scheme, whyRelevant });
    }
  };

  const chasWhy: string[] = [];
  if (profile.hasChas === "No" || profile.hasChas === "Unknown") {
    chasWhy.push(`CHAS status is ${profile.hasChas}.`);
  }
  if (profile.healthConcerns.includes("Chronic condition")) {
    chasWhy.push("A chronic condition was mentioned.");
  }
  if (profile.healthConcerns.includes("Dental/eyesight/hearing")) {
    chasWhy.push("Dental, eyesight, or hearing support was mentioned.");
  }
  if (chasWhy.length > 0) {
    addRecommendation("chas-healthcare-subsidy-check", chasWhy);
  }

  const shinglesAgeGroups = ["60–64", "65–74", "75+"];
  if (
    shinglesAgeGroups.includes(profile.ageGroup) &&
    profile.healthConcerns.includes("Vaccination question")
  ) {
    addRecommendation("shingles-vaccination-subsidy-information", [
      `Age group is ${profile.ageGroup}.`,
      "A vaccination question was mentioned.",
    ]);
  }

  const lpaWhy: string[] = [];
  if (profile.planningConcerns.includes("No LPA")) {
    lpaWhy.push("No LPA was mentioned.");
  }
  if (profile.planningConcerns.includes("Asked about future planning")) {
    lpaWhy.push("A future planning question was raised.");
  }
  if (profile.planningConcerns.includes("Family decision-making concern")) {
    lpaWhy.push("A family decision-making concern was raised.");
  }
  if (lpaWhy.length > 0) {
    addRecommendation("lasting-power-of-attorney-information", lpaWhy);
  }

  const mobilityWhy: string[] = [];
  if (profile.healthConcerns.includes("Mobility difficulty")) {
    mobilityWhy.push("Mobility difficulty was mentioned.");
  }
  if (profile.healthConcerns.includes("Frequent falls")) {
    mobilityWhy.push("Frequent falls were mentioned.");
  }
  if (profile.socialConcerns.includes("Caregiver stress")) {
    mobilityWhy.push("Caregiver stress was mentioned.");
  }
  if (mobilityWhy.length > 0) {
    addRecommendation("mobility-caregiving-support-referral", mobilityWhy);
  }

  const socialWhy: string[] = [];
  if (profile.socialConcerns.includes("Lives alone")) {
    socialWhy.push("The senior may be living alone.");
  }
  if (profile.socialConcerns.includes("Rarely goes out")) {
    socialWhy.push("Rarely going out was mentioned.");
  }
  if (profile.socialConcerns.includes("Loneliness")) {
    socialWhy.push("Loneliness was mentioned.");
  }
  if (profile.socialConcerns.includes("Feels unsafe/scared")) {
    socialWhy.push("Feeling unsafe or scared was mentioned.");
  }
  if (socialWhy.length > 0) {
    addRecommendation("social-mental-wellbeing-referral", socialWhy);
  }

  return recommendations;
}

export function getNeedCategories(profile: SeniorProfile): NeedCategory[] {
  const categories = new Map<SchemeCategory, string>();

  if (
    profile.hasChas === "No" ||
    profile.hasChas === "Unknown" ||
    profile.healthConcerns.includes("Chronic condition") ||
    profile.healthConcerns.includes("Dental/eyesight/hearing")
  ) {
    addCategory(
      categories,
      "Healthcare subsidies",
      "CHAS status, chronic care, or dental/eyesight/hearing concerns suggest subsidy follow-up may be useful.",
    );
  }

  if (
    ["60–64", "65–74", "75+"].includes(profile.ageGroup) &&
    profile.healthConcerns.includes("Vaccination question")
  ) {
    addCategory(
      categories,
      "Preventive health",
      "A vaccination question from a senior aged 60 or above suggests preventive health information may be relevant.",
    );
  }

  if (
    profile.planningConcerns.includes("No LPA") ||
    profile.planningConcerns.includes("Asked about future planning") ||
    profile.planningConcerns.includes("Family decision-making concern")
  ) {
    addCategory(
      categories,
      "Future planning",
      "The visit surfaced future planning or family decision-making questions that need careful official follow-up.",
    );
  }

  if (
    profile.healthConcerns.includes("Mobility difficulty") ||
    profile.healthConcerns.includes("Frequent falls") ||
    profile.socialConcerns.includes("Caregiver stress")
  ) {
    addCategory(
      categories,
      "Mobility and caregiving support",
      "Mobility, falls, or caregiver stress observations may need care or referral staff review.",
    );
  }

  if (
    profile.socialConcerns.includes("Lives alone") ||
    profile.socialConcerns.includes("Rarely goes out") ||
    profile.socialConcerns.includes("Loneliness") ||
    profile.socialConcerns.includes("Feels unsafe/scared")
  ) {
    addCategory(
      categories,
      "Social or mental well-being referral",
      "Social isolation, loneliness, or safety concern signals suggest sensitive follow-up may be appropriate.",
    );
  }

  return Array.from(categories, ([category, explanation]) => ({
    category,
    explanation,
  }));
}

export function buildVolunteerScript(recommendations: Recommendation[]): string {
  if (recommendations.length === 0) {
    return "I can note what we discussed and check with a senior volunteer or staff member if any follow-up is needed. This does not mean any scheme applies yet.";
  }

  const categories = Array.from(
    new Set(recommendations.slice(0, 2).map(({ scheme }) => scheme.category)),
  );

  const categoryPhrase =
    categories.length === 1
      ? categories[0].toLowerCase()
      : `${categories[0].toLowerCase()} and ${categories[1].toLowerCase()}`;

  return `Based on what you shared, there may be support related to ${categoryPhrase}. I can note this down for follow-up and check the official criteria before advising further.`;
}
