interface FamilySharePanelProps {
  link: string;
  todaySummary: string;
  refillWarnings: string[];
}

export function FamilySharePanel({ link, todaySummary, refillWarnings }: FamilySharePanelProps) {
  return (
    <div className="rounded-[32px] border border-stone-200 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
      <h3 className="text-[1.7rem] font-semibold tracking-tight text-stone-950">家属查看预览</h3>
      <p className="mt-3 text-sm font-medium text-stone-500">分享链接</p>
      <p className="mt-1 break-all text-[15px] text-stone-700">{link}</p>
      <p className="mt-5 text-base leading-7 text-stone-700">{todaySummary}</p>
      <div className="mt-4 space-y-2 text-[15px] leading-6 text-stone-500">
        {refillWarnings.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </div>
  );
}
