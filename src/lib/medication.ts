import { getTodayDateKey, slotFromTime, toReferenceDate } from "./date";
import type {
  AppState,
  InventoryAlertLevel,
  MedicationTaskStatus,
  TodayTask,
} from "../types/domain";

export type TodayTaskDisplayGroup = "待服用" | "补记" | "已设稍后提醒" | "已记录";

export function calculateRemainingDays(currentInventory: number, frequencyPerDay: number): number {
  if (frequencyPerDay <= 0) {
    return 0;
  }

  return Math.floor(currentInventory / frequencyPerDay);
}

export function getInventoryAlertLevel(remainingDays: number): InventoryAlertLevel {
  if (remainingDays <= 3) {
    return "即将用完";
  }
  if (remainingDays <= 7) {
    return "紧张";
  }
  if (remainingDays <= 14) {
    return "关注";
  }
  return "充足";
}

export function getTaskActionLabel(
  status: MedicationTaskStatus,
  plannedTime: string,
  now = new Date(),
): "我吃过了" | "补记" | "已记录" {
  if (status === "已服用" || status === "补记") {
    return "已记录";
  }

  const plannedAt = toReferenceDate(getTodayDateKey(now), plannedTime);
  const elapsedMinutes = (now.getTime() - plannedAt.getTime()) / 60000;

  return elapsedMinutes > 30 ? "补记" : "我吃过了";
}

export function getTodayTaskDisplayGroup(task: Pick<TodayTask, "status" | "plannedTime" | "isSnoozed">, now = new Date()): TodayTaskDisplayGroup {
  if (task.status === "已服用" || task.status === "补记") {
    return "已记录";
  }

  if (task.isSnoozed) {
    return "已设稍后提醒";
  }

  return getTaskActionLabel(task.status, task.plannedTime, now) === "补记" ? "补记" : "待服用";
}

function resolveTaskStatus(params: {
  hasRecord: boolean;
  takenAt?: string;
  plannedAt: Date;
  now: Date;
  isBackfill?: boolean;
}): MedicationTaskStatus {
  const { hasRecord, takenAt, plannedAt, now, isBackfill } = params;

  if (hasRecord && takenAt) {
    return isBackfill ? "补记" : "已服用";
  }

  if (now.getTime() - plannedAt.getTime() > 60 * 60 * 1000) {
    return "可能漏服";
  }

  return "未服用";
}

export function buildTodayTasks(state: AppState, now = new Date()): TodayTask[] {
  const today = getTodayDateKey(now);

  return state.schedules
    .filter((schedule) => schedule.enabled)
    .flatMap((schedule) => {
      const medicine = state.medicines.find((item) => item.id === schedule.medicineId && item.active);
      if (!medicine) {
        return [];
      }

      return schedule.times.map((time, index) => {
        const reminder = state.reminders.find(
          (item) =>
            item.scheduleId === schedule.id &&
            item.medicineId === medicine.id &&
            item.originalTime === time &&
            item.status === "待提醒",
        );
        const effectiveTime = reminder
          ? new Date(reminder.remindAt).toTimeString().slice(0, 5)
          : time;
        const plannedAt = toReferenceDate(today, effectiveTime);
        const record = state.doseRecords.find(
          (item) =>
            item.scheduleId === schedule.id &&
            item.date === today &&
            item.plannedTime === effectiveTime,
        );

        return {
          medicineId: medicine.id,
          scheduleId: schedule.id,
          medicineName: medicine.name,
          dosage: medicine.dosage,
          mealTiming: medicine.mealTiming,
          plannedTime: effectiveTime,
          slot: schedule.slots[index] ?? slotFromTime(effectiveTime),
          status: resolveTaskStatus({
            hasRecord: Boolean(record),
            takenAt: record?.takenAt,
            plannedAt,
            now,
            isBackfill: record?.isBackfill,
          }),
          takenAt: record?.takenAt,
          canTake: medicine.inventory.current > 0,
          isSnoozed: Boolean(reminder) && !record,
        };
      });
    })
    .sort((left, right) => left.plannedTime.localeCompare(right.plannedTime));
}

export function getTodaySummary(state: AppState, now = new Date()) {
  const tasks = buildTodayTasks(state, now);
  const completed = tasks.filter((task) => task.status === "已服用" || task.status === "补记").length;
  const pending = Math.max(0, tasks.length - completed);
  const missed = tasks.filter((task) => task.status === "可能漏服").length;

  return {
    total: tasks.length,
    completed,
    pending,
    missed,
  };
}
