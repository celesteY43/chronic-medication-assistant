import type { MedicineColor, MedicineShape } from "../lib/medicine-appearance";

export type TimeSlot = "早上" | "中午" | "晚上" | "睡前";

export type MedicationTaskStatus = "未服用" | "已服用" | "可能漏服" | "补记";

export type InventoryAlertLevel = "充足" | "关注" | "紧张" | "即将用完";

export type RecordType = "处方" | "问诊" | "检查" | "其他";

export interface UserProfile {
  nickname: string;
  ageGroup?: string;
  conditions: string[];
  defaultReminderMode: string;
  missedDoseDelayMinutes: number;
  lowInventoryThresholdDays: number;
  notificationsEnabled: boolean;
}

export interface Medicine {
  id: string;
  name: string;
  genericName?: string;
  specification?: string;
  condition?: string;
  image?: string;
  shape?: MedicineShape;
  color?: MedicineColor;
  dosage: string;
  frequencyLabel: string;
  frequencyPerDay: number;
  mealTiming?: string;
  inventory: {
    current: number;
    unit: string;
    expiryDate?: string;
    lowThresholdDays: number;
  };
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MedicationSchedule {
  id: string;
  medicineId: string;
  times: string[];
  slots: TimeSlot[];
  enabled: boolean;
}

export interface DoseRecord {
  id: string;
  medicineId: string;
  scheduleId: string;
  date: string;
  plannedTime: string;
  takenAt: string;
  isBackfill: boolean;
  confirmedDuplicate: boolean;
}

export interface ReminderItem {
  id: string;
  medicineId: string;
  scheduleId: string;
  originalTime: string;
  remindAt: string;
  status: "待提醒" | "已完成";
}

export interface SideEffectRecord {
  id: string;
  medicineId: string;
  date: string;
  time: string;
  feeling: string;
  note?: string;
  createdAt: string;
}

export interface PrescriptionRecord {
  id: string;
  type: RecordType;
  date: string;
  prescriptionDate?: string;
  title: string;
  medicineIds: string[];
  image?: string;
  note: string;
  lastConsultDate?: string;
  nextConsultDate?: string;
  createdAt: string;
}

export interface PrescriptionRecordDraft {
  type: RecordType;
  date: string;
  prescriptionDate?: string;
  title: string;
  medicineIds: string[];
  image?: string;
  note: string;
  lastConsultDate?: string;
  nextConsultDate?: string;
}

export interface FamilyShareState {
  enabled: boolean;
  link: string;
  updatedAt: string;
}

export interface AppState {
  profile: UserProfile;
  medicines: Medicine[];
  schedules: MedicationSchedule[];
  doseRecords: DoseRecord[];
  reminders: ReminderItem[];
  sideEffectRecords: SideEffectRecord[];
  prescriptionRecords: PrescriptionRecord[];
  familyShare: FamilyShareState;
}

export interface TodayTask {
  medicineId: string;
  scheduleId: string;
  medicineName: string;
  dosage: string;
  mealTiming?: string;
  plannedTime: string;
  slot: TimeSlot;
  status: MedicationTaskStatus;
  takenAt?: string;
  canTake: boolean;
  isSnoozed: boolean;
}
