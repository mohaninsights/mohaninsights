import {
  LayoutDashboard,
  Users,
  Briefcase,
  FolderKanban,
  CheckSquare,
  UserCog,
  Layers,
  Grid2x2,
  BookOpen,
  FileEdit,
  FileText,
  Quote,
  Image as ImageIcon,
  Receipt,
  BarChart3,
  SearchCode,
  Settings,
  ShieldCheck,
  History,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  ArrowLeft,
  PhoneCall,
  Home,
  Info,
  Mail,
  User,
} from "lucide-react";
import type { AdminRoute } from "../types";
import { useAdmin, adminRouteToPath } from "../AdminContext";

interface NavGroup {
  label: string;
  items: { id: AdminRoute; name: string; icon: typeof LayoutDashboard }[];
}

export const SIDEBAR_GROUPS: NavGroup[] = [
  {
    label: "Overview",
    items: [{ id: "dashboard", name: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Agency Management",
    items: [
      { id: "leads", name: "Leads / CRM", icon: Users },
      { id: "contact-activity", name: "Calls, WhatsApp & Mail", icon: PhoneCall },
      { id: "clients", name: "Clients", icon: Briefcase },
      { id: "projects", name: "Projects", icon: FolderKanban },
      { id: "tasks", name: "Tasks", icon: CheckSquare },
      { id: "team", name: "Team Members", icon: UserCog },
    ],
  },
  {
    label: "Website Pages",
    items: [
      { id: "page-home", name: "Home Page", icon: Home },
      { id: "page-services", name: "Services Page", icon: Layers },
      { id: "page-case-studies", name: "Case Studies Page", icon: BookOpen },
      { id: "page-work", name: "Our Work Page", icon: Grid2x2 },
      { id: "page-blogs", name: "Blogs Page", icon: FileEdit },
      { id: "page-about", name: "About Page", icon: Info },
      { id: "page-contact", name: "Contact Page", icon: Mail },
      { id: "page-founder", name: "Founder Portfolio", icon: User },
    ],
  },
  {
    label: "Website Content",
    items: [
      { id: "services", name: "Services Items", icon: Layers },
      { id: "portfolio", name: "Portfolio Items", icon: Grid2x2 },
      { id: "case-studies", name: "Case Studies Data", icon: BookOpen },
      { id: "blog", name: "Blog Manager", icon: FileEdit },
      { id: "testimonials", name: "Testimonials", icon: Quote },
      { id: "media", name: "Media Library", icon: ImageIcon },
    ],
  },
  {
    label: "Business",
    items: [
      { id: "invoices", name: "Invoices", icon: Receipt },
      { id: "reports", name: "Reports", icon: BarChart3 },
    ],
  },
  {
    label: "Settings",
    items: [
      { id: "seo-settings", name: "SEO Settings", icon: SearchCode },
      { id: "website-settings", name: "Website Settings", icon: Settings },
      { id: "roles", name: "User Roles", icon: ShieldCheck },
      { id: "activity-logs", name: "Activity Logs", icon: History },
    ],
  },
];

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const { route, navigate, leads, contactEvents } = useAdmin();
  const newLeadsCount = leads.filter((l) => l.status === "New").length;
  const directClicksCount = contactEvents.length;

  const renderContent = (isMobile: boolean) => {
    const isNarrow = !isMobile && collapsed;

    return (
      <div className="flex flex-col h-full bg-white border-r border-[#E2E7F2]">
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-[#E2E7F2] shrink-0">
          <button
            type="button"
            onClick={() => {
              navigate("dashboard");
              if (isMobile) onCloseMobile();
            }}
            className="inline-flex items-center gap-2.5 min-w-0 cursor-pointer"
          >
            <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" aria-hidden="true">
              <defs>
                <linearGradient id="admMGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#5D8EFF" />
                  <stop offset="100%" stopColor="#7258FF" />
                </linearGradient>
              </defs>
              <path
                d="M4 22V6.5a1.5 1.5 0 012.5-1.1L14 12.2l7.5-6.8A1.5 1.5 0 0124 6.5V22"
                fill="none"
                stroke="url(#admMGrad)"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {!isNarrow && (
              <span className="font-display font-bold text-base tracking-tight text-[#0E1320] truncate">
                MohanInsights
              </span>
            )}
          </button>

          {isMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="w-8 h-8 rounded-lg hover:bg-[#F1F4FA] text-[#526078] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="w-8 h-8 rounded-lg hover:bg-[#F1F4FA] text-[#526078] hover:text-[#0E1320] flex items-center justify-center cursor-pointer shrink-0"
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        {/* Navigation Groups */}
        <nav
          aria-label="Admin navigation"
          className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
        >
          {SIDEBAR_GROUPS.map((group) => (
            <div key={group.label} className="space-y-1">
              {!isNarrow && (
                <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#7A87A0]">
                  {group.label}
                </p>
              )}
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = route === item.id;
                return (
                  <a
                    key={item.id}
                    href={adminRouteToPath(item.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.id);
                      if (isMobile) onCloseMobile();
                    }}
                    title={isNarrow ? item.name : undefined}
                    className={`group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                      active
                        ? "bg-[#EEF2FF] text-[#1D3FD1] border border-[#D4DFFF]"
                        : "text-[#4D5A72] border border-transparent hover:bg-[#F4F6FB] hover:text-[#0E1320]"
                    } ${isNarrow ? "justify-center" : ""}`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? "text-[#2F5BFF]" : "text-[#7A87A0] group-hover:text-[#0E1320]"
                      }`}
                      aria-hidden="true"
                    />
                    {!isNarrow && <span className="truncate flex-1">{item.name}</span>}
                    {!isNarrow && item.id === "leads" && newLeadsCount > 0 && (
                      <span className="ml-auto px-1.5 py-0.5 rounded-full bg-[#2F5BFF] text-white text-[10px] font-mono font-semibold leading-none tabular-nums">
                        {newLeadsCount}
                      </span>
                    )}
                    {!isNarrow && item.id === "contact-activity" && directClicksCount > 0 && (
                      <span className="ml-auto px-1.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-mono font-semibold leading-none tabular-nums">
                        {directClicksCount}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom link back to public site */}
        <div className="p-3 border-t border-[#E2E7F2] shrink-0">
          <a
            href="/"
            title={isNarrow ? "Public Website" : undefined}
            className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[#526078] hover:text-[#0E1320] hover:bg-[#F4F6FB] transition-colors ${
              isNarrow ? "justify-center" : ""
            }`}
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            {!isNarrow && <span className="truncate">Return to Public Site</span>}
          </a>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside
        className={`hidden lg:block fixed top-0 left-0 bottom-0 z-30 transition-[width] duration-200 ${
          collapsed ? "w-[72px]" : "w-[252px]"
        }`}
      >
        {renderContent(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            aria-hidden="true"
          />
          <aside className="relative w-[264px] max-w-[82vw] h-full z-10 shadow-2xl">
            {renderContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
