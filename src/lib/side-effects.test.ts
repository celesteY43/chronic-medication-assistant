import { createDemoState } from "./demo-data";
import { getSideEffectExportText } from "./side-effects";

test("副作用记录可以导出为文字版本", () => {
  const text = getSideEffectExportText(createDemoState());

  expect(text).toContain("药品：二甲双胍片");
  expect(text).toContain("感受：胃部不适");
});
