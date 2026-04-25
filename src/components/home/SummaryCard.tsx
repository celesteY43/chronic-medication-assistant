interface SummaryCardProps {
  title: string;
  value: string;
  detail?: string;
}

export function SummaryCard({ title, value, detail }: SummaryCardProps) {
  return (
    <div className="rounded-[28px] border border-stone-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
      <p className="text-base font-semibold text-stone-600">{title}</p>
      <p className="mt-3 text-3xl font-bold text-stone-900">{value}</p>
      {detail ? <p className="mt-2 text-base text-stone-500">{detail}</p> : null}
    </div>
  );
}
