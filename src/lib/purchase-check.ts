import { calculateRemainingDays } from "./medication";
import type { AppState, Medicine } from "../types/domain";

export type PurchaseCheckStatus = "家中已有" | "可能相似" | "库存不足" | "未发现重复";

export interface PurchaseCheckResult {
  status: PurchaseCheckStatus;
  medicine?: Medicine;
  message: string;
}

export function checkPurchaseDuplicate(
  state: AppState,
  input: { name: string; genericName?: string; specification?: string },
): PurchaseCheckResult {
  const normalizedName = input.name.trim();
  const normalizedGenericName = input.genericName?.trim();
  const activeMedicines = state.medicines.filter((item) => item.active);

  const exactMatch = activeMedicines.find((item) => item.name === normalizedName);
  if (exactMatch) {
    const remainingDays = calculateRemainingDays(
      exactMatch.inventory.current,
      exactMatch.frequencyPerDay,
    );

    if (remainingDays <= 7) {
      return {
        status: "库存不足",
        medicine: exactMatch,
        message: `家中这个药快吃完了，还能吃约 ${remainingDays} 天，可以准备复诊续方或购药。`,
      };
    }

    return {
      status: "家中已有",
      medicine: exactMatch,
      message: `家中已有这个药，预计还能吃 ${remainingDays} 天。请确认是否仍需要购买。`,
    };
  }

  const similarMatch = activeMedicines.find((item) => {
    const hasNameRelation =
      item.name.includes(normalizedName) || normalizedName.includes(item.name);
    const hasGenericNameRelation =
      Boolean(normalizedGenericName) && item.genericName === normalizedGenericName;
    return hasNameRelation || hasGenericNameRelation;
  });

  if (similarMatch) {
    return {
      status: "可能相似",
      medicine: similarMatch,
      message: "这个药可能和家中已有药品相似，但规格可能不同。请仔细确认医生是否调整过剂量。",
    };
  }

  return {
    status: "未发现重复",
    message: "药箱中暂未发现同名药。购买前仍建议核对处方和药品规格。",
  };
}
