import { Activity, Droplets, HeartPulse, ShieldPlus } from "lucide-react";
import { getConditionCategory } from "../../lib/chronic-condition";

interface ChronicConditionBadgeProps {
  condition?: string;
}

export function ChronicConditionBadge({ condition }: ChronicConditionBadgeProps) {
  if (!condition?.trim()) {
    return null;
  }

  const category = getConditionCategory(condition);
  const Icon =
    category === "diabetes"
      ? Droplets
      : category === "lipid"
        ? Activity
        : category === "cardio"
          ? HeartPulse
          : ShieldPlus;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1.5 text-sm font-medium text-stone-700">
      <Icon className="h-4 w-4 shrink-0 text-stone-500" />
      {condition}
    </span>
  );
}
