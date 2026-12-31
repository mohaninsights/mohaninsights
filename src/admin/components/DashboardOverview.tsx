import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Users,
  Briefcase,
  FolderKanban,
  CheckSquare,
  Plus,
  ArrowRight,
  Calendar,
  Database,
  Loader2,
  FileEdit,
  FileText,
  Layers,
  Grid2x2,
  BookOpen,
  PhoneCall,
  MessageCircle,
  Mail,
} from "lucide-react";
import { useAdmin } from "../AdminContext";
import { LEAD_ACQUISITION_SERIES } from "../mockData";
import { BTN_PRIMARY, BTN_SECONDARY, StatusDotLabel } from "./AdminUI";

const PIE_COLORS: Record<string, string> = {
  Planning: "#6E91FF",
  "In Progress": "#3D6BFF",
  Review: "#8B6CFF",
  Completed: "#22C55E",
  "On Hold": "#F59E0B",
};

export default function DashboardOverview() {
  const {
    leads,
    clients,
    projects,
    tasks,
    activities,
    blogPosts,
    contactEvents,
    navigate,
    isSeeded,
    isSeeding,
    seedStarterData,
  } = useAdmin();

  const callClicks = contactEvents.filter((e) => e.channel === "Call").length;
  const whatsappClicks = contactEvents.filter((e) => e.channel === "WhatsApp").length;
  const emailClicks = contactEvents.filter((e) => e.channel === "Email").length;

  const activeClientsCount = clients.filter((c) => c.status === "Active" || c.status === "Onboarding").length;
  const activeProjectsCount = projects.filter((p) => p.status !== "Completed").length;
  const pendingTasksCount = tasks.filter((t) => t.status !== "Done").length;

  const statusBreakdown = ["Planning", "In Progress", "Review", "Completed", "On Hold"]
    .map((status) => ({
      name: status,
      value: projects.filter((p) => p.status === status).length,
    }))
    .filter((d) => d.value > 0);

  const upcomingTasks = [...tasks]
    .filter((t) => t.status !== "Done")
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 4);

  const newLeadsCount = leads.filter((l) => l.status === "New").length;
  const recentLeads = [...leads]
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""))
    .slice(0, 5);

  const summaryCards = [
    {
      label: "Total Leads",
      value: leads.length,
      note:
        newLeadsCount > 0
          ? `${newLeadsCount} new ${newLeadsCount === 1 ? "enquiry" : "enquiries"} awaiting review`
          : `${leads.filter((l) => l.status === "Qualified" || l.status === "Proposal Sent").length} active in pipeline`,
      icon: Users,
      route: "leads" as const,
      accent: "text-[#6E96FF]",
    },
    {
      label: "Active Clients",
      value: activeClientsCount,
      note: `${clients.length} total profiles`,
      icon: Briefcase,
      route: "clients" as const,
      accent: "text-[#9B87FF]",
    },
    {
      label: "Active Projects",
      value: activeProjectsCount,
      note: `${projects.length} total tracked`,
      icon: FolderKanban,
      route: "projects" as const,
      accent: "text-[#6E96FF]",
    },
    {
      label: "Pending Tasks",
      value: pendingTasksCount,
      note: `${tasks.filter((t) => t.priority === "Urgent" && t.status !== "Done").length} urgent`,
      icon: CheckSquare,
      route: "tasks" as const,
      accent: "text-amber-400",
    },
  ];

  const leadTone = (status: string) => {
    if (status === "Converted") return "green" as const;
    if (status === "Lost") return "red" as const;
    if (status === "Proposal Sent" || status === "Qualified") return "blue" as const;
    if (status === "Contacted") return "violet" as const;
    return "slate" as const;
  };

  return (
    <div className="space-y-6">
      {/* Header + Quick Actions */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#F5F7FF]">
            Welcome back, Mohan
          </h1>
          <p className="text-sm text-[#929DB8]">
            Here&apos;s what&apos;s happening with your agency today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button type="button" onClick={() => navigate("blog")} className={BTN_PRIMARY}>
            <Plus className="w-4 h-4" />
            New Blog Post
          </button>
          <button type="button" onClick={() => navigate("pages")} className={BTN_SECONDARY}>
            <FileText className="w-4 h-4" />
            Edit Pages
          </button>
          <button type="button" onClick={() => navigate("leads")} className={BTN_SECONDARY}>
            Add Lead
          </button>
        </div>
      </div>

      {/* Live Website CMS Quick Hub */}
      <div className="rounded-2xl border border-[#D4DFFF] bg-gradient-to-r from-[#F4F7FF] via-white to-[#EEF2FF] p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display font-bold text-base text-[#0E1320]">
              Live Website Control Center
            </h2>
            <p className="text-xs text-[#526078]">
              Any edit saved as Published syncs straight to your public website via Firestore.
            </p>
          </div>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-semibold text-[#2F5BFF] hover:underline whitespace-nowrap"
          >
            Open Live Site ↗
          </a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {[
            { label: "Blogs", desc: `${blogPosts.filter((b) => b.status === "Published").length} published`, route: "blog" as const, icon: FileEdit },
            { label: "Pages Content", desc: "All 8 live pages", route: "pages" as const, icon: FileText },
            { label: "Services", desc: "Home & /services", route: "services" as const, icon: Layers },
            { label: "Our Work", desc: "Portfolio grid", route: "portfolio" as const, icon: Grid2x2 },
            { label: "Case Studies", desc: "Detailed stories", route: "case-studies" as const, icon: BookOpen },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => navigate(item.route)}
                className="text-left rounded-xl border border-[#DCE2EE] bg-white hover:border-[#2F5BFF]/60 p-3.5 transition-colors cursor-pointer space-y-1.5 shadow-[0_4px_14px_-10px_rgba(14,19,32,0.12)]"
              >
                <Icon className="w-4 h-4 text-[#2F5BFF]" aria-hidden="true" />
                <p className="font-display font-semibold text-sm text-[#0E1320]">{item.label}</p>
                <p className="text-[11px] text-[#64728A]">{item.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* One-time Firestore Starter Data Setup */}
      {!isSeeded && leads.length === 0 && blogPosts.length === 0 && (
        <div className="rounded-xl border border-[#3D6BFF]/30 bg-[#3D6BFF]/[0.07] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Database className="w-5 h-5 shrink-0 mt-0.5 text-[#7AA2FF]" aria-hidden="true" />
            <div className="space-y-0.5">
              <p className="text-sm font-display font-semibold text-[#F5F7FF]">
                Your Firestore database is connected and empty
              </p>
              <p className="text-xs text-[#A5B6D9] leading-relaxed">
                Load the starter sample records (including CRM leads, projects, services, and two SEO blog posts) into Firestore in one click, or start adding real entries manually.
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={isSeeding}
            onClick={() => void seedStarterData()}
            className={BTN_PRIMARY + " disabled:opacity-60"}
          >
            {isSeeding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
            {isSeeding ? "Initializing..." : "Load Starter Data"}
          </button>
        </div>
      )}

      {/* 4 Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => navigate(card.route)}
              className="text-left rounded-xl border border-white/[0.08] bg-[#0C101D] hover:border-[#3D6BFF]/40 p-5 transition-colors cursor-pointer space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#929DB8]">{card.label}</span>
                <Icon className={`w-4 h-4 ${card.accent}`} aria-hidden="true" />
              </div>
              <div className="font-display font-bold text-3xl text-[#F5F7FF] tabular-nums leading-none">
                {card.value}
              </div>
              <p className="text-xs text-[#7A87A4]">{card.note}</p>
            </button>
          );
        })}
      </div>

      {/* Direct Call / WhatsApp / Email Interactions Strip */}
      <div className="rounded-xl border border-[#DCE2EE] bg-white p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_4px_14px_-10px_rgba(14,19,32,0.12)]">
        <div className="space-y-0.5">
          <p className="font-display font-semibold text-sm text-[#0E1320]">
            Direct Visitor Contacts (Call / WhatsApp / Mail)
          </p>
          <p className="text-xs text-[#64728A]">
            Live clicks tracked automatically across every page of your website.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-[#2F5BFF]">
              <PhoneCall className="w-4 h-4" />
            </span>
            <div>
              <p className="font-display font-bold text-base text-[#0E1320] leading-none tabular-nums">
                {callClicks}
              </p>
              <p className="text-[11px] text-[#64728A]">Calls</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <MessageCircle className="w-4 h-4" />
            </span>
            <div>
              <p className="font-display font-bold text-base text-[#0E1320] leading-none tabular-nums">
                {whatsappClicks}
              </p>
              <p className="text-[11px] text-[#64728A]">WhatsApp</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
              <Mail className="w-4 h-4" />
            </span>
            <div>
              <p className="font-display font-bold text-base text-[#0E1320] leading-none tabular-nums">
                {emailClicks}
              </p>
              <p className="text-[11px] text-[#64728A]">Emails</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("contact-activity")}
            className={BTN_SECONDARY + " !py-2 !px-3.5 text-xs"}
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Lead Acquisition Chart */}
        <div className="lg:col-span-8 rounded-xl border border-white/[0.08] bg-[#0C101D] p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <div>
              <h2 className="font-display font-semibold text-base text-[#F5F7FF]">
                Lead Acquisition (Sample Trend)
              </h2>
              <p className="text-xs text-[#7A87A4] mt-0.5">
                Total enquiries vs. qualified opportunities over the last 6 months
              </p>
            </div>
            <span className="text-[11px] font-mono text-[#7A87A4]">Demo data</span>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={LEAD_ACQUISITION_SERIES} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
                <defs>
                  <linearGradient id="leadFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3D6BFF" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#3D6BFF" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="qualFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7258FF" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#7258FF" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke="#7A87A4" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#7A87A4" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0D1221",
                    borderColor: "rgba(110,145,255,0.28)",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "#F5F7FF",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="leads"
                  name="Total Leads"
                  stroke="#3D6BFF"
                  strokeWidth={2}
                  fill="url(#leadFill)"
                />
                <Area
                  type="monotone"
                  dataKey="qualified"
                  name="Qualified"
                  stroke="#8B6CFF"
                  strokeWidth={2}
                  fill="url(#qualFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Status Donut */}
        <div className="lg:col-span-4 rounded-xl border border-white/[0.08] bg-[#0C101D] p-5 sm:p-6 flex flex-col">
          <div className="mb-4">
            <h2 className="font-display font-semibold text-base text-[#F5F7FF]">
              Project Status
            </h2>
            <p className="text-xs text-[#7A87A4] mt-0.5">Live session breakdown</p>
          </div>

          <div className="h-[190px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusBreakdown}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={3}
                  stroke="none"
                >
                  {statusBreakdown.map((entry) => (
                    <Cell key={entry.name} fill={PIE_COLORS[entry.name] ?? "#3D6BFF"} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0D1221",
                    borderColor: "rgba(110,145,255,0.28)",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "#F5F7FF",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-auto pt-3 space-y-2 border-t border-white/[0.06]">
            {statusBreakdown.map((entry) => (
              <div key={entry.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-[#C3CCE0]">
                  <span
                    className="w-2.5 h-2.5 rounded-sm shrink-0"
                    style={{ backgroundColor: PIE_COLORS[entry.name] ?? "#3D6BFF" }}
                  />
                  {entry.name}
                </span>
                <span className="font-mono tabular-nums text-[#F5F7FF]">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Operational Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Recent Enquiries */}
        <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-[#0C101D] overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
            <h2 className="font-display font-semibold text-sm text-[#F5F7FF]">
              Recent Enquiries
            </h2>
            <button
              type="button"
              onClick={() => navigate("leads")}
              className="inline-flex items-center gap-1 text-xs text-[#6E96FF] hover:underline cursor-pointer"
            >
              View CRM
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {recentLeads.length === 0 ? (
              <div className="px-5 py-8 text-center text-xs text-[#7A87A4]">
                No enquiries yet. Submissions from /contact appear here automatically.
              </div>
            ) : (
              recentLeads.map((lead) => (
                <button
                  key={lead.id}
                  type="button"
                  onClick={() => navigate("leads")}
                  className="w-full text-left px-5 py-3.5 hover:bg-white/[0.03] transition-colors flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-sm font-medium text-[#F5F7FF] truncate">{lead.name}</p>
                    <p className="text-xs text-[#929DB8] truncate">{lead.email}</p>
                    <p className="text-[11px] text-[#7AA2FF] truncate">
                      {lead.service}
                      {lead.createdAt ? ` · ${lead.createdAt.slice(0, 10)}` : ""}
                    </p>
                  </div>
                  <StatusDotLabel label={lead.status} tone={leadTone(lead.status)} />
                </button>
              ))
            )}
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="lg:col-span-4 rounded-xl border border-white/[0.08] bg-[#0C101D] overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
            <h2 className="font-display font-semibold text-sm text-[#F5F7FF]">
              Upcoming Deadlines
            </h2>
            <button
              type="button"
              onClick={() => navigate("tasks")}
              className="inline-flex items-center gap-1 text-xs text-[#6E96FF] hover:underline cursor-pointer"
            >
              All tasks
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {upcomingTasks.map((task) => (
              <div key={task.id} className="px-5 py-3.5 space-y-1">
                <p className="text-sm font-medium text-[#F5F7FF] truncate">{task.title}</p>
                <div className="flex items-center justify-between gap-2 text-xs text-[#7A87A4]">
                  <span className="truncate">{task.assignedTo}</span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums shrink-0">
                    <Calendar className="w-3 h-3" />
                    {task.dueDate}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="lg:col-span-3 rounded-xl border border-white/[0.08] bg-[#0C101D] overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
            <h2 className="font-display font-semibold text-sm text-[#F5F7FF]">
              Recent Activity
            </h2>
            <button
              type="button"
              onClick={() => navigate("activity-logs")}
              className="text-xs text-[#6E96FF] hover:underline cursor-pointer"
            >
              Log
            </button>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {activities.slice(0, 4).map((act) => (
              <div key={act.id} className="px-5 py-3.5 space-y-0.5">
                <p className="text-xs text-[#E2E8F0] leading-snug">{act.action}</p>
                <p className="text-[10px] font-mono text-[#7A87A4]">
                  {act.module} · {act.timestamp}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
