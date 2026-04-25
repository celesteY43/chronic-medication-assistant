import { MEDICINE_COLOR_OPTIONS, type MedicineColor, type MedicineShape } from "../../lib/medicine-appearance";

interface MedicineAppearanceMarkProps {
  shape?: MedicineShape;
  color?: MedicineColor;
  size?: "sm" | "md";
}

function getColorHex(color?: MedicineColor) {
  return MEDICINE_COLOR_OPTIONS.find((item) => item.value === color)?.hex ?? "#e7e5e4";
}

function getHighlightHex(color?: MedicineColor) {
  const map: Record<string, string> = {
    白色: "#ffffff",
    黄色: "#fde68a",
    粉色: "#fbcfe8",
    蓝色: "#bfdbfe",
    绿色: "#a7f3d0",
    橙色: "#fdba74",
    红色: "#fca5a5",
    棕色: "#d6b48a",
  };
  return map[color ?? ""] ?? "#f5f5f4";
}

function getShadowHex(color?: MedicineColor) {
  const map: Record<string, string> = {
    白色: "#d6d3d1",
    黄色: "#ca8a04",
    粉色: "#db2777",
    蓝色: "#2563eb",
    绿色: "#059669",
    橙色: "#ea580c",
    红色: "#dc2626",
    棕色: "#92400e",
  };
  return map[color ?? ""] ?? "#a8a29e";
}

function getShapeClass(shape?: MedicineShape, size: "sm" | "md" = "md") {
  const base = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  if (shape === "椭圆片") return `${size === "sm" ? "h-6 w-11" : "h-8 w-14"} rounded-[999px]`;
  if (shape === "胶囊") return `${size === "sm" ? "h-6 w-10" : "h-8 w-12"} rounded-[999px]`;
  if (shape === "长条片") return `${size === "sm" ? "h-5 w-11" : "h-6 w-14"} rounded-xl`;
  if (shape === "滴丸") return `${size === "sm" ? "h-5 w-5" : "h-6 w-6"} rounded-full`;
  if (shape === "袋装") return `${size === "sm" ? "h-7 w-6" : "h-9 w-7"} rounded-md`;
  if (shape === "注射笔") return `${size === "sm" ? "h-2 w-12" : "h-3 w-16"} rounded-full`;
  return `${base} rounded-full`;
}

export function MedicineAppearanceMark({ shape, color, size = "md" }: MedicineAppearanceMarkProps) {
  const mainColor = getColorHex(color);
  const highlightColor = getHighlightHex(color);
  const shadowColor = getShadowHex(color);
  const isCapsule = shape === "胶囊";
  const isBag = shape === "袋装";
  const isPen = shape === "注射笔";
  const isPill = !isBag && !isPen;

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border ${getShapeClass(shape, size)}`}
      style={{
        borderColor: `${shadowColor}55`,
        background: isCapsule
          ? `linear-gradient(90deg, ${highlightColor} 0%, ${highlightColor} 48%, ${mainColor} 52%, ${mainColor} 100%)`
          : `linear-gradient(180deg, ${highlightColor} 0%, ${mainColor} 62%, ${shadowColor} 100%)`,
        boxShadow: `inset 0 1px 1px rgba(255,255,255,0.75), inset 0 -1px 2px ${shadowColor}44, 0 2px 6px rgba(41,37,36,0.12)`,
      }}
    >
      {isPill ? (
        <span
          className="absolute left-[18%] top-[16%] h-[28%] w-[46%] rounded-full opacity-80"
          style={{
            background: "linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,255,255,0.15))",
            filter: "blur(0.2px)",
          }}
        />
      ) : null}

      {shape === "圆片" || shape === "椭圆片" || shape === "长条片" ? (
        <span
          className="absolute h-[60%] w-[10%] rounded-full opacity-55"
          style={{ backgroundColor: `${shadowColor}55` }}
        />
      ) : null}

      {shape === "胶囊" ? (
        <>
          <span
            className="absolute inset-y-[18%] left-1/2 w-[1px] -translate-x-1/2"
            style={{ backgroundColor: `${shadowColor}66` }}
          />
          <span
            className="absolute left-[10%] top-[20%] h-[28%] w-[28%] rounded-full opacity-80"
            style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,255,255,0.15))" }}
          />
        </>
      ) : null}

      {shape === "滴丸" ? (
        <span
          className="absolute left-[22%] top-[18%] h-[24%] w-[24%] rounded-full opacity-85"
          style={{ backgroundColor: "rgba(255,255,255,0.92)" }}
        />
      ) : null}

      {isBag ? (
        <>
          <span className="absolute inset-x-0 top-0 h-[22%] bg-white/70" />
          <span className="absolute inset-x-[16%] bottom-[18%] top-[34%] rounded-sm border border-white/45" />
        </>
      ) : null}

      {isPen ? (
        <>
          <span className="absolute right-0 top-1/2 h-[130%] w-[18%] -translate-y-1/2 rounded-r-full bg-white/85" />
          <span className="absolute left-[8%] top-1/2 h-[28%] w-[18%] -translate-y-1/2 rounded-full bg-white/70" />
        </>
      ) : null}
    </span>
  );
}
