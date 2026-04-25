import { createDemoState } from "./demo-data";
import {
  buildTodayTasks,
  calculateRemainingDays,
  getInventoryAlertLevel,
  getTaskActionLabel,
  getTodaySummary,
} from "./medication";

test("首次初始化包含 4 个中文示例药品", () => {
  const state = createDemoState();

  expect(state.medicines).toHaveLength(5);
  expect(state.medicines[0].name).toBe("苯磺酸氨氯地平片");
});

test("按每日总用量计算剩余天数", () => {
  expect(calculateRemainingDays(10, 2)).toBe(5);
});

test("库存提醒等级按剩余天数分级", () => {
  expect(getInventoryAlertLevel(3)).toBe("即将用完");
  expect(getInventoryAlertLevel(7)).toBe("紧张");
  expect(getInventoryAlertLevel(14)).toBe("关注");
});

test("今日任务会生成全部计划条目", () => {
  const tasks = buildTodayTasks(createDemoState(), new Date("2026-04-25T08:30:00"));

  expect(tasks).toHaveLength(6);
  expect(tasks[0].slot).toBe("早上");
});

test("今日概览会统计已完成和待服药数量", () => {
  const summary = getTodaySummary(createDemoState(), new Date("2026-04-25T08:30:00"));

  expect(summary.total).toBe(6);
  expect(summary.completed).toBe(0);
  expect(summary.pending).toBeGreaterThan(0);
});

test("今日待处理数量会包含补记和稍后提醒中的未完成任务", () => {
  const state = createDemoState();
  state.doseRecords.push({
    id: "dose-1",
    medicineId: "medicine-aspirin",
    scheduleId: "schedule-medicine-aspirin",
    date: "2026-04-25",
    plannedTime: "08:00",
    takenAt: new Date("2026-04-25T08:05:00").toISOString(),
    isBackfill: false,
    confirmedDuplicate: false,
  });
  state.doseRecords.push({
    id: "dose-2",
    medicineId: "medicine-metformin",
    scheduleId: "schedule-medicine-metformin",
    date: "2026-04-25",
    plannedTime: "19:00",
    takenAt: new Date("2026-04-25T19:05:00").toISOString(),
    isBackfill: false,
    confirmedDuplicate: false,
  });
  state.reminders.push({
    id: "reminder-1",
    medicineId: "medicine-amlodipine",
    scheduleId: "schedule-medicine-amlodipine",
    originalTime: "08:00",
    remindAt: new Date("2026-04-25T09:00:00").toISOString(),
    status: "待提醒",
  });

  const summary = getTodaySummary(state, new Date("2026-04-25T08:45:00"));

  expect(summary.total).toBe(6);
  expect(summary.completed).toBe(2);
  expect(summary.pending).toBe(4);
});

test("即使剩下的任务都进入补记状态，待处理数量也不会变成 0", () => {
  const state = createDemoState();
  state.doseRecords.push({
    id: "dose-1",
    medicineId: "medicine-amlodipine",
    scheduleId: "schedule-medicine-amlodipine",
    date: "2026-04-25",
    plannedTime: "08:00",
    takenAt: new Date("2026-04-25T08:05:00").toISOString(),
    isBackfill: false,
    confirmedDuplicate: false,
  });
  state.doseRecords.push({
    id: "dose-2",
    medicineId: "medicine-aspirin",
    scheduleId: "schedule-medicine-aspirin",
    date: "2026-04-25",
    plannedTime: "08:00",
    takenAt: new Date("2026-04-25T08:06:00").toISOString(),
    isBackfill: false,
    confirmedDuplicate: false,
  });
  state.doseRecords.push({
    id: "dose-3",
    medicineId: "medicine-metformin",
    scheduleId: "schedule-medicine-metformin",
    date: "2026-04-25",
    plannedTime: "08:00",
    takenAt: new Date("2026-04-25T08:07:00").toISOString(),
    isBackfill: false,
    confirmedDuplicate: false,
  });
  state.doseRecords.push({
    id: "dose-4",
    medicineId: "medicine-metformin",
    scheduleId: "schedule-medicine-metformin",
    date: "2026-04-25",
    plannedTime: "19:00",
    takenAt: new Date("2026-04-25T19:05:00").toISOString(),
    isBackfill: false,
    confirmedDuplicate: false,
  });

  const summary = getTodaySummary(state, new Date("2026-04-25T22:40:00"));

  expect(summary.total).toBe(6);
  expect(summary.completed).toBe(4);
  expect(summary.pending).toBe(2);
});

test("超过计划时间 30 分钟后按钮显示补记", () => {
  expect(getTaskActionLabel("未服用", "08:00", new Date("2026-04-25T08:20:00"))).toBe("我吃过了");
  expect(getTaskActionLabel("未服用", "08:00", new Date("2026-04-25T08:45:00"))).toBe("补记");
});

test("已经记录完成的任务显示已记录", () => {
  expect(getTaskActionLabel("已服用", "08:00", new Date("2026-04-25T09:00:00"))).toBe("已记录");
});

test("稍后提醒后任务展示时间会顺延到提醒时间", () => {
  const state = createDemoState();
  state.reminders.push({
    id: "reminder-1",
    medicineId: "medicine-amlodipine",
    scheduleId: "schedule-medicine-amlodipine",
    originalTime: "08:00",
    remindAt: new Date("2026-04-25T08:30:00").toISOString(),
    status: "待提醒",
  });

  const task = buildTodayTasks(state, new Date("2026-04-25T08:10:00")).find(
    (item) => item.medicineId === "medicine-amlodipine" && item.scheduleId === "schedule-medicine-amlodipine",
  );

  expect(task?.plannedTime).toBe("08:30");
});

test("稍后提醒后的任务会带上已设稍后提醒标记", () => {
  const state = createDemoState();
  state.reminders.push({
    id: "reminder-1",
    medicineId: "medicine-amlodipine",
    scheduleId: "schedule-medicine-amlodipine",
    originalTime: "08:00",
    remindAt: new Date("2026-04-25T08:30:00").toISOString(),
    status: "待提醒",
  });

  const task = buildTodayTasks(state, new Date("2026-04-25T08:10:00")).find(
    (item) => item.medicineId === "medicine-amlodipine" && item.scheduleId === "schedule-medicine-amlodipine",
  );

  expect(task?.isSnoozed).toBe(true);
});
