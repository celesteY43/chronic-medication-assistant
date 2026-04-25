import type { PrescriptionRecord } from "../types/domain";

export interface CalendarDay {
  dateKey: string;
  dayNumber: number;
  inCurrentMonth: boolean;
}

export function groupRecordsByDate(records: PrescriptionRecord[]) {
  return records.reduce<Record<string, PrescriptionRecord[]>>((accumulator, record) => {
    if (!accumulator[record.date]) {
      accumulator[record.date] = [];
    }
    accumulator[record.date].push(record);
    return accumulator;
  }, {});
}

function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function buildCalendarDays(year: number, month: number): CalendarDay[] {
  const firstDay = new Date(year, month - 1, 1);
  const lastDay = new Date(year, month, 0);
  const start = new Date(firstDay);
  start.setDate(firstDay.getDate() - ((firstDay.getDay() + 6) % 7));
  const end = new Date(lastDay);
  end.setDate(lastDay.getDate() + (7 - ((lastDay.getDay() + 6) % 7) - 1));

  const days: CalendarDay[] = [];
  const cursor = new Date(start);
  while (cursor <= end) {
    days.push({
      dateKey: formatDateKey(cursor),
      dayNumber: cursor.getDate(),
      inCurrentMonth: cursor.getMonth() === month - 1,
    });
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}
