import { LargeButton } from "./LargeButton";

interface ConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "取消",
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/40 p-4">
      <div className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-xl">
        <h3 className="text-2xl font-bold text-stone-900">{title}</h3>
        <p className="mt-3 text-base text-stone-600">{description}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <LargeButton fullWidth variant="secondary" onClick={onCancel}>
            {cancelLabel}
          </LargeButton>
          <LargeButton fullWidth variant="danger" onClick={onConfirm}>
            {confirmLabel}
          </LargeButton>
        </div>
      </div>
    </div>
  );
}
