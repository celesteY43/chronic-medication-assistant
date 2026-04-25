import { render, screen } from "@testing-library/react";
import { TodayMedicationList } from "./TodayMedicationList";
import type { TodayTask } from "../../types/domain";
import { AppStoreProvider } from "../../store/app-store";

const tasks: TodayTask[] = [
  {
    medicineId: "m1",
    scheduleId: "s1",
    medicineName: "苯磺酸氨氯地平片",
    dosage: "1 片",
    plannedTime: "08:00",
    slot: "早上",
    status: "未服用",
    canTake: true,
    isSnoozed: false,
  },
  {
    medicineId: "m2",
    scheduleId: "s2",
    medicineName: "二甲双胍片",
    dosage: "1 片",
    plannedTime: "08:00",
    slot: "早上",
    status: "可能漏服",
    canTake: true,
    isSnoozed: false,
  },
  {
    medicineId: "m3",
    scheduleId: "s3",
    medicineName: "阿司匹林肠溶片",
    dosage: "1 片",
    plannedTime: "09:00",
    slot: "早上",
    status: "未服用",
    canTake: true,
    isSnoozed: true,
  },
  {
    medicineId: "m4",
    scheduleId: "s4",
    medicineName: "阿托伐他汀钙片",
    dosage: "1 片",
    plannedTime: "21:00",
    slot: "睡前",
    status: "已服用",
    canTake: true,
    isSnoozed: false,
  },
];

test("今日用药列表会保留时段分组并显示状态统计", () => {
  render(
    <AppStoreProvider>
      <TodayMedicationList
        onSnooze={() => {}}
        onTake={() => {}}
        tasks={tasks}
      />
    </AppStoreProvider>,
  );

  expect(screen.getByText("早上用药")).toBeInTheDocument();
  expect(screen.getByText("睡前用药")).toBeInTheDocument();
  expect(screen.getAllByText("待服用").length).toBeGreaterThan(0);
  expect(screen.getAllByText("补记").length).toBeGreaterThan(0);
  expect(screen.getAllByText("已设稍后提醒").length).toBeGreaterThan(0);
  expect(screen.getAllByText("已记录").length).toBeGreaterThan(0);
});
