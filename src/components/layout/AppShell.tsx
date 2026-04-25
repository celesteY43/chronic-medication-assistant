import { Outlet } from "react-router-dom";
import { BottomTabBar } from "./BottomTabBar";
import { SidebarNav } from "./SidebarNav";

export function AppShell() {
  return (
    <div className="min-h-screen bg-[#eef1ee] px-4 pb-28 pt-4 lg:px-6 lg:pb-6">
      <div className="mx-auto flex max-w-7xl gap-6">
        <SidebarNav />
        <main className="min-h-[calc(100vh-2rem)] flex-1 rounded-[32px] bg-white p-5 shadow-[0_28px_70px_rgba(15,23,42,0.12)] lg:p-8">
          <Outlet />
        </main>
      </div>
      <BottomTabBar />
    </div>
  );
}
