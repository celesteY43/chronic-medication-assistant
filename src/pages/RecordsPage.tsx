import { useState } from "react";
import { LargeButton } from "../components/common/LargeButton";
import { useToast } from "../components/feedback/ToastProvider";
import { PageHeader } from "../components/layout/PageHeader";
import { PrescriptionRecordCard } from "../components/records/PrescriptionRecordCard";
import { SelectChips } from "../components/form/SelectChips";
import { TextInput } from "../components/form/TextInput";
import { buildCalendarDays, groupRecordsByDate } from "../lib/records-calendar";
import { useAppStore } from "../store/app-store";
import type { RecordType } from "../types/domain";

export function RecordsPage() {
  const { state, addPrescriptionRecord, updatePrescriptionRecord } = useAppStore();
  const { showSuccess } = useToast();
  const [type, setType] = useState<RecordType>("处方");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [image, setImage] = useState<string>("");
  const [editingRecordId, setEditingRecordId] = useState<string | null>(null);
  const today = new Date();
  const todayKey = today.toISOString().slice(0, 10);
  const [prescriptionDate, setPrescriptionDate] = useState(todayKey);
  const [linkedMedicineIds, setLinkedMedicineIds] = useState<string[]>([]);
  const [consultDate, setConsultDate] = useState(todayKey);
  const [month, setMonth] = useState(() => today.getMonth() + 1);
  const [year] = useState(() => today.getFullYear());
  const groups = groupRecordsByDate(state.prescriptionRecords);
  const calendarDays = buildCalendarDays(year, month);
  const [selectedDate, setSelectedDate] = useState<string>(state.prescriptionRecords[0]?.date ?? todayKey);
  const selectedRecords = groups[selectedDate] ?? [];

  const resetForm = () => {
    setType("处方");
    setTitle("");
    setNote("");
    setImage("");
    setConsultDate(todayKey);
    setPrescriptionDate(todayKey);
    setLinkedMedicineIds([]);
    setEditingRecordId(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader description="保存线上复诊处方、问诊截图和备注，后面查看更方便。" title="处方与记录" />

      <div className="grid gap-4 rounded-[28px] bg-stone-50 p-5">
        <SelectChips
          label="记录类型"
          onChange={(value) => setType(value as RecordType)}
          options={["处方", "问诊", "检查", "其他"]}
          value={type}
        />
        <TextInput label="标题" onChange={setTitle} value={title} />
        <TextInput label="备注" onChange={setNote} value={note} />
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-base font-semibold text-stone-700">开药时间</span>
            <input
              className="w-full rounded-2xl border border-stone-300 px-4 py-3 text-lg outline-none transition focus:border-[#114b43]"
              onChange={(event) => setPrescriptionDate(event.target.value)}
              type="date"
              value={prescriptionDate}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-base font-semibold text-stone-700">关联药品</span>
            <select
              className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-lg outline-none transition focus:border-[#114b43]"
              onChange={(event) => {
                const value = event.target.value;
                if (!value) {
                  return;
                }
                setLinkedMedicineIds((current) => (current.includes(value) ? current : [...current, value]));
              }}
              value=""
            >
              <option value="">选择本次开到的药品</option>
              {state.medicines.filter((item) => item.active).map((medicine) => (
                <option key={medicine.id} value={medicine.id}>
                  {medicine.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        {linkedMedicineIds.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {linkedMedicineIds.map((medicineId) => {
              const medicine = state.medicines.find((item) => item.id === medicineId);
              return (
                <button
                  className="rounded-full bg-stone-100 px-3 py-1.5 text-sm font-medium text-stone-700"
                  key={medicineId}
                  onClick={() => setLinkedMedicineIds((current) => current.filter((item) => item !== medicineId))}
                  type="button"
                >
                  {medicine?.name ?? "未找到药品"} ×
                </button>
              );
            })}
          </div>
        ) : null}
        <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
          <label className="block">
            <span className="mb-2 block text-base font-semibold text-stone-700">本次问诊时间</span>
            <input
              className="w-full rounded-2xl border border-stone-300 px-4 py-3 text-lg outline-none transition focus:border-[#114b43]"
              onChange={(event) => setConsultDate(event.target.value)}
              type="date"
              value={consultDate}
            />
          </label>
          <LargeButton
            className="sm:mb-[2px]"
            type="button"
            variant="secondary"
            onClick={() => {
              setConsultDate(todayKey);
              setSelectedDate(todayKey);
              setMonth(today.getMonth() + 1);
            }}
          >
            选择今日日期
          </LargeButton>
        </div>
        <label className="block">
          <span className="mb-2 block text-base font-semibold text-stone-700">上传图片</span>
          <input
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) {
                return;
              }
              const reader = new FileReader();
              reader.onload = () => setImage(String(reader.result));
              reader.readAsDataURL(file);
            }}
            type="file"
          />
        </label>
        <LargeButton
          onClick={() => {
            const draft = {
              type,
              date: consultDate || todayKey,
              prescriptionDate: prescriptionDate || todayKey,
              title,
              medicineIds: linkedMedicineIds,
              image,
              note,
              lastConsultDate: consultDate || todayKey,
            };

            if (editingRecordId) {
              updatePrescriptionRecord(editingRecordId, draft);
            } else {
              addPrescriptionRecord(draft);
            }
            showSuccess();
            resetForm();
          }}
        >
          {editingRecordId ? "保存修改" : "保存记录"}
        </LargeButton>
        {editingRecordId ? (
          <LargeButton variant="secondary" onClick={resetForm}>
            取消修改
          </LargeButton>
        ) : null}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[28px] border border-stone-200 p-5">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-2xl font-bold text-stone-900">问诊日历</h3>
            <div className="flex items-center gap-2">
              <LargeButton
                type="button"
                variant="secondary"
                onClick={() => {
                  setSelectedDate(todayKey);
                  setMonth(today.getMonth() + 1);
                }}
              >
                跳转今日
              </LargeButton>
              <select
                className="rounded-2xl border border-stone-300 px-4 py-2 text-base"
                onChange={(event) => setMonth(Number(event.target.value))}
                value={month}
              >
                {Array.from({ length: 12 }, (_, index) => index + 1).map((value) => (
                  <option key={value} value={value}>
                    {value} 月
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-2 text-center text-sm font-semibold text-stone-500">
            {["一", "二", "三", "四", "五", "六", "日"].map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-7 gap-2">
            {calendarDays.map((day) => {
              const hasRecord = Boolean(groups[day.dateKey]?.length);
              const selected = selectedDate === day.dateKey;
              return (
                <button
                  className={`min-h-20 rounded-2xl border px-2 py-3 text-left ${selected ? "border-emerald-500 bg-emerald-50" : "border-stone-200"} ${day.inCurrentMonth ? "text-stone-900" : "text-stone-400"}`}
                  key={day.dateKey}
                  onClick={() => setSelectedDate(day.dateKey)}
                  type="button"
                >
                  <span className="text-sm font-semibold">{day.dayNumber}</span>
                  {hasRecord ? <span className="mt-3 block h-2 w-2 rounded-full bg-emerald-500" /> : null}
                </button>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          <div className="rounded-[28px] bg-stone-50 p-5">
            <h3 className="text-2xl font-bold text-stone-900">{selectedDate} 的记录</h3>
            <p className="mt-2 text-base text-stone-600">点左侧日历中的日期，就能查看当天处方或问诊记录。</p>
          </div>
          {selectedRecords.length > 0 ? selectedRecords.map((record) => (
            <PrescriptionRecordCard
              key={record.id}
              record={record}
              onEdit={() => {
                setEditingRecordId(record.id);
                setType(record.type);
                setTitle(record.title);
                setNote(record.note);
                setImage(record.image ?? "");
                setConsultDate(record.lastConsultDate ?? record.date);
                setPrescriptionDate(record.prescriptionDate ?? record.date);
                setLinkedMedicineIds(record.medicineIds);
              }}
            />
          )) : (
            <div className="rounded-[28px] border border-dashed border-stone-300 p-6 text-base text-stone-500">
              这一天还没有记录。
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
