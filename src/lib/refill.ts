import { calculateRemainingDays } from "./medication";
import type { AppState } from "../types/domain";

export function getRefillAlerts(state: AppState) {
  return state.medicines
    .filter((item) => item.active)
    .map((medicine) => {
      const remainingDays = calculateRemainingDays(
        medicine.inventory.current,
        medicine.frequencyPerDay,
      );

      let level = "关注";
      if (remainingDays <= 3) {
        level = "即将用完";
      } else if (remainingDays <= 7) {
        level = "紧急";
      }

      return {
        medicineId: medicine.id,
        medicineName: medicine.name,
        condition: medicine.condition,
        remainingDays,
        current: medicine.inventory.current,
        unit: medicine.inventory.unit,
        dosage: medicine.dosage,
        frequencyLabel: medicine.frequencyLabel,
        level,
      };
    })
    .filter((item) => item.remainingDays <= 14)
    .sort((left, right) => left.remainingDays - right.remainingDays);
}

export function getRefillPacket(state: AppState, medicineId: string): string {
  const medicine = state.medicines.find((item) => item.id === medicineId);
  if (!medicine) {
    return "暂未找到药品信息。";
  }

  const recentRecords = state.doseRecords
    .filter((item) => item.medicineId === medicineId)
    .slice(-7)
    .map((item) => `${item.date} ${item.plannedTime} 已记录服用`)
    .join("\n");

  const latestPrescription = state.prescriptionRecords
    .filter((item) => item.medicineIds.includes(medicineId))
    .sort((left, right) => (right.prescriptionDate ?? right.date).localeCompare(left.prescriptionDate ?? left.date))[0];

  return [
    `药品名称：${medicine.name}`,
    `当前用法：${medicine.frequencyLabel}，每次 ${medicine.dosage}`,
    `当前库存：${medicine.inventory.current} ${medicine.inventory.unit}`,
    `慢病类型：${medicine.condition ?? "未填写"}`,
    `近 7 天服药情况：${recentRecords || "近 7 天暂无记录"}`,
    `上次处方记录：${latestPrescription ? `${latestPrescription.title}（开药时间：${latestPrescription.prescriptionDate ?? latestPrescription.date}）` : "暂无"}`,
    `备注：整理续方资料时请同时核对线下处方。`,
  ].join("\n");
}
