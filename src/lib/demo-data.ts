import { slotFromTime } from "./date";
import type { MedicineColor, MedicineShape } from "./medicine-appearance";
import type { AppState, Medicine } from "../types/domain";

const now = "2026-04-25T08:00:00.000Z";

function createMedicine(input: {
  id: string;
  name: string;
  genericName?: string;
  specification?: string;
  shape?: MedicineShape;
  color?: MedicineColor;
  condition: string;
  dosage: string;
  frequencyPerDay: number;
  times: string[];
  inventory: number;
  unit: string;
  mealTiming?: string;
}): { medicine: Medicine; schedule: AppState["schedules"][number] } {
  return {
    medicine: {
      id: input.id,
      name: input.name,
      genericName: input.genericName,
      specification: input.specification,
      condition: input.condition,
      shape: input.shape,
      color: input.color,
      dosage: input.dosage,
      frequencyLabel: `每日 ${input.frequencyPerDay} 次`,
      frequencyPerDay: input.frequencyPerDay,
      mealTiming: input.mealTiming ?? "饭后",
      inventory: {
        current: input.inventory,
        unit: input.unit,
        lowThresholdDays: 14,
      },
      active: true,
      createdAt: now,
      updatedAt: now,
    },
    schedule: {
      id: `schedule-${input.id}`,
      medicineId: input.id,
      times: input.times,
      slots: input.times.map(slotFromTime),
      enabled: true,
    },
  };
}

export function createDemoState(): AppState {
  const demoInputs: Array<{
    id: string;
    name: string;
    genericName?: string;
    specification?: string;
    shape?: MedicineShape;
    color?: MedicineColor;
    condition: string;
    dosage: string;
    frequencyPerDay: number;
    times: string[];
    inventory: number;
    unit: string;
    mealTiming?: string;
  }> = [
    {
      id: "medicine-amlodipine",
      name: "苯磺酸氨氯地平片",
      specification: "5mg*14片",
      shape: "椭圆片",
      color: "白色",
      condition: "高血压",
      dosage: "1 片",
      frequencyPerDay: 1,
      times: ["08:00"],
      inventory: 18,
      unit: "片",
    },
    {
      id: "medicine-metformin",
      name: "二甲双胍片",
      specification: "0.5g*20片",
      shape: "长条片",
      color: "蓝色",
      condition: "糖尿病",
      dosage: "1 片",
      frequencyPerDay: 2,
      times: ["08:00", "19:00"],
      inventory: 10,
      unit: "片",
    },
    {
      id: "medicine-atorvastatin",
      name: "阿托伐他汀钙片",
      specification: "10mg*7片",
      shape: "圆片",
      color: "粉色",
      condition: "高血脂",
      dosage: "1 片",
      frequencyPerDay: 1,
      times: ["21:00"],
      inventory: 6,
      unit: "片",
    },
    {
      id: "medicine-aspirin",
      name: "阿司匹林肠溶片",
      specification: "100mg*30粒",
      shape: "胶囊",
      color: "红色",
      condition: "心血管疾病",
      dosage: "1 片",
      frequencyPerDay: 1,
      times: ["08:00"],
      inventory: 25,
      unit: "片",
    },
    {
      id: "medicine-liraglutide",
      name: "利拉鲁肽注射液",
      specification: "3ml:18mg",
      shape: "注射笔",
      color: "绿色",
      condition: "糖尿病",
      dosage: "1 次",
      frequencyPerDay: 1,
      times: ["21:00"],
      inventory: 3,
      unit: "支",
      mealTiming: "不限",
    },
  ];

  const inputs = demoInputs.map(createMedicine);

  return {
    profile: {
      nickname: "王阿姨",
      ageGroup: "60-69 岁",
      conditions: ["高血压", "糖尿病"],
      defaultReminderMode: "站内提醒",
      missedDoseDelayMinutes: 60,
      lowInventoryThresholdDays: 14,
      notificationsEnabled: false,
    },
    medicines: inputs.map((item) => item.medicine),
    schedules: inputs.map((item) => item.schedule),
    doseRecords: [],
    reminders: [],
    sideEffectRecords: [
      {
        id: "side-effect-1",
        medicineId: "medicine-metformin",
        date: "2026-04-25",
        time: "08:20",
        feeling: "胃部不适",
        note: "早餐后半小时有轻微胃胀，休息后缓解。",
        createdAt: now,
      },
    ],
    prescriptionRecords: [
      {
        id: "record-1",
        type: "处方",
        date: "2026-04-18",
        title: "线上复诊处方",
        medicineIds: ["medicine-metformin", "medicine-amlodipine"],
        note: "医生建议继续按时服药，下月复查血压和空腹血糖。",
        lastConsultDate: "2026-04-18",
        nextConsultDate: "2026-05-16",
        createdAt: now,
      },
    ],
    familyShare: {
      enabled: false,
      link: "https://share.local/family/demo-link",
      updatedAt: now,
    },
  };
}
