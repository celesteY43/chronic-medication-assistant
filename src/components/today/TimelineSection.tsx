import { Link as LinkIcon, Moon, Sun, Sunrise, Sunset } from "lucide-react";
import type { ReactNode } from "react";
import type { TimeSlot } from "../../types/domain";

const slotMeta: Record<TimeSlot, { icon: ReactNode; range: string }> = {
  早上: { icon: <Sunrise className="h-5 w-5" />, range: "06:00 - 10:00" },
  中午: { icon: <Sun className="h-5 w-5" />, range: "11:00 - 14:00" },
  晚上: { icon: <Sunset className="h-5 w-5" />, range: "17:00 - 20:00" },
  睡前: { icon: <Moon className="h-5 w-5" />, range: "20:00 - 23:00" },
};

interface TimelineSectionProps {
  slot: TimeSlot;
  count: number;
  completed: number;
  status: string;
  active?: boolean;
}

export function TimelineSection({ slot, count, completed, status, active = false }: TimelineSectionProps) {
  return (
    <a
      className={`flex min-w-[160px] flex-col rounded-[24px] border px-4 py-4 ${active ? "border-stone-300 bg-stone-100" : "border-stone-200 bg-white"}`}
      href={`#slot-${slot}`}
    >
      <div className="flex items-center gap-2 text-stone-900">
        {slotMeta[slot].icon}
        <span className="text-lg font-bold">{slot}</span>
      </div>
      <p className="mt-2 text-sm text-stone-500">{slotMeta[slot].range}</p>
      <p className="mt-2 text-base font-semibold text-stone-700">{count} 种药</p>
      <p className="text-base text-stone-600">已完成 {completed}/{count}</p>
      <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-stone-600">
        <LinkIcon className="h-4 w-4" />
        {status}
      </div>
    </a>
  );
}
