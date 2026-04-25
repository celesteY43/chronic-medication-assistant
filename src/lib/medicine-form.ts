const DEFAULT_TIME_SLOTS = ["08:00", "12:00", "18:00", "22:00", "23:00", "23:30"];

export function normalizeDraftTimes(times: string[], frequencyPerDay: number) {
  const nextCount = Math.max(1, frequencyPerDay);

  if (times.length === nextCount) {
    return times;
  }

  if (times.length > nextCount) {
    return times.slice(0, nextCount);
  }

  return Array.from({ length: nextCount }, (_, index) => times[index] ?? DEFAULT_TIME_SLOTS[index] ?? "08:00");
}
