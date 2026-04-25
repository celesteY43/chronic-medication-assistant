import { useState } from "react";
import { LargeButton } from "../components/common/LargeButton";
import { SelectChips } from "../components/form/SelectChips";
import { TextInput } from "../components/form/TextInput";
import { EntryFormLayout } from "../components/layout/EntryFormLayout";
import { useToast } from "../components/feedback/ToastProvider";
import { getCurrentTimeKey, getTodayDateKey } from "../lib/date";
import { SIDE_EFFECT_FEELINGS } from "../lib/side-effects";
import { useAppStore } from "../store/app-store";

export function SideEffectsPage() {
  const { state, addSideEffectRecord } = useAppStore();
  const { showSuccess } = useToast();
  const [sideEffectMedicineId, setSideEffectMedicineId] = useState<string>(state.medicines[0]?.id ?? "");
  const [feeling, setFeeling] = useState<string>("无明显不适");
  const [note, setNote] = useState("");
  const now = new Date();
  const todayKey = getTodayDateKey(now);
  const timeKey = getCurrentTimeKey(now);

  return (
    <EntryFormLayout
      aside={
        <>
          <div className="min-w-[132px] rounded-[28px] border border-stone-200 bg-white px-5 py-4 text-right shadow-[0_18px_42px_rgba(15,23,42,0.10)]">
            <p className="whitespace-nowrap text-sm font-semibold text-stone-500">自动记录时间</p>
            <p className="mt-2 text-lg font-bold text-stone-900">{todayKey} {timeKey}</p>
          </div>
          <div className="rounded-[28px] border border-dashed border-stone-300 bg-stone-50 p-5 text-base leading-7 text-stone-500">
            记录会自动带入当天时间。保存后可在续方中心的“最近副作用记录”里集中查看，也可通过续方中心右上角资料导出一键复制到剪贴板。
          </div>
        </>
      }
      description="单独记录今天的副作用和用药感受，方便后续复诊时查看。"
      title="记录副作用"
    >
      <div className="grid gap-4">
        <label className="block">
          <span className="mb-2 block text-base font-semibold text-stone-700">关联药品</span>
          <select
            className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-lg outline-none transition focus:border-[#114b43]"
            onChange={(event) => setSideEffectMedicineId(event.target.value)}
            value={sideEffectMedicineId}
          >
            {state.medicines.filter((item) => item.active).map((medicine) => (
              <option key={medicine.id} value={medicine.id}>
                {medicine.name}
              </option>
            ))}
          </select>
        </label>
        <SelectChips
          label="选择副作用"
          onChange={setFeeling}
          options={[...SIDE_EFFECT_FEELINGS]}
          value={feeling}
        />
        <TextInput
          label="补充说明"
          onChange={setNote}
          placeholder="例如：饭后半小时有点胃胀，休息后缓解。"
          value={note}
        />
        <LargeButton
          className="sm:w-fit"
          onClick={() => {
            if (!sideEffectMedicineId) {
              return;
            }
            addSideEffectRecord({
              medicineId: sideEffectMedicineId,
              feeling,
              note,
            });
            setFeeling("无明显不适");
            setNote("");
            showSuccess();
          }}
        >
          保存副作用记录
        </LargeButton>
      </div>
    </EntryFormLayout>
  );
}
