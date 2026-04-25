import { getRefillAlerts } from "./refill";
import { getTodaySummary } from "./medication";
import type { AppState } from "../types/domain";

export function getFamilySharePreview(state: AppState) {
  const summary = getTodaySummary(state);
  const refill = getRefillAlerts(state).slice(0, 3);

  return {
    todaySummary: `今日已完成 ${summary.completed}/${summary.total} 次服药`,
    medicines: state.medicines.filter((item) => item.active).map((item) => item.name),
    refillWarnings: refill.map((item) => `${item.medicineName} 还可服用约 ${item.remainingDays} 天`),
  };
}
