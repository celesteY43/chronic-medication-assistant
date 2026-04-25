import { useMemo, useState } from "react";
import { NumberInput } from "../form/NumberInput";
import { SelectChips } from "../form/SelectChips";
import { TextInput } from "../form/TextInput";
import { TimePicker } from "../form/TimePicker";
import { LargeButton } from "../common/LargeButton";
import type { MedicineDraft } from "../../store/app-store";
import { simulateMedicineRecognition, type RecognitionResult } from "../../lib/ocr";
import {
  MEDICINE_COLOR_OPTIONS,
  MEDICINE_SHAPE_OPTIONS,
  formatMedicineAppearanceLabel,
  type MedicineColor,
  type MedicineShape,
} from "../../lib/medicine-appearance";
import { normalizeDraftTimes } from "../../lib/medicine-form";
import { MedicineAppearanceMark } from "./MedicineAppearanceMark";
import { ChronicConditionBadge } from "../common/ChronicConditionBadge";

interface MedicineFormWizardProps {
  initialValue: MedicineDraft;
  onSubmit: (draft: MedicineDraft) => void;
}

const steps = ["这个药叫什么", "每次怎么吃", "什么时候提醒", "家里还剩多少", "确认信息"];

export function MedicineFormWizard({ initialValue, onSubmit }: MedicineFormWizardProps) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<MedicineDraft>(() => ({
    ...initialValue,
    times: normalizeDraftTimes(initialValue.times, initialValue.frequencyPerDay),
  }));
  const [recognition, setRecognition] = useState<RecognitionResult | null>(null);

  const canContinue = useMemo(() => {
    if (step === 0) {
      return Boolean(draft.name.trim());
    }
    if (step === 1) {
      return Boolean(draft.dosage.trim()) && draft.frequencyPerDay > 0;
    }
    if (step === 2) {
      return draft.times.length === draft.frequencyPerDay && draft.times.every((item) => Boolean(item));
    }
    if (step === 3) {
      return draft.inventoryCurrent >= 0 && Boolean(draft.unit.trim());
    }
    return true;
  }, [draft, step]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {steps.map((item, index) => (
          <span
            className={`rounded-full px-3 py-2 text-sm font-semibold ${index === step ? "bg-emerald-600 text-white" : "bg-stone-100 text-stone-500"}`}
            key={item}
          >
            第 {index + 1} 步
          </span>
        ))}
      </div>

      {step === 0 ? (
        <div className="grid gap-4">
          <label className="block">
            <span className="mb-2 block text-base font-semibold text-stone-700">拍照或上传药盒图片</span>
            <input
              accept="image/*"
              capture="environment"
              className="block w-full text-base"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) {
                  return;
                }
                const reader = new FileReader();
                reader.onload = () =>
                  setDraft((current) => ({
                    ...current,
                    image: String(reader.result),
                  }));
                reader.readAsDataURL(file);

                const result = simulateMedicineRecognition(file.name);
                setRecognition(result);
                setDraft((current) => ({
                  ...current,
                  name: result.name || current.name,
                  genericName: result.genericName || current.genericName,
                  specification: result.specification === "待确认" ? current.specification : result.specification,
                }));
              }}
              type="file"
            />
          </label>
          {draft.image ? (
            <div className="rounded-[28px] border border-stone-200 p-4">
              <img alt="药盒预览" className="h-40 w-full rounded-2xl object-cover" src={draft.image} />
            </div>
          ) : null}
          {recognition ? (
            <div className="rounded-[28px] border border-stone-200 bg-stone-50 p-5 text-base text-stone-700">
              <p className="font-semibold">模拟识别结果</p>
              <p className="mt-2">{recognition.message}</p>
              <p className="mt-3">药品名称：{recognition.name || "待确认"}</p>
              <p>通用名：{recognition.genericName || "待确认"}</p>
              <p>规格：{recognition.specification}</p>
            </div>
          ) : null}
          <TextInput
            label="药品名称"
            onChange={(value) => setDraft((current) => ({ ...current, name: value }))}
            placeholder="请填写药盒上最大的药品名称"
            value={draft.name}
          />
          <TextInput
            label="通用名"
            onChange={(value) => setDraft((current) => ({ ...current, genericName: value }))}
            value={draft.genericName ?? ""}
          />
          <TextInput
            label="规格"
            onChange={(value) => setDraft((current) => ({ ...current, specification: value }))}
            value={draft.specification ?? ""}
          />
          <TextInput
            label="慢病类型"
            onChange={(value) => setDraft((current) => ({ ...current, condition: value }))}
            value={draft.condition ?? ""}
          />
          <div className="space-y-3">
            <p className="text-base font-semibold text-stone-700">药物形态（可选）</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {MEDICINE_SHAPE_OPTIONS.map((option) => {
                const selected = draft.shape === option.value;
                return (
                  <button
                    className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition ${selected ? "border-stone-300 bg-stone-100 shadow-sm" : "border-stone-200 bg-white hover:bg-stone-50"}`}
                    key={option.value}
                    onClick={() =>
                      setDraft((current) => ({
                        ...current,
                        shape: current.shape === option.value ? undefined : (option.value as MedicineShape),
                      }))
                    }
                    type="button"
                  >
                    <MedicineAppearanceMark color={draft.color} shape={option.value} />
                    <span className="text-base font-semibold text-stone-700">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="space-y-3">
            <p className="text-base font-semibold text-stone-700">药物颜色（可选）</p>
            <div className="grid gap-3 sm:grid-cols-4">
              {MEDICINE_COLOR_OPTIONS.map((option) => {
                const selected = draft.color === option.value;
                return (
                  <button
                    className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition ${selected ? "border-stone-300 bg-stone-100 shadow-sm" : "border-stone-200 bg-white hover:bg-stone-50"}`}
                    key={option.value}
                    onClick={() =>
                      setDraft((current) => ({
                        ...current,
                        color: current.color === option.value ? undefined : (option.value as MedicineColor),
                      }))
                    }
                    type="button"
                  >
                    <span
                      className="h-7 w-7 rounded-full border border-stone-300 shadow-inner"
                      style={{ backgroundColor: option.hex }}
                    />
                    <span className="text-base font-semibold text-stone-700">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          {draft.shape || draft.color ? (
            <div className="rounded-[28px] border border-stone-200 bg-stone-50 p-4 text-base text-stone-700">
              当前外观标记：{formatMedicineAppearanceLabel(draft.shape, draft.color)}
            </div>
          ) : null}
          {draft.condition ? (
            <div className="rounded-[28px] border border-stone-200 bg-stone-50 p-4">
              <p className="text-sm font-semibold text-stone-500">慢病标签预览</p>
              <div className="mt-3">
                <ChronicConditionBadge condition={draft.condition} />
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {step === 1 ? (
        <div className="grid gap-4">
          <TextInput
            label="每次剂量"
            onChange={(value) => setDraft((current) => ({ ...current, dosage: value }))}
            value={draft.dosage}
          />
          <NumberInput
            label="每天次数"
            min={1}
            onChange={(value) =>
              setDraft((current) => ({
                ...current,
                frequencyPerDay: value,
                times: normalizeDraftTimes(current.times, value),
              }))
            }
            value={draft.frequencyPerDay}
          />
          <SelectChips
            label="饭前 / 饭后"
            onChange={(value) => setDraft((current) => ({ ...current, mealTiming: value }))}
            options={["饭前", "饭后", "不限"]}
            value={draft.mealTiming}
          />
        </div>
      ) : null}

      {step === 2 ? (
        <div className="grid gap-4">
          <div className="rounded-[24px] bg-stone-50 p-4 text-sm leading-6 text-stone-500">
            每天 {draft.frequencyPerDay} 次，就需要设置 {draft.frequencyPerDay} 个提醒时间。
          </div>
          <TimePicker
            label="服药时间"
            onChange={(values) => setDraft((current) => ({ ...current, times: values }))}
            values={draft.times}
          />
        </div>
      ) : null}

      {step === 3 ? (
        <div className="grid gap-4">
          <NumberInput
            label="当前剩余数量"
            onChange={(value) => setDraft((current) => ({ ...current, inventoryCurrent: value }))}
            value={draft.inventoryCurrent}
          />
          <TextInput
            label="药品单位"
            onChange={(value) => setDraft((current) => ({ ...current, unit: value }))}
            value={draft.unit}
          />
        </div>
      ) : null}

      {step === 4 ? (
        <div className="rounded-[28px] bg-stone-50 p-5 text-base leading-8 text-stone-700">
          <p>药品名称：{draft.name}</p>
          <p>规格：{draft.specification || "待确认"}</p>
          <p>药物外观：{formatMedicineAppearanceLabel(draft.shape, draft.color) || "未设置"}</p>
          <p>每次剂量：{draft.dosage}</p>
          <p>每日次数：每日 {draft.frequencyPerDay} 次</p>
          <p>提醒时间：{draft.times.join("、")}</p>
          <p>剩余数量：{draft.inventoryCurrent} {draft.unit}</p>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row">
        {step > 0 ? (
          <LargeButton fullWidth variant="secondary" onClick={() => setStep((current) => current - 1)}>
            返回修改
          </LargeButton>
        ) : null}
        {step < steps.length - 1 ? (
          <LargeButton disabled={!canContinue} fullWidth onClick={() => setStep((current) => current + 1)}>
            下一步
          </LargeButton>
        ) : (
          <LargeButton fullWidth onClick={() => onSubmit(draft)}>
            保存药品
          </LargeButton>
        )}
      </div>
    </div>
  );
}
