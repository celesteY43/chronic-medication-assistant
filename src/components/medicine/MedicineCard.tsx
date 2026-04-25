import { LargeButton } from "../common/LargeButton";
import { StatusBadge } from "../common/StatusBadge";
import type { Medicine } from "../../types/domain";
import { calculateRemainingDays, getInventoryAlertLevel } from "../../lib/medication";
import { MedicineAppearanceMark } from "./MedicineAppearanceMark";
import { ChronicConditionBadge } from "../common/ChronicConditionBadge";

interface MedicineCardProps {
  medicine: Medicine;
  onEdit: () => void;
  onAdjustInventory: () => void;
  onArchive: () => void;
  onDelete: () => void;
}

export function MedicineCard({
  medicine,
  onEdit,
  onAdjustInventory,
  onArchive,
  onDelete,
}: MedicineCardProps) {
  const remainingDays = calculateRemainingDays(medicine.inventory.current, medicine.frequencyPerDay);
  const level = getInventoryAlertLevel(remainingDays);

  return (
    <div className="rounded-[28px] border border-stone-200 bg-white p-4 shadow-[0_14px_34px_rgba(15,23,42,0.08)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-3">
            <MedicineAppearanceMark color={medicine.color} shape={medicine.shape} size="sm" />
            <div>
              <h3 className="text-lg font-bold text-stone-900">{medicine.name}</h3>
              {medicine.condition ? (
                <div className="mt-2">
                  <ChronicConditionBadge condition={medicine.condition} />
                </div>
              ) : null}
            </div>
          </div>
          {medicine.specification ? <p className="mt-3 text-sm text-stone-600">规格：{medicine.specification}</p> : null}
          <p className="mt-2 text-sm text-stone-600">
            {medicine.frequencyLabel}，每次 {medicine.dosage}
          </p>
          <p className="mt-1 text-sm text-stone-600">
            剩余 {medicine.inventory.current} {medicine.inventory.unit}，预计还能服用 {remainingDays} 天
          </p>
        </div>
        <StatusBadge label={level} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <LargeButton className="px-4 py-2.5 text-base" variant="secondary" onClick={onEdit}>
          编辑
        </LargeButton>
        <LargeButton className="px-4 py-2.5 text-base" variant="secondary" onClick={onAdjustInventory}>
          调整库存
        </LargeButton>
        <LargeButton className="px-4 py-2.5 text-base" variant="secondary" onClick={onArchive}>
          停用
        </LargeButton>
        <LargeButton className="px-4 py-2.5 text-base" variant="danger" onClick={onDelete}>
          删除
        </LargeButton>
      </div>
    </div>
  );
}
