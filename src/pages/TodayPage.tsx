import { PageHeader } from "../components/layout/PageHeader";
import { useToast } from "../components/feedback/ToastProvider";
import { TodayMedicationList } from "../components/today/TodayMedicationList";
import { getTaskActionLabel } from "../lib/medication";
import { useAppStore } from "../store/app-store";
import { selectTodaySummary, selectTodayTasks } from "../store/selectors";
import type { TodayTask } from "../types/domain";

export function TodayPage() {
  const { state, markDoseTaken, snoozeDose } = useAppStore();
  const { showSuccess } = useToast();
  const summary = selectTodaySummary(state);
  const tasks = selectTodayTasks(state);

  const handleTake = (task: TodayTask) => {
    const label = getTaskActionLabel(task.status, task.plannedTime);
    markDoseTaken({
      medicineId: task.medicineId,
      scheduleId: task.scheduleId,
      plannedTime: task.plannedTime,
      isBackfill: label === "补记",
    });
    showSuccess();
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[36px] border border-stone-200 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
        <PageHeader description={`今日已完成 ${summary.completed}/${summary.total} 次服药`} title="今日用药" />
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-[28px] border border-stone-200 bg-stone-50 p-5">
            <p className="text-base font-semibold text-stone-600">今日总任务</p>
            <p className="mt-3 text-3xl font-bold text-stone-900">{summary.total} 次</p>
          </div>
          <div className="rounded-[28px] border border-stone-200 bg-stone-50 p-5">
            <p className="text-base font-semibold text-stone-600">已完成</p>
            <p className="mt-3 text-3xl font-bold text-stone-900">{summary.completed} 次</p>
          </div>
          <div className="rounded-[28px] border border-stone-200 bg-stone-50 p-5">
            <p className="text-base font-semibold text-stone-600">可能漏服</p>
            <p className="mt-3 text-3xl font-bold text-stone-900">{summary.missed} 次</p>
          </div>
        </div>
      </section>

      <section className="rounded-[32px] border border-stone-200 bg-white p-5 shadow-[0_16px_40px_rgba(41,37,36,0.06)]">
        <TodayMedicationList
          onSnooze={(task, minutes) =>
            {
              snoozeDose({
                medicineId: task.medicineId,
                scheduleId: task.scheduleId,
                plannedTime: task.plannedTime,
                minutes,
              });
              showSuccess();
            }
          }
          onTake={handleTake}
          tasks={tasks}
        />
      </section>
    </div>
  );
}
