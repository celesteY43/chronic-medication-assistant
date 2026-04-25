import { StatusBadge } from "../common/StatusBadge";
import { ChronicConditionBadge } from "../common/ChronicConditionBadge";

interface InventoryAlertCardProps {
  medicineName: string;
  current: number;
  unit: string;
  remainingDays: number;
  level: string;
  condition?: string;
}

export function InventoryAlertCard({
  medicineName,
  current,
  unit,
  remainingDays,
  level,
  condition,
}: InventoryAlertCardProps) {
  return (
    <div className="rounded-[28px] border border-stone-200 bg-white p-5 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-stone-900">{medicineName}</h3>
          {condition ? (
            <div className="mt-3">
              <ChronicConditionBadge condition={condition} />
            </div>
          ) : null}
          <p className="mt-2 text-base text-stone-600">
            剩余 {current} {unit}，预计还能服用 {remainingDays} 天
          </p>
        </div>
        <StatusBadge label={level} />
      </div>
    </div>
  );
}
