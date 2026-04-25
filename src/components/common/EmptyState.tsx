import { LargeButton } from "./LargeButton";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="rounded-[28px] border border-dashed border-stone-300 bg-stone-50 px-6 py-10 text-center">
      <h3 className="text-2xl font-bold text-stone-900">{title}</h3>
      <p className="mt-3 text-base text-stone-600">{description}</p>
      {actionLabel ? (
        <LargeButton className="mt-6" onClick={onAction}>
          {actionLabel}
        </LargeButton>
      ) : null}
    </div>
  );
}
