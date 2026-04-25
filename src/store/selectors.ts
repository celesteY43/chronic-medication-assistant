import { buildTodayTasks, calculateRemainingDays, getInventoryAlertLevel, getTodaySummary } from "../lib/medication";
import type { AppState } from "../types/domain";

export function selectTodaySummary(state: AppState, now = new Date()) {
  return getTodaySummary(state, now);
}

export function selectTodayTasks(state: AppState, now = new Date()) {
  return buildTodayTasks(state, now);
}

export function selectInventoryAlerts(state: AppState) {
  return state.medicines
    .filter((item) => item.active)
    .map((medicine) => {
      const remainingDays = calculateRemainingDays(
        medicine.inventory.current,
        medicine.frequencyPerDay,
      );
      return {
        medicineId: medicine.id,
        medicineName: medicine.name,
        condition: medicine.condition,
        current: medicine.inventory.current,
        unit: medicine.inventory.unit,
        remainingDays,
        level: getInventoryAlertLevel(remainingDays),
      };
    })
    .filter((item) => item.level !== "充足")
    .sort((left, right) => left.remainingDays - right.remainingDays);
}
