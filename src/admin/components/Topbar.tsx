import { useState } from "react";
import { Menu, Search, Bell, Database, LogOut } from "lucide-react";
import { useAdmin } from "../AdminContext";
import { SIDEBAR_GROUPS } from "./Sidebar";

interface TopbarProps {
  onOpenMobile: () => void;
}

export default function Topbar({ onOpenMobile }: TopbarProps) {
  const { route, globalSearch, setGlobalSearch, activities, navigate, user, signOutAdmin } = useAdmin();
  const [notifOpen, setNotifOpen] = useState(false);

  const activeItem = SIDEBAR_GROUPS.flatMap((g) => g.items).find((i) => i.id === route);
  const activeGroup = SIDEBAR_GROUPS.find((g) => g.items.some((i) => i.id === route));

  return (
    <header className="sticky top-0 z-20 h-16 bg-[#070A13]/90 backdrop-blur-md border-b border-white/[0.07] px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile trigger + Breadcrumbs */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Open admin navigation"
          className="lg:hidden w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-[#E2E8F0] cursor-pointer shrink-0"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0 truncate">
          <span className="hidden sm:inline text-[#7A87A4] truncate">
            {activeGroup?.label ?? "Admin"}
          </span>
          <span className="hidden sm:inline text-white/20">/</span>
          <span className="font-display font-semibold text-[#F5F7FF] truncate">
            {activeItem?.name ?? "Dashboard"}
          </span>
        </div>
      </div>

      {/* Right: Search + Honest Prototype Label + Notifications + Profile */}
      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <div className="hidden md:flex items-center relative w-52 lg:w-64">
          <Search
            className="w-3.5 h-3.5 text-[#7A87A4] absolute left-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Filter current view..."
            aria-label="Filter current admin view"
            className="w-full rounded-lg bg-[#0C1120] border border-white/10 pl-8 pr-3 py-1.5 text-xs text-[#F5F7FF] placeholder:text-[#66738F] focus:border-[#3D6BFF] focus:outline-none"
          />
        </div>

        <span
          title="Connected to Firebase Firestore with verified Google Sign-In."
          className="hidden xl:inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400/90 whitespace-nowrap"
        >
          <Database className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          Firestore Connected
        </span>

        {/* Notifications popover */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Recent activity notifications"
            className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] text-[#C3CCE0] flex items-center justify-center cursor-pointer transition-colors"
          >
            <Bell className="w-4 h-4" />
          </button>

          {notifOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setNotifOpen(false)}
                aria-hidden="true"
              />
              <div className="absolute right-0 mt-2 w-80 max-w-[85vw] rounded-xl border border-[#6E91FF]/20 bg-[#0D1221] shadow-[0_18px_50px_rgba(0,0,0,0.65)] z-20 overflow-hidden">
                <div className="px-4 py-3 border-b border-white/[0.07] flex items-center justify-between">
                  <span className="font-display font-semibold text-xs text-[#F5F7FF]">
                    Session Activity
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setNotifOpen(false);
                      navigate("activity-logs");
                    }}
                    className="text-[11px] text-[#6E96FF] hover:underline cursor-pointer"
                  >
                    View all
                  </button>
                </div>
                <div className="divide-y divide-white/[0.06] max-h-64 overflow-y-auto">
                  {activities.slice(0, 5).map((item) => (
                    <div key={item.id} className="px-4 py-3 space-y-0.5">
                      <p className="text-xs text-[#E2E8F0] leading-snug">{item.action}</p>
                      <p className="text-[10px] font-mono text-[#7A87A4]">
                        {item.module} · {item.timestamp}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => navigate("website-settings")}
          className="inline-flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-white/[0.05] transition-colors cursor-pointer"
          aria-label="Account settings"
        >
          <span className="w-7 h-7 rounded-md bg-gradient-to-br from-[#3D6BFF] to-[#7258FF] text-white text-xs font-display font-bold flex items-center justify-center shrink-0">
            {(user?.displayName || user?.email || "MK").slice(0, 2).toUpperCase()}
          </span>
          <span className="hidden sm:inline text-xs font-medium text-[#E2E8F0] whitespace-nowrap max-w-[120px] truncate">
            {user?.displayName?.split(" ")[0] || "Admin"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => void signOutAdmin()}
          title="Sign out"
          aria-label="Sign out of admin dashboard"
          className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-rose-500/15 hover:border-rose-500/30 hover:text-rose-300 text-[#C3CCE0] flex items-center justify-center cursor-pointer transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
