interface StatusBadgeProps {
  label: string;
}

export function StatusBadge({ label }: StatusBadgeProps) {
  const styles: Record<string, string> = {
    已服用: "bg-emerald-100 text-emerald-800",
    补记: "bg-teal-100 text-teal-800",
    未服用: "bg-slate-100 text-slate-700",
    可能漏服: "bg-amber-100 text-amber-800",
    待服用: "bg-[#dcefe9] text-[#114b43]",
    已设稍后提醒: "bg-sky-100 text-sky-900",
    已记录: "bg-stone-200 text-stone-700",
    即将用完: "bg-rose-100 text-rose-800",
    紧张: "bg-orange-100 text-orange-800",
    关注: "bg-yellow-100 text-yellow-800",
    充足: "bg-emerald-100 text-emerald-800",
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${styles[label] ?? "bg-stone-100 text-stone-700"}`}>
      {label}
    </span>
  );
}
