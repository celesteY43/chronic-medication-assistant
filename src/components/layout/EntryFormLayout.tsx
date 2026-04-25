import type { PropsWithChildren, ReactNode } from "react";
import { PageHeader } from "./PageHeader";

interface EntryFormLayoutProps extends PropsWithChildren {
  title: string;
  description?: string;
  aside?: ReactNode;
}

export function EntryFormLayout({ title, description, aside, children }: EntryFormLayoutProps) {
  const hasAside = aside !== null && aside !== undefined;

  return (
    <div className="space-y-6">
      <PageHeader description={description} title={title} />
      <div className={hasAside ? "grid gap-6 xl:grid-cols-[1.2fr_0.8fr]" : "grid grid-cols-1 gap-6"}>
        <section className="rounded-[32px] border border-stone-200 bg-white p-6 shadow-[0_22px_52px_rgba(15,23,42,0.12)]">
          {children}
        </section>
        {hasAside ? <aside className="space-y-4">{aside}</aside> : null}
      </div>
    </div>
  );
}
