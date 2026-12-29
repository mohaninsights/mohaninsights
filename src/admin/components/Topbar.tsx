import { useState } from "react";
import { Menu, Search, Bell, Database, LogOut } from "lucide-react";
import { useAdmin } from "../AdminContext";
import { SIDEBAR_GROUPS } from "./Sidebar";

interface TopbarProps {
  onOpenMobile: () => void;
}

export default function Topbar({ onOpenMobile }: TopbarProps) {
  const { route, globalSearch, setGlobalSearch, activities, leads, navigate, user, signOutAdmin } = useAdmin();
  const [notifOpen, setNotifOpen] = useState(false);

  const newLeads = [...leads]
    .filter((l) => l.status === "New")
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  const activeItem = SIDEBAR_GROUPS.flatMap((g) => g.items).find((i) => i.id === route);
  const activeGroup = SIDEBAR_GROUPS.find((g) => g.items.some((i) => i.id === route));

  return (
    <header className="sticky top-0 z-20 h-16 bg-white/92 backdrop-blur-md border-b border-[#E2E7F2] px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile trigger + Breadcrumbs */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Open admin navigation"
          className="lg:hidden w-9 h-9 rounded-lg border border-[#DCE2EE] bg-white flex items-center justify-center text-[#0E1320] cursor-pointer shrink-0"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0 truncate">
          <span className="hidden sm:inline text-[#64728A] truncate">
            {activeGroup?.label ?? "Admin"}
          </span>
          <span className="hidden sm:inline text-[#CBD5E8]">/</span>
          <span className="font-display font-semibold text-[#0E1320] truncate">
            {activeItem?.name ?? "Dashboard"}
          </span>
        </div>
      </div>

      {/* Right: Search + Status + Notifications + Profile */}
      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <div className="hidden md:flex items-center relative w-52 lg:w-64">
          <Search
            className="w-3.5 h-3.5 text-[#7A87A0] absolute left-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Filter current view..."
            aria-label="Filter current admin view"
            className="w-full rounded-lg bg-[#F4F6FB] border border-[#DCE2EE] pl-8 pr-3 py-1.5 text-xs text-[#0E1320] placeholder:text-[#7A87A0] focus:border-[#2F5BFF] focus:bg-white focus:outline-none"
          />
        </div>

        <span
          title="Connected to Firebase Firestore with verified Google Sign-In."
          className="hidden xl:inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 whitespace-nowrap"
        >
          <Database className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          Firestore Connected
        </span>

        {/* Notifications popover */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label={`Notifications${newLeads.length > 0 ? ` (${newLeads.length} new leads)` : ""}`}
            className="relative w-9 h-9 rounded-lg border border-[#DCE2EE] bg-white hover:bg-[#F4F6FB] text-[#4D5A72] flex items-center justify-center cursor-pointer transition-colors"
          >
            <Bell className="w-4 h-4" />
            {newLeads.length > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#2F5BFF] text-white text-[10px] font-mono font-semibold flex items-center justify-center leading-none tabular-nums shadow-xs">
                {newLeads.length > 9 ? "9+" : newLeads.length}
              </span>
            )}
          </button>

          {notifOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setNotifOpen(false)}
                aria-hidden="true"
              />
              <div className="absolute right-0 mt-2 w-80 max-w-[85vw] rounded-xl border border-[#DCE2EE] bg-white shadow-[0_18px_45px_-16px_rgba(14,19,32,0.18)] z-20 overflow-hidden">
                {newLeads.length > 0 && (
                  <div className="border-b border-[#E6EAF2]">
                    <div className="px-4 py-2.5 bg-[#F4F7FF] border-b border-[#E6EAF2] flex items-center justify-between">
                      <span className="font-display font-semibold text-xs text-[#1D3FD1]">
                        New Enquiries ({newLeads.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setNotifOpen(false);
                          navigate("leads");
                        }}
                        className="text-[11px] font-medium text-[#2F5BFF] hover:underline cursor-pointer"
                      >
                        Open CRM
                      </button>
                    </div>
                    <div className="divide-y divide-[#EEF1F7] max-h-44 overflow-y-auto">
                      {newLeads.slice(0, 4).map((lead) => (
                        <button
                          key={lead.id}
                          type="button"
                          onClick={() => {
                            setNotifOpen(false);
                            navigate("leads");
                          }}
                          className="w-full text-left px-4 py-2.5 hover:bg-[#F8FAFD] transition-colors cursor-pointer space-y-0.5"
                        >
                          <p className="text-xs font-semibold text-[#0E1320] truncate">
                            {lead.name}
                          </p>
                          <p className="text-[11px] text-[#4D5A72] truncate">
                            {lead.email}
                          </p>
                          <p className="text-[10px] font-medium text-[#2F5BFF] truncate">
                            {lead.service}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className="px-4 py-3 border-b border-[#E6EAF2] flex items-center justify-between">
                  <span className="font-display font-semibold text-xs text-[#0E1320]">
                    Recent Activity
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setNotifOpen(false);
                      navigate("activity-logs");
                    }}
                    className="text-[11px] text-[#2F5BFF] hover:underline cursor-pointer"
                  >
                    View all
                  </button>
                </div>
                <div className="divide-y divide-[#EEF1F7] max-h-52 overflow-y-auto">
                  {activities.length === 0 ? (
                    <p className="px-4 py-4 text-xs text-[#64728A]">No activity logged yet.</p>
                  ) : (
                    activities.slice(0, 5).map((item) => (
                      <div key={item.id} className="px-4 py-3 space-y-0.5">
                        <p className="text-xs text-[#2C364B] leading-snug">{item.action}</p>
                        <p className="text-[10px] font-mono text-[#7A87A0]">
                          {item.module} · {item.timestamp}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => navigate("website-settings")}
          className="inline-flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-[#F4F6FB] transition-colors cursor-pointer"
          aria-label="Account settings"
        >
          <span className="w-7 h-7 rounded-md bg-gradient-to-br from-[#2F5BFF] to-[#6C4EFF] text-white text-xs font-display font-bold flex items-center justify-center shrink-0">
            {(user?.displayName || user?.email || "MK").slice(0, 2).toUpperCase()}
          </span>
          <span className="hidden sm:inline text-xs font-medium text-[#0E1320] whitespace-nowrap max-w-[120px] truncate">
            {user?.displayName?.split(" ")[0] || "Admin"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => void signOutAdmin()}
          title="Sign out"
          aria-label="Sign out of admin dashboard"
          className="w-9 h-9 rounded-lg border border-[#DCE2EE] bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 text-[#4D5A72] flex items-center justify-center cursor-pointer transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
