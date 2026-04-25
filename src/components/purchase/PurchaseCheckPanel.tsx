import { LargeButton } from "../common/LargeButton";
import { StatusBadge } from "../common/StatusBadge";
import type { PurchaseCheckResult } from "../../lib/purchase-check";

interface PurchaseCheckPanelProps {
  result?: PurchaseCheckResult;
}

export function PurchaseCheckPanel({ result }: PurchaseCheckPanelProps) {
  if (!result) {
    return null;
  }

  return (
    <div className="rounded-[28px] border border-stone-200 bg-white p-5 shadow-[0_18px_42px_rgba(15,23,42,0.10)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-stone-900">检查结果</h3>
          <p className="mt-3 text-base text-stone-700">{result.message}</p>
        </div>
        <StatusBadge label={result.status} />
      </div>
      {result.medicine ? (
        <div className="mt-4 text-base leading-7 text-stone-600">
          <p>家中药品：{result.medicine.name}</p>
          <p>
            当前库存：{result.medicine.inventory.current} {result.medicine.inventory.unit}
          </p>
        </div>
      ) : null}
    </div>
  );
}
