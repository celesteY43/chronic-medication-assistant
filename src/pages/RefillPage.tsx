import { useState } from "react";
import { useToast } from "../components/feedback/ToastProvider";
import { LargeButton } from "../components/common/LargeButton";
import { RefillCard } from "../components/refill/RefillCard";
import { getRefillAlerts, getRefillPacket } from "../lib/refill";
import { getSideEffectExportText } from "../lib/side-effects";
import { useAppStore } from "../store/app-store";

export function RefillPage() {
  const { state } = useAppStore();
  const { showSuccess } = useToast();
  const alerts = getRefillAlerts(state);
  const [selectedId, setSelectedId] = useState<string | null>(alerts[0]?.medicineId ?? null);

  const summary = {
    within3: alerts.filter((item) => item.remainingDays <= 3).length,
    within7: alerts.filter((item) => item.remainingDays <= 7).length,
    within14: alerts.length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-tight text-[#114b43]">慢病用药小管家</p>
          <h1 className="mt-2 text-[2.4rem] font-semibold tracking-tight text-stone-950">续方中心</h1>
          <p className="mt-2 max-w-2xl text-base leading-7 text-stone-500">根据库存和服药频率，提前准备复诊、续方或购药。</p>
        </div>
        <div className="w-full rounded-[28px] border border-stone-200 bg-white p-5 shadow-[0_18px_42px_rgba(15,23,42,0.10)] xl:w-[420px]">
          <h2 className="text-xl font-bold text-stone-900">资料导出</h2>
          <p className="mt-2 text-sm leading-6 text-stone-500">
            把续方资料和副作用记录整理成文字版，方便发给家属或医生。信息自动复制到剪贴板。
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <LargeButton
              className="px-4 py-2.5 text-base"
              disabled={!selectedId}
              onClick={async () => {
                if (!selectedId) {
                  return;
                }
                try {
                  await navigator.clipboard.writeText(getRefillPacket(state, selectedId));
                  showSuccess("已复制，可直接发给家属/医生");
                } catch {
                  window.alert("复制失败，请手动复制。");
                }
              }}
            >
              导出续方资料包
            </LargeButton>
            <LargeButton
              className="px-4 py-2.5 text-base"
              variant="secondary"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(getSideEffectExportText(state));
                  showSuccess("已复制，可直接发给家属/医生");
                } catch {
                  window.alert("复制失败，请手动复制。");
                }
              }}
            >
              导出副作用记录包
            </LargeButton>
          </div>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-[28px] border border-stone-200 bg-white p-5 shadow-[0_18px_42px_rgba(15,23,42,0.10)]">
          <p className="text-base font-semibold text-[#114b43]">即将用完</p>
          <p className="mt-3 text-3xl font-bold text-stone-900">{summary.within3} 种</p>
        </div>
        <div className="rounded-[28px] border border-stone-200 bg-white p-5 shadow-[0_18px_42px_rgba(15,23,42,0.10)]">
          <p className="text-base font-semibold text-[#114b43]">7 天内</p>
          <p className="mt-3 text-3xl font-bold text-stone-900">{summary.within7} 种</p>
        </div>
        <div className="rounded-[28px] border border-stone-200 bg-white p-5 shadow-[0_18px_42px_rgba(15,23,42,0.10)]">
          <p className="text-base font-semibold text-[#114b43]">14 天内</p>
          <p className="mt-3 text-3xl font-bold text-stone-900">{summary.within14} 种</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-[32px] border border-stone-200 bg-white p-6 shadow-[0_22px_52px_rgba(15,23,42,0.12)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-stone-900">续方提醒</h2>
              <p className="mt-2 text-base text-stone-500">优先处理快要吃完的药，点一下就能整理对应资料。</p>
            </div>
            <div className="min-w-[112px] rounded-2xl bg-stone-100 px-4 py-3 text-right">
              <p className="whitespace-nowrap text-sm font-semibold text-stone-500">待处理药品</p>
              <p className="mt-1 text-2xl font-bold text-stone-900">{alerts.length} 种</p>
            </div>
          </div>
          <div className="mt-5 space-y-4">
            {alerts.map((item) => (
              <RefillCard
                key={item.medicineId}
                {...item}
                onPrepare={() => setSelectedId(item.medicineId)}
              />
            ))}
          </div>
        </div>
        <div className="rounded-[32px] border border-stone-200 bg-white p-6 shadow-[0_22px_52px_rgba(15,23,42,0.12)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-stone-900">最近副作用记录</h2>
              <p className="mt-2 text-base text-stone-500">最近记录会集中显示在这里，方便回看变化。</p>
            </div>
            <div className="min-w-[112px] rounded-2xl bg-stone-100 px-4 py-3 text-right">
              <p className="whitespace-nowrap text-sm font-semibold text-stone-500">总记录数</p>
              <p className="mt-1 text-2xl font-bold text-stone-900">{state.sideEffectRecords.length} 条</p>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {state.sideEffectRecords.length > 0 ? state.sideEffectRecords.slice(0, 5).map((record) => {
              const medicine = state.medicines.find((item) => item.id === record.medicineId);
              return (
                <div className="rounded-[24px] bg-stone-50 p-4" key={record.id}>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-base font-semibold text-stone-900">{medicine?.name ?? "未找到药品"}</p>
                    <span className="rounded-full bg-[#114b43] px-3 py-1 text-sm font-semibold text-white">{record.feeling}</span>
                  </div>
                  <p className="mt-2 text-sm text-stone-500">{record.date} {record.time}</p>
                  <p className="mt-2 text-base text-stone-600">{record.note?.trim() || "未填写补充说明。"}</p>
                </div>
              );
            }) : (
              <div className="rounded-[24px] border border-dashed border-stone-300 p-5 text-base text-stone-500">
                还没有记录副作用或用药感受。
              </div>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
