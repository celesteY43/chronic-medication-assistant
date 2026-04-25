import {
  MEDICINE_COLOR_OPTIONS,
  MEDICINE_SHAPE_OPTIONS,
  formatMedicineAppearanceLabel,
} from "./medicine-appearance";

test("默认药物形态选项覆盖常见服药场景", () => {
  expect(MEDICINE_SHAPE_OPTIONS.map((item) => item.label)).toEqual([
    "圆片",
    "椭圆片",
    "胶囊",
    "长条片",
    "滴丸",
    "袋装",
    "注射笔",
  ]);
});

test("默认药物颜色选项包含常见辨识颜色", () => {
  expect(MEDICINE_COLOR_OPTIONS.map((item) => item.label)).toEqual([
    "白色",
    "黄色",
    "粉色",
    "蓝色",
    "绿色",
    "橙色",
    "红色",
    "棕色",
  ]);
});

test("药物外观文案会组合形态和颜色", () => {
  expect(formatMedicineAppearanceLabel("圆片", "白色")).toBe("白色圆片");
  expect(formatMedicineAppearanceLabel("胶囊", undefined)).toBe("胶囊");
  expect(formatMedicineAppearanceLabel(undefined, "蓝色")).toBe("蓝色药物");
});
