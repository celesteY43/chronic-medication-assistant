import { Link } from "react-router-dom";
import { AlertBanner } from "../components/common/AlertBanner";
import { LargeButton } from "../components/common/LargeButton";
import { useToast } from "../components/feedback/ToastProvider";
import { InventoryAlertCard } from "../components/home/InventoryAlertCard";
import { SummaryCard } from "../components/home/SummaryCard";
import { formatMedicineAppearanceLabel } from "../lib/medicine-appearance";
import { getTaskActionLabel } from "../lib/medication";
import { useAppStore } from "../store/app-store";
import { selectInventoryAlerts, selectTodaySummary, selectTodayTasks } from "../store/selectors";
import { MedicineAppearanceMark } from "../components/medicine/MedicineAppearanceMark";
import { ChronicConditionBadge } from "../components/common/ChronicConditionBadge";

export function HomePage() {
  const { state, markDoseTaken, snoozeDose } = useAppStore();
  const { showSuccess } = useToast();
  const now = new Date();
  const currentDate = now.toLocaleDateString("zh-CN", { month: "long", day: "numeric", weekday: "long" });
  const currentTime = now.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false });
  const summary = selectTodaySummary(state);
  const tasks = selectTodayTasks(state).filter((task) => task.status !== "已服用" && task.status !== "补记");
  const alerts = selectInventoryAlerts(state);
  const nextTask = tasks[0];
  const reminderMessage =
    nextTask
      ? `${nextTask.plannedTime} 要记得服用 ${nextTask.medicineName}`
      : alerts[0]
        ? `${alerts[0].medicineName} 还剩 ${alerts[0].remainingDays} 天，建议提前准备续方或购药。`
        : "今天的服药任务已经完成，继续保持。";
  const urgentMessage =
    alerts[0]
      ? `${alerts[0].medicineName} 还剩 ${alerts[0].remainingDays} 天，建议提前准备续方或购药。`
      : tasks[0]
        ? `现在还有 ${tasks.length} 次待服药，请按时完成今天的用药。`
        : "今天的服药任务已经完成，继续保持。";

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
        <section className="rounded-[36px] border border-stone-200 bg-white p-6 text-stone-900 shadow-[0_24px_60px_rgba(15,23,42,0.08)] lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex rounded-full bg-stone-100 px-4 py-2 text-sm font-semibold tracking-[0.18em] text-stone-700">慢病用药小管家</p>
            <div className="rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white">
              今日已完成 {summary.completed}/{summary.total}
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-lg text-stone-600">
            早上好，{state.profile.nickname}。今天的药，按时吃，不漏服。
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <SummaryCard title="今日用药" value={`${summary.completed}/${summary.total}`} detail={`还剩 ${summary.pending} 次待处理`} />
            <SummaryCard title="可能漏服" value={`${summary.missed} 次`} detail="超过 60 分钟未确认会提示可能漏服" />
            <SummaryCard title="库存提醒" value={`${alerts.length} 种`} detail="14 天内药品会显示提醒" />
          </div>
          <div className="mt-6 rounded-[28px] border border-stone-200 bg-stone-50 p-5">
            <p className="text-sm font-semibold text-stone-500">当前最紧急提醒</p>
            <p className="mt-3 text-2xl font-bold text-stone-900">{urgentMessage}</p>
            <p className="mt-3 text-base text-stone-500">如身体明显不适，请及时咨询医生或线下就医。</p>
          </div>
        </section>

        <aside className="rounded-[36px] border border-stone-200 bg-white p-6 shadow-[0_22px_52px_rgba(15,23,42,0.12)]">
          <div className="grid gap-3">
            <Link to="/medicines/new">
              <LargeButton className="w-full rounded-[28px] border border-white/10 py-4 text-xl shadow-[0_20px_40px_rgba(17,75,67,0.22)]">
                添加药品
              </LargeButton>
            </Link>
            <Link to="/side-effects">
              <LargeButton className="w-full rounded-[28px] border border-white/10 py-4 text-xl shadow-[0_20px_40px_rgba(17,75,67,0.22)]">
                记录副作用
              </LargeButton>
            </Link>
          </div>
          <div className="mt-4 rounded-[28px] border border-stone-200 bg-stone-50 p-5 text-[#114b43] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]">
            <p className="text-sm font-semibold tracking-[0.12em] text-[#114b43]/70">现在时间</p>
            <div className="mt-3 flex items-end justify-between gap-4">
              <p className="text-4xl font-bold tracking-tight">{currentTime}</p>
              <p className="text-sm font-semibold text-[#114b43]/70">今日提醒</p>
            </div>
            <p className="mt-2 text-lg text-[#114b43]/80">{currentDate}</p>
            <div className="mt-4 rounded-[22px] bg-white p-4 shadow-[0_10px_24px_rgba(15,23,42,0.06)]">
              <p className="text-sm font-semibold text-stone-500">接下来要做</p>
              <p className="mt-2 text-lg font-semibold text-stone-900">{reminderMessage}</p>
            </div>
          </div>
        </aside>
      </div>

      <section className="space-y-4 rounded-[32px] border border-stone-200 bg-white p-5 shadow-[0_16px_40px_rgba(41,37,36,0.06)]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-stone-900">今日待服药</h2>
            <p className="mt-2 text-base text-stone-500">优先处理今天还没完成的用药任务。</p>
          </div>
          <div className="rounded-2xl bg-stone-100 px-4 py-3 text-right">
            <p className="text-sm font-semibold text-stone-600">待处理任务</p>
            <p className="mt-1 text-2xl font-bold text-stone-900">{tasks.length} 项</p>
          </div>
        </div>
        {tasks.slice(0, 3).map((task) => (
          <div className="rounded-[28px] border border-stone-200 bg-white p-5 shadow-[0_12px_30px_rgba(15,23,42,0.05)]" key={`${task.scheduleId}-${task.plannedTime}`}>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="inline-flex rounded-full bg-stone-100 px-3 py-1 text-sm font-semibold text-stone-600">{task.plannedTime}</p>
                <div className="mt-2 flex items-center gap-3">
                  <MedicineAppearanceMark
                    color={state.medicines.find((item) => item.id === task.medicineId)?.color}
                    shape={state.medicines.find((item) => item.id === task.medicineId)?.shape}
                    size="sm"
                  />
                  <h3 className="text-xl font-bold text-stone-900">{task.medicineName}</h3>
                </div>
                <p className="mt-2 text-base text-stone-600">每次 {task.dosage}</p>
                {(() => {
                  const medicine = state.medicines.find((item) => item.id === task.medicineId);
                  const label = formatMedicineAppearanceLabel(medicine?.shape, medicine?.color);
                  return (
                    <>
                      {label ? <p className="mt-2 text-sm text-stone-500">外观：{label}</p> : null}
                      {medicine?.condition ? (
                        <div className="mt-3">
                          <ChronicConditionBadge condition={medicine.condition} />
                        </div>
                      ) : null}
                    </>
                  );
                })()}
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <LargeButton
                  onClick={() => {
                    markDoseTaken({
                      medicineId: task.medicineId,
                      scheduleId: task.scheduleId,
                      plannedTime: task.plannedTime,
                      isBackfill: getTaskActionLabel(task.status, task.plannedTime) === "补记",
                    });
                    showSuccess();
                  }}
                >
                  {getTaskActionLabel(task.status, task.plannedTime)}
                </LargeButton>
                <LargeButton
                  variant="secondary"
                  onClick={() => {
                    snoozeDose({
                      medicineId: task.medicineId,
                      scheduleId: task.scheduleId,
                      plannedTime: task.plannedTime,
                      minutes: 30,
                    });
                    showSuccess();
                  }}
                >
                  稍后提醒
                </LargeButton>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-4 rounded-[32px] border border-stone-200 bg-white p-5 shadow-[0_16px_40px_rgba(41,37,36,0.06)]">
        <h2 className="text-2xl font-bold text-stone-900">药箱库存提醒</h2>
        {alerts.length > 0 ? alerts.map((item) => <InventoryAlertCard key={item.medicineId} {...item} />) : <AlertBanner>目前没有快没药的提醒。</AlertBanner>}
      </section>
    </div>
  );
}
