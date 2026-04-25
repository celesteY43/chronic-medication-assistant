export interface RecognitionResult {
  name: string;
  genericName: string;
  specification: string;
  message: string;
}

const knownMedicines = [
  { keyword: "二甲双胍", name: "二甲双胍片", genericName: "盐酸二甲双胍", specificationHint: "0.5g*20片" },
  { keyword: "氨氯地平", name: "苯磺酸氨氯地平片", genericName: "苯磺酸氨氯地平", specificationHint: "5mg*14片" },
  { keyword: "阿托伐他汀", name: "阿托伐他汀钙片", genericName: "阿托伐他汀钙", specificationHint: "10mg*7片" },
  { keyword: "阿司匹林", name: "阿司匹林肠溶片", genericName: "阿司匹林", specificationHint: "100mg*30片" },
];

export function simulateMedicineRecognition(fileName: string): RecognitionResult {
  const matched = knownMedicines.find((item) => fileName.includes(item.keyword));
  const specificationMatch = fileName.match(/(\d+(?:\.\d+)?\s?(?:mg|g|ml)[^_.]*)/i);

  if (!matched) {
    return {
      name: "",
      genericName: "",
      specification: "待确认",
      message: "已为你识别出部分信息，请核对后保存。暂未准确识别药品名称，可手动补充。",
    };
  }

  return {
    name: matched.name,
    genericName: matched.genericName,
    specification: specificationMatch?.[1] ?? matched.specificationHint,
    message: "已为你识别出部分信息，请核对后保存。",
  };
}
