import { getTaskActionLabel, getTodayTaskDisplayGroup } from "../../lib/medication";
import { formatMedicineAppearanceLabel } from "../../lib/medicine-appearance";
import { LargeButton } from "../common/LargeButton";
import { StatusBadge } from "../common/StatusBadge";
import type { TodayTask } from "../../types/domain";
import { useAppStore } from "../../store/app-store";
import { MedicineAppearanceMark } from "../medicine/MedicineAppearanceMark";
import { ChronicConditionBadge } from "../common/ChronicConditionBadge";

interface MedicationTaskCardProps {
  task: TodayTask;
  onTake: () => void;
  onSnooze: () => void;
}

export function MedicationTaskCard({ task, onTake, onSnooze }: MedicationTaskCardProps) {
  const { state } = useAppStore();
  const actionLabel = getTaskActionLabel(task.status, task.plannedTime);
  const isCompleted = actionLabel === "已记录";
  const medicine = state.medicines.find((item) => item.id === task.medicineId);
  const displayGroup = getTodayTaskDisplayGroup(task);

  const cardTone =
    displayGroup === "待服用"
      ? "border-[#d7e8e3] bg-[#f6fbf9]"
      : displayGroup === "补记"
        ? "border-amber-200 bg-amber-50"
        : displayGroup === "已设稍后提醒"
          ? "border-sky-200 bg-sky-50"
          : "border-stone-200 bg-stone-50";

  const actionTone =
    displayGroup === "补记"
      ? "bg-amber-600 text-white hover:bg-amber-700"
      : isCompleted
        ? "bg-stone-200 text-stone-500"
        : "bg-[#114b43] text-white hover:bg-[#0d3f39]";

  const snoozeTone =
    displayGroup === "已设稍后提醒"
      ? "bg-sky-700 text-white hover:bg-sky-800"
      : "bg-stone-100 text-stone-900 hover:bg-stone-200";

  return (
    <div className={`rounded-[28px] border p-5 shadow-[0_14px_34px_rgba(15,23,42,0.08)] ${cardTone}`}>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <MedicineAppearanceMark color={medicine?.color} shape={medicine?.shape} size="sm" />
            <h3 className="text-xl font-bold text-stone-900">{task.medicineName}</h3>
          </div>
          <p className="mt-2 text-base text-stone-600">
            {task.plannedTime} ｜ {task.dosage}
            {task.mealTiming ? ` ｜ ${task.mealTiming}` : ""}
          </p>
          {medicine?.shape || medicine?.color ? (
            <p className="mt-2 text-sm text-stone-500">外观：{formatMedicineAppearanceLabel(medicine?.shape, medicine?.color)}</p>
          ) : null}
          {medicine?.condition ? (
            <div className="mt-3">
              <ChronicConditionBadge condition={medicine.condition} />
            </div>
          ) : null}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <StatusBadge label={task.status} />
            <StatusBadge label={displayGroup} />
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <LargeButton className={actionTone} disabled={!task.canTake || isCompleted} onClick={onTake}>
            {actionLabel}
          </LargeButton>
          <LargeButton className={snoozeTone} variant="secondary" onClick={onSnooze}>
            稍后提醒
          </LargeButton>
        </div>
      </div>
    </div>
  );
}
