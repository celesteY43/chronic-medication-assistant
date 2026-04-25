import { createDemoState } from "./demo-data";
import type { AppState } from "../types/domain";

export const STORAGE_KEY = "慢病用药小管家:应用数据";

export function isStorageLike(value: unknown): value is Storage {
  return Boolean(
    value &&
      typeof value === "object" &&
      "getItem" in value &&
      typeof (value as Storage).getItem === "function" &&
      "setItem" in value &&
      typeof (value as Storage).setItem === "function",
  );
}

export function loadState(storage?: Storage): AppState {
  if (!isStorageLike(storage)) {
    return createDemoState();
  }

  const raw = storage.getItem(STORAGE_KEY);
  if (!raw) {
    const demo = createDemoState();
    storage.setItem(STORAGE_KEY, JSON.stringify(demo));
    return demo;
  }

  const parsed = JSON.parse(raw) as Partial<AppState>;
  const base = createDemoState();

  return {
    ...base,
    ...parsed,
    profile: { ...base.profile, ...parsed.profile },
    familyShare: { ...base.familyShare, ...parsed.familyShare },
    medicines: parsed.medicines ?? base.medicines,
    schedules: parsed.schedules ?? base.schedules,
    doseRecords: parsed.doseRecords ?? base.doseRecords,
    reminders: parsed.reminders ?? base.reminders,
    sideEffectRecords: parsed.sideEffectRecords ?? [],
    prescriptionRecords: parsed.prescriptionRecords ?? base.prescriptionRecords,
  };
}

export function saveState(state: AppState, storage?: Storage) {
  if (!isStorageLike(storage)) {
    return;
  }

  storage.setItem(STORAGE_KEY, JSON.stringify(state));
}
