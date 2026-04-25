import { LargeButton } from "../common/LargeButton";

interface SideEffectExportCardProps {
  onCopy: () => void;
}

export function SideEffectExportCard({ onCopy }: SideEffectExportCardProps) {
  return (
    <div className="rounded-[28px] border border-stone-200 bg-white p-5 shadow-[0_22px_50px_rgba(15,23,42,0.12)]">
      <h3 className="text-2xl font-bold text-stone-900">副作用记录文字版</h3>
      <p className="mt-3 text-base leading-7 text-stone-600">把已记录的副作用时间、关联药品和备注整理成文字版，一键导出。</p>
      <LargeButton className="mt-5" onClick={onCopy}>
        导出副作用文字版
      </LargeButton>
    </div>
  );
}
