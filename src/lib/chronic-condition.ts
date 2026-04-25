export type ChronicConditionCategory = "cardio" | "diabetes" | "lipid" | "other";

export function getConditionCategory(condition?: string): ChronicConditionCategory {
  const value = condition?.trim();
  if (!value) {
    return "other";
  }

  if (value.includes("糖")) {
    return "diabetes";
  }

  if (value.includes("高血压") || value.includes("心") || value.includes("血管")) {
    return "cardio";
  }

  if (value.includes("血脂") || value.includes("胆固醇")) {
    return "lipid";
  }

  return "other";
}
