import { Link, useLocation } from "react-router-dom";

const items = [
  { to: "/", label: "首页" },
  { to: "/today", label: "今日用药" },
  { to: "/medicines", label: "我的药箱" },
  { to: "/refill", label: "续方中心" },
];

export function BottomTabBar() {
  const location = useLocation();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-stone-200 bg-white/95 px-2 py-3 shadow-[0_-8px_20px_rgba(0,0,0,0.05)] lg:hidden">
      {items.map((item) => {
        const active = location.pathname === item.to;
        return (
          <Link
            className={`rounded-2xl px-2 py-2 text-center text-base font-semibold ${active ? "text-emerald-700" : "text-stone-500"}`}
            key={item.to}
            to={item.to}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
