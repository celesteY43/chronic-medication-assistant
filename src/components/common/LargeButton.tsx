import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

interface LargeButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  fullWidth?: boolean;
}

export function LargeButton({
  children,
  className = "",
  variant = "primary",
  fullWidth = false,
  ...props
}: PropsWithChildren<LargeButtonProps>) {
  const variantClass =
    variant === "primary"
      ? "bg-[#114b43] text-white hover:bg-[#0d3f39]"
      : variant === "danger"
        ? "bg-rose-600 text-white hover:bg-rose-700"
        : "bg-stone-100 text-stone-900 hover:bg-stone-200";

  return (
    <button
      className={`rounded-2xl px-5 py-3 text-lg font-semibold transition ${variantClass} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
