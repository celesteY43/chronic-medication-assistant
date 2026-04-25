import { MedicationTaskCard } from "./MedicationTaskCard";
import type { TimeSlot, TodayTask } from "../../types/domain";
import { getTodayTaskDisplayGroup, type TodayTaskDisplayGroup } from "../../lib/medication";

const slots: TimeSlot[] = ["早上", "中午", "晚上", "睡前"];
const displayGroups: TodayTaskDisplayGroup[] = ["待服用", "补记", "已设稍后提醒", "已记录"];

const groupStyles: Record<TodayTaskDisplayGroup, string> = {
  待服用: "bg-[#114b43] text-white",
  补记: "bg-amber-100 text-amber-900",
  已设稍后提醒: "bg-sky-100 text-sky-900",
  已记录: "bg-stone-200 text-stone-700",
};

interface TodayMedicationListProps {
  tasks: TodayTask[];
  onTake: (task: TodayTask) => void;
  onSnooze: (task: TodayTask, minutes: number) => void;
}

export function TodayMedicationList({ tasks, onTake, onSnooze }: TodayMedicationListProps) {
  const groupCounts = displayGroups.map((label) => ({
    label,
    count: tasks.filter((task) => getTodayTaskDisplayGroup(task) === label).length,
  }));

  const grouped = slots.map((slot) => {
    const slotTasks = tasks.filter((task) => task.slot === slot);
    const completed = slotTasks.filter((task) => task.status === "已服用" || task.status === "补记").length;
    const status =
      slotTasks.some((task) => task.status === "可能漏服")
        ? "可能漏服"
        : slotTasks.length > 0 && completed === slotTasks.length
          ? "已完成"
          : slotTasks.length > 0
            ? "进行中"
            : "未开始";

    return { slot, tasks: slotTasks, completed, status };
  });

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {groupCounts.map((group) => (
          <div className={`rounded-[24px] px-4 py-4 shadow-[0_10px_24px_rgba(15,23,42,0.08)] ${groupStyles[group.label]}`} key={group.label}>
            <p className="text-sm font-semibold opacity-90">{group.label}</p>
            <p className="mt-2 text-2xl font-bold">{group.count} 项</p>
          </div>
        ))}
      </div>

      {grouped.map((group) => (
        <section className="space-y-4" id={`slot-${group.slot}`} key={group.slot}>
          <div>
            <h3 className="text-2xl font-bold text-stone-900">{group.slot}用药</h3>
            <p className="mt-1 text-base text-stone-600">
              已完成 {group.completed}/{group.tasks.length || 0}
            </p>
          </div>
          {group.tasks.map((task) => (
            <MedicationTaskCard
              key={`${task.scheduleId}-${task.plannedTime}`}
              task={task}
              onTake={() => onTake(task)}
              onSnooze={() => onSnooze(task, 30)}
            />
          ))}
        </section>
      ))}
    </div>
  );
}
