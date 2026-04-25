import { LargeButton } from "../common/LargeButton";
import type { PrescriptionRecord } from "../../types/domain";

interface PrescriptionRecordCardProps {
  record: PrescriptionRecord;
  onEdit: () => void;
}

export function PrescriptionRecordCard({ record, onEdit }: PrescriptionRecordCardProps) {
  return (
    <div className="rounded-[28px] border border-stone-200 bg-white p-5 shadow-[0_18px_42px_rgba(15,23,42,0.10)]">
      <p className="text-sm font-semibold text-[#114b43]">{record.type}</p>
      <h3 className="mt-2 text-xl font-bold text-stone-900">{record.title}</h3>
      <p className="mt-2 text-base text-stone-600">{record.date}</p>
      {record.prescriptionDate ? <p className="mt-2 text-base text-stone-600">开药时间：{record.prescriptionDate}</p> : null}
      {record.lastConsultDate ? <p className="mt-2 text-base text-stone-600">本次问诊：{record.lastConsultDate}</p> : null}
      {record.medicineIds.length > 0 ? <p className="mt-2 text-base text-stone-600">已关联药品：{record.medicineIds.length} 种</p> : null}
      <p className="mt-3 text-base text-stone-700">{record.note}</p>
      {record.image ? (
        <img
          alt={record.title}
          className="mt-4 h-40 w-full rounded-2xl object-cover"
          src={record.image}
        />
      ) : null}
      <LargeButton className="mt-5 sm:w-fit" variant="secondary" onClick={onEdit}>
        修改记录
      </LargeButton>
    </div>
  );
}
