import type { PropsWithChildren } from "react";

export function AlertBanner({ children }: PropsWithChildren) {
  return (
    <div className="rounded-3xl border border-amber-200 bg-amber-50 px-5 py-4 text-base text-amber-900">
      {children}
    </div>
  );
}
