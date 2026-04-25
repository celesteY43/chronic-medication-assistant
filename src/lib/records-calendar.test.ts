import { buildCalendarDays, groupRecordsByDate } from "./records-calendar";
import { createDemoState } from "./demo-data";

test("记录会按日期聚合，便于日历展示", () => {
  const groups = groupRecordsByDate(createDemoState().prescriptionRecords);

  expect(groups["2026-04-18"]).toHaveLength(1);
});

test("月历会补足整周天数", () => {
  const days = buildCalendarDays(2026, 4);

  expect(days.length % 7).toBe(0);
  expect(days.some((day) => day.dateKey === "2026-04-18")).toBe(true);
});
