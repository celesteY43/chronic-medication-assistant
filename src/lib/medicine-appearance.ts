export type MedicineShape =
  | "圆片"
  | "椭圆片"
  | "胶囊"
  | "长条片"
  | "滴丸"
  | "袋装"
  | "注射笔";

export type MedicineColor =
  | "白色"
  | "黄色"
  | "粉色"
  | "蓝色"
  | "绿色"
  | "橙色"
  | "红色"
  | "棕色";

export const MEDICINE_SHAPE_OPTIONS: Array<{ value: MedicineShape; label: MedicineShape }> = [
  { value: "圆片", label: "圆片" },
  { value: "椭圆片", label: "椭圆片" },
  { value: "胶囊", label: "胶囊" },
  { value: "长条片", label: "长条片" },
  { value: "滴丸", label: "滴丸" },
  { value: "袋装", label: "袋装" },
  { value: "注射笔", label: "注射笔" },
];

export const MEDICINE_COLOR_OPTIONS: Array<{ value: MedicineColor; label: MedicineColor; hex: string }> = [
  { value: "白色", label: "白色", hex: "#f5f5f4" },
  { value: "黄色", label: "黄色", hex: "#facc15" },
  { value: "粉色", label: "粉色", hex: "#f9a8d4" },
  { value: "蓝色", label: "蓝色", hex: "#60a5fa" },
  { value: "绿色", label: "绿色", hex: "#34d399" },
  { value: "橙色", label: "橙色", hex: "#fb923c" },
  { value: "红色", label: "红色", hex: "#f87171" },
  { value: "棕色", label: "棕色", hex: "#a16207" },
];

export function formatMedicineAppearanceLabel(shape?: MedicineShape, color?: MedicineColor) {
  if (shape && color) {
    return `${color}${shape}`;
  }
  if (shape) {
    return shape;
  }
  if (color) {
    return `${color}药物`;
  }
  return "";
}
