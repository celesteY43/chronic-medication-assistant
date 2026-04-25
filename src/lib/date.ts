import type { TimeSlot } from "../types/domain";

export function getTodayDateKey(reference = new Date()): string {
  const year = reference.getFullYear();
  const month = `${reference.getMonth() + 1}`.padStart(2, "0");
  const day = `${reference.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getCurrentTimeKey(reference = new Date()): string {
  const hours = `${reference.getHours()}`.padStart(2, "0");
  const minutes = `${reference.getMinutes()}`.padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function slotFromTime(time: string): TimeSlot {
  const [hours] = time.split(":").map(Number);

  if (hours >= 6 && hours <= 10) {
    return "早上";
  }
  if (hours >= 11 && hours <= 14) {
    return "中午";
  }
  if (hours >= 17 && hours <= 20) {
    return "晚上";
  }
  return "睡前";
}

export function toReferenceDate(dateKey: string, time: string): Date {
  return new Date(`${dateKey}T${time}:00`);
}
