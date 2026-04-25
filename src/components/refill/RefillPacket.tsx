import { LargeButton } from "../common/LargeButton";

interface RefillPacketProps {
  onCopy: () => void;
}

export function RefillPacket({ onCopy }: RefillPacketProps) {
  return (
    <div className="rounded-[28px] border border-stone-200 bg-white p-5 shadow-[0_22px_50px_rgba(15,23,42,0.12)]">
      <h3 className="text-2xl font-bold text-stone-900">续方资料包</h3>
      <p className="mt-3 text-base leading-7 text-stone-600">整理当前药品的库存、用法和最近服药记录，一键导出成文字版。</p>
      <LargeButton className="mt-5" onClick={onCopy}>
        导出续方文字版
      </LargeButton>
    </div>
  );
}
