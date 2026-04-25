import { normalizeDraftTimes } from "./medicine-form";

test("每天次数增加后会自动补齐默认时间点", () => {
  expect(normalizeDraftTimes(["08:00"], 3)).toEqual(["08:00", "12:00", "18:00"]);
});

test("每天次数减少后会截断多余时间点", () => {
  expect(normalizeDraftTimes(["08:00", "12:00", "18:00"], 2)).toEqual(["08:00", "12:00"]);
});
