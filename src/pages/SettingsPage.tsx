import { useToast } from "../components/feedback/ToastProvider";
import { PageHeader } from "../components/layout/PageHeader";
import { FamilySharePanel } from "../components/share/FamilySharePanel";
import { NumberInput } from "../components/form/NumberInput";
import { TextInput } from "../components/form/TextInput";
import { getFamilySharePreview } from "../lib/share";
import { useAppStore } from "../store/app-store";

export function SettingsPage() {
  const { state, resetDemoData, updateProfile } = useAppStore();
  const { showSuccess } = useToast();
  const preview = getFamilySharePreview(state);

  return (
    <div className="space-y-6">
      <PageHeader description="维护基础资料、提醒偏好，以及家属查看入口。" title="设置" />

      <div className="grid gap-4 rounded-[32px] border border-stone-200 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
        <TextInput
          label="昵称"
          onChange={(value) => updateProfile({ nickname: value })}
          value={state.profile.nickname}
        />
        <TextInput
          label="年龄段"
          onChange={(value) => updateProfile({ ageGroup: value })}
          value={state.profile.ageGroup ?? ""}
        />
        <NumberInput
          label="低库存提醒阈值（天）"
          min={3}
          onChange={(value) => updateProfile({ lowInventoryThresholdDays: value })}
          value={state.profile.lowInventoryThresholdDays}
        />
      </div>

      <FamilySharePanel
        link={state.familyShare.link}
        refillWarnings={preview.refillWarnings}
        todaySummary={preview.todaySummary}
      />

      <div className="rounded-[32px] border border-stone-200 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
        <h3 className="text-[1.7rem] font-semibold tracking-tight text-stone-950">数据管理</h3>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            className="rounded-full border border-stone-300 bg-white px-3.5 py-2 text-[13px] font-semibold tracking-tight text-stone-700 transition hover:bg-stone-50"
            onClick={() => {
              resetDemoData();
              showSuccess();
            }}
          >
            恢复示例数据
          </button>
          <button
            className="rounded-full border border-rose-200 bg-rose-50 px-3.5 py-2 text-[13px] font-semibold tracking-tight text-rose-700 transition hover:bg-rose-100"
            onClick={() => {
              if (window.confirm("确定清空当前本地数据吗？")) {
                window.localStorage.clear();
                window.location.reload();
              }
            }}
          >
            清空本地数据
          </button>
        </div>
      </div>
    </div>
  );
}
