import type { AppState } from "../types/domain";

export const SIDE_EFFECT_FEELINGS = [
  "无明显不适",
  "头晕",
  "恶心",
  "胃部不适",
  "乏力",
  "口干",
  "心慌",
  "睡不好",
  "其他",
] as const;

export function getSideEffectExportText(state: AppState) {
  if (state.sideEffectRecords.length === 0) {
    return "暂无副作用或用药感受记录。";
  }

  return state.sideEffectRecords
    .map((record) => {
      const medicine = state.medicines.find((item) => item.id === record.medicineId);
      return [
        `日期时间：${record.date} ${record.time}`,
        `药品：${medicine?.name ?? "未找到药品"}`,
        `感受：${record.feeling}`,
        `备注：${record.note?.trim() || "无"}`,
      ].join("\n");
    })
    .join("\n\n");
}
