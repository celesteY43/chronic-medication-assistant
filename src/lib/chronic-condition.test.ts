import { getConditionCategory } from "./chronic-condition";

test("慢病类型会映射到对应图标类别", () => {
  expect(getConditionCategory("高血压")).toBe("cardio");
  expect(getConditionCategory("糖尿病")).toBe("diabetes");
  expect(getConditionCategory("高血脂")).toBe("lipid");
  expect(getConditionCategory("其他慢病")).toBe("other");
});
