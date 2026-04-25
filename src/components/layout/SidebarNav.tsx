import {
  FileText,
  HeartPulse,
  House,
  Pill,
  RefreshCcw,
  Settings,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const items = [
  { to: "/", label: "首页", icon: House },
  { to: "/today", label: "今日用药", icon: HeartPulse },
  { to: "/medicines", label: "我的药箱", icon: Pill },
  { to: "/refill", label: "续方中心", icon: RefreshCcw },
  { to: "/records", label: "处方与记录", icon: FileText },
  { to: "/settings", label: "设置", icon: Settings },
];

export function SidebarNav() {
  const location = useLocation();

  return (
    <aside className="sticky top-4 hidden h-fit max-h-[calc(100vh-2rem)] w-72 shrink-0 overflow-y-auto rounded-[34px] border border-stone-200 bg-[#edf1ee]/95 p-5 text-stone-900 shadow-[0_26px_70px_rgba(15,23,42,0.14)] backdrop-blur-2xl lg:block">
      <h2 className="text-[1.65rem] font-semibold tracking-tight text-stone-950">慢病用药小管家</h2>
      <p className="mt-2 text-sm text-stone-500">今天的药，按时吃，不漏服</p>
      <nav className="mt-7 flex flex-col gap-1.5">
        {items.map((item) => {
          const active = location.pathname === item.to;
          const Icon = item.icon;
          return (
            <Link
              className={`group flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-[15px] font-medium transition ${
                active
                  ? "bg-[#114b43] text-white shadow-[0_14px_28px_rgba(17,75,67,0.24)]"
                  : "text-stone-600 hover:bg-stone-100/80 hover:text-stone-900"
              }`}
              key={item.to}
              to={item.to}
            >
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  active
                    ? "bg-white/18 text-white shadow-sm"
                    : "bg-stone-100 text-stone-500 group-hover:bg-white group-hover:text-stone-700"
                }`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
