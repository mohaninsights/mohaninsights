import { ReactNode, useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { ConfirmDialog, ToastContainer } from "./AdminUI";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="admin-light min-h-screen bg-[#F4F6FB] text-[#0E1320] flex">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div
        className={`flex-1 flex flex-col min-w-0 transition-[margin-left] duration-200 ${
          collapsed ? "lg:ml-[72px]" : "lg:ml-[252px]"
        }`}
      >
        <Topbar onOpenMobile={() => setMobileOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1520px] w-full mx-auto min-w-0">
          {children}
        </main>
      </div>

      <ConfirmDialog />
      <ToastContainer />
    </div>
  );
}
