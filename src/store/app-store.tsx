import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { getCurrentTimeKey, getTodayDateKey } from "../lib/date";
import { createDemoState } from "../lib/demo-data";
import { createId } from "../lib/ids";
import { loadState, saveState } from "../lib/storage";
import type { MedicineColor, MedicineShape } from "../lib/medicine-appearance";
import type { AppState, Medicine, PrescriptionRecord, PrescriptionRecordDraft, ReminderItem, SideEffectRecord } from "../types/domain";

export interface MedicineDraft {
  name: string;
  genericName?: string;
  specification?: string;
  condition?: string;
  image?: string;
  shape?: MedicineShape;
  color?: MedicineColor;
  dosage: string;
  frequencyPerDay: number;
  times: string[];
  unit: string;
  inventoryCurrent: number;
  mealTiming?: string;
}

interface AppStoreValue {
  state: AppState;
  addMedicine: (draft: MedicineDraft) => void;
  updateMedicine: (medicineId: string, draft: MedicineDraft) => void;
  adjustInventory: (medicineId: string, nextValue: number) => void;
  archiveMedicine: (medicineId: string) => void;
  deleteMedicine: (medicineId: string) => void;
  markDoseTaken: (params: {
    medicineId: string;
    scheduleId: string;
    plannedTime: string;
    isBackfill?: boolean;
  }) => { requiresConfirm: boolean };
  snoozeDose: (params: { medicineId: string; scheduleId: string; plannedTime: string; minutes: number }) => void;
  addSideEffectRecord: (draft: { medicineId: string; feeling: string; note?: string }) => void;
  addPrescriptionRecord: (draft: PrescriptionRecordDraft) => void;
  updatePrescriptionRecord: (recordId: string, draft: PrescriptionRecordDraft) => void;
  updateProfile: (updates: Partial<AppState["profile"]>) => void;
  resetDemoData: () => void;
}

const AppStoreContext = createContext<AppStoreValue | null>(null);

export function AppStoreProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<AppState>(() =>
    typeof window === "undefined" ? createDemoState() : loadState(window.localStorage),
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      saveState(state, window.localStorage);
    }
  }, [state]);

  const value = useMemo<AppStoreValue>(() => {
    const upsertMedicine = (draft: MedicineDraft, current?: Medicine) => {
      const timestamp = new Date().toISOString();
      const medicineId = current?.id ?? createId("medicine");
      const scheduleId = current ? state.schedules.find((item) => item.medicineId === current.id)?.id ?? createId("schedule") : createId("schedule");

      const medicine: Medicine = {
        id: medicineId,
        name: draft.name,
        genericName: draft.genericName,
        specification: draft.specification,
        condition: draft.condition,
        image: draft.image,
        shape: draft.shape,
        color: draft.color,
        dosage: draft.dosage,
        frequencyLabel: `每日 ${draft.frequencyPerDay} 次`,
        frequencyPerDay: draft.frequencyPerDay,
        mealTiming: draft.mealTiming,
        inventory: {
          current: draft.inventoryCurrent,
          unit: draft.unit,
          lowThresholdDays: 14,
        },
        active: current?.active ?? true,
        createdAt: current?.createdAt ?? timestamp,
        updatedAt: timestamp,
      };

      return {
        medicine,
        schedule: {
          id: scheduleId,
          medicineId,
          times: draft.times,
          slots: draft.times.map((time) => {
            const [hour] = time.split(":").map(Number);
            if (hour >= 6 && hour <= 10) {
              return "早上";
            }
            if (hour >= 11 && hour <= 14) {
              return "中午";
            }
            if (hour >= 17 && hour <= 20) {
              return "晚上";
            }
            return "睡前";
          }),
          enabled: true,
        },
      } as const;
    };

    return {
      state,
      addMedicine: (draft) =>
        setState((previous) => {
          const next = upsertMedicine(draft);
          return {
            ...previous,
            medicines: [...previous.medicines, next.medicine],
            schedules: [...previous.schedules, next.schedule],
          };
        }),
      updateMedicine: (medicineId, draft) =>
        setState((previous) => {
          const current = previous.medicines.find((item) => item.id === medicineId);
          if (!current) {
            return previous;
          }
          const next = upsertMedicine(draft, current);
          return {
            ...previous,
            medicines: previous.medicines.map((item) => (item.id === medicineId ? next.medicine : item)),
            schedules: previous.schedules.map((item) =>
              item.medicineId === medicineId ? next.schedule : item,
            ),
          };
        }),
      adjustInventory: (medicineId, nextValue) =>
        setState((previous) => ({
          ...previous,
          medicines: previous.medicines.map((item) =>
            item.id === medicineId
              ? {
                  ...item,
                  inventory: { ...item.inventory, current: Math.max(0, nextValue) },
                  updatedAt: new Date().toISOString(),
                }
              : item,
          ),
        })),
      archiveMedicine: (medicineId) =>
        setState((previous) => ({
          ...previous,
          medicines: previous.medicines.map((item) =>
            item.id === medicineId ? { ...item, active: false, updatedAt: new Date().toISOString() } : item,
          ),
        })),
      deleteMedicine: (medicineId) =>
        setState((previous) => ({
          ...previous,
          medicines: previous.medicines.filter((item) => item.id !== medicineId),
          schedules: previous.schedules.filter((item) => item.medicineId !== medicineId),
          reminders: previous.reminders.filter((item) => item.medicineId !== medicineId),
          doseRecords: previous.doseRecords.filter((item) => item.medicineId !== medicineId),
        })),
      markDoseTaken: ({ medicineId, scheduleId, plannedTime, isBackfill = false }) => {
        const today = getTodayDateKey();
        const exists = state.doseRecords.find(
          (item) =>
            item.medicineId === medicineId &&
            item.scheduleId === scheduleId &&
            item.date === today &&
            item.plannedTime === plannedTime,
        );

        if (exists) {
          return { requiresConfirm: false };
        }

        setState((previous) => ({
          ...previous,
          doseRecords: [
            ...previous.doseRecords,
            {
              id: createId("dose"),
              medicineId,
              scheduleId,
              date: today,
              plannedTime,
              takenAt: new Date().toISOString(),
              isBackfill,
              confirmedDuplicate: false,
            },
          ],
          reminders: previous.reminders.map((item) =>
            item.medicineId === medicineId &&
            item.scheduleId === scheduleId &&
            new Date(item.remindAt).toTimeString().slice(0, 5) === plannedTime
              ? { ...item, status: "已完成" }
              : item,
          ),
          medicines: previous.medicines.map((item) =>
            item.id === medicineId
              ? {
                  ...item,
                  inventory: {
                    ...item.inventory,
                    current: Math.max(0, item.inventory.current - 1),
                  },
                }
              : item,
          ),
        }));

        return { requiresConfirm: false };
      },
      snoozeDose: ({ medicineId, scheduleId, plannedTime, minutes }) =>
        setState((previous) => {
          const reminder: ReminderItem = {
            id: createId("reminder"),
            medicineId,
            scheduleId,
            originalTime: plannedTime,
            remindAt: new Date(Date.now() + minutes * 60 * 1000).toISOString(),
            status: "待提醒",
          };

          return {
            ...previous,
            reminders: [...previous.reminders, reminder],
          };
        }),
      addSideEffectRecord: ({ medicineId, feeling, note }) =>
        setState((previous) => {
          const now = new Date();
          const record: SideEffectRecord = {
            id: createId("side-effect"),
            medicineId,
            date: getTodayDateKey(now),
            time: getCurrentTimeKey(now),
            feeling,
            note,
            createdAt: now.toISOString(),
          };

          return {
            ...previous,
            sideEffectRecords: [record, ...previous.sideEffectRecords],
          };
        }),
      addPrescriptionRecord: (draft) =>
        setState((previous) => ({
          ...previous,
          prescriptionRecords: [
            {
              ...draft,
              id: createId("record"),
              createdAt: new Date().toISOString(),
            },
            ...previous.prescriptionRecords,
          ],
        })),
      updatePrescriptionRecord: (recordId, draft) =>
        setState((previous) => ({
          ...previous,
          prescriptionRecords: previous.prescriptionRecords.map((item) =>
            item.id === recordId
              ? {
                  ...item,
                  ...draft,
                }
              : item,
          ),
        })),
      updateProfile: (updates) =>
        setState((previous) => ({
          ...previous,
          profile: {
            ...previous.profile,
            ...updates,
          },
        })),
      resetDemoData: () => setState(createDemoState()),
    };
  }, [state]);

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const context = useContext(AppStoreContext);
  if (!context) {
    throw new Error("请在应用状态提供器中使用 useAppStore");
  }
  return context;
}
