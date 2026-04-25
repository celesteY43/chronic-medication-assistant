interface PageHeaderProps {
  title: string;
  description?: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="mb-6">
      <p className="text-sm font-semibold tracking-tight text-[#114b43]">慢病用药小管家</p>
      <h1 className="mt-2 text-[2.4rem] font-semibold tracking-tight text-stone-950">{title}</h1>
      {description ? <p className="mt-2 max-w-2xl text-base leading-7 text-stone-500">{description}</p> : null}
    </header>
  );
}
