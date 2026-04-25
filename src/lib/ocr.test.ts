import { simulateMedicineRecognition } from "./ocr";

test("根据中文文件名模拟识别药品名称和规格", () => {
  const result = simulateMedicineRecognition("二甲双胍片_0.5g*20片.jpg");

  expect(result.name).toBe("二甲双胍片");
  expect(result.specification).toContain("0.5g");
  expect(result.message).toContain("已为你识别出部分信息");
});

test("无法识别时返回待确认文案", () => {
  const result = simulateMedicineRecognition("upload-001.png");

  expect(result.name).toBe("");
  expect(result.specification).toBe("待确认");
});
