import { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import { Info } from "lucide-react";
import { useAdmin } from "../AdminContext";
import type { LeadStatus } from "../types";
import { PageHeader } from "./AdminUI";

const LEAD_STAGES: LeadStatus[] = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal Sent",
  "Converted",
  "Lost",
];

const TOOLTIP_STYLE = {
  backgroundColor: "#0D1324",
  border: "1px solid rgba(110, 145, 255, 0.25)",
  borderRadius: "10px",
  color: "#F5F7FF",
  fontSize: "12px",
};

export default function Reports() {
  const { leads, projects, clients, tasks, team } = useAdmin();

  const leadStageData = useMemo(() => {
    const colors = ["#3D6BFF", "#5C83FF", "#7258FF", "#8F73FF", "#34D399", "#F87171"];
    return LEAD_STAGES.map((stage, i) => ({
      stage,
      count: leads.filter((l) => l.status === stage).length,
      color: colors[i],
    }));
  }, [leads]);

  const projectProgressData = useMemo(
    () =>
      projects.map((p) => ({
        name: p.name.length > 22 ? `${p.name.slice(0, 22)}…` : p.name,
        progress: p.progress,
        status: p.status,
      })),
    [projects]
  );

  const clientActivityData = useMemo(
    () =>
      clients.map((c) => ({
        client: c.company,
        projects: projects.filter((p) => p.clientId === c.id).length,
        notes: c.notes.length,
        documents: c.documents.length,
        status: c.status,
      })),
    [clients, projects]
  );

  const teamWorkloadData = useMemo(
    () =>
      team.map((member) => {
        const firstName = member.name.split(" ")[0];
        const openTasks = tasks.filter(
          (t) => t.assignedTo.toLowerCase().includes(firstName.toLowerCase()) && t.status !== "Done"
        ).length;
        const assignedProjects = projects.filter((p) =>
          p.assignedMembers.some((m) => m.toLowerCase().includes(firstName.toLowerCase()))
        ).length;
        return {
          name: firstName,
          openTasks,
          assignedProjects,
        };
      }),
    [team, tasks, projects]
  );

  const conversionRate = useMemo(() => {
    if (leads.length === 0) return "0.0";
    const converted = leads.filter((l) => l.status === "Converted").length;
    return ((converted / leads.length) * 100).toFixed(1);
  }, [leads]);

  const avgProgress = useMemo(() => {
    if (projects.length === 0) return 0;
    return Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length);
  }, [projects]);

  return (
    <>
      <PageHeader
        title="Reports & Analytics"
        subtitle="Visual summaries derived live from this session's agency prototype data."
      />

      <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-[#0B1120] px-4 py-3 text-xs text-[#9AA6C2]">
        <Info className="w-4 h-4 text-[#6B95FF] shrink-0 mt-0.5" />
        <span>
          Charts reflect demonstration data currently loaded in this session. Connect your database and analytics APIs for real historical reporting.
        </span>
      </div>

      {/* Top KPI Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-5">
          <p className="text-xs text-[#8C98B5]">Lead Conversion</p>
          <p className="font-display font-bold text-2xl text-[#F5F7FF] mt-2 tabular-nums">
            {conversionRate}%
          </p>
          <p className="text-xs text-[#6B7A99] mt-1">Demo pipeline ratio</p>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-5">
          <p className="text-xs text-[#8C98B5]">Avg Project Progress</p>
          <p className="font-display font-bold text-2xl text-[#F5F7FF] mt-2 tabular-nums">
            {avgProgress}%
          </p>
          <p className="text-xs text-[#6B7A99] mt-1">Across {projects.length} projects</p>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-5">
          <p className="text-xs text-[#8C98B5]">Open Tasks</p>
          <p className="font-display font-bold text-2xl text-[#F5F7FF] mt-2 tabular-nums">
            {tasks.filter((t) => t.status !== "Done").length}
          </p>
          <p className="text-xs text-[#6B7A99] mt-1">
            {tasks.filter((t) => t.status === "Done").length} completed
          </p>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-5">
          <p className="text-xs text-[#8C98B5]">Active Clients</p>
          <p className="font-display font-bold text-2xl text-[#F5F7FF] mt-2 tabular-nums">
            {clients.filter((c) => c.status === "Active").length}
          </p>
          <p className="text-xs text-[#6B7A99] mt-1">Out of {clients.length} accounts</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Lead Conversion Funnel */}
        <div className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-5">
          <div className="mb-4">
            <h2 className="font-display font-semibold text-base text-[#F5F7FF]">
              Lead Conversion Breakdown
            </h2>
            <p className="text-xs text-[#8C98B5] mt-0.5">Count of leads in each pipeline stage</p>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leadStageData} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis
                  dataKey="stage"
                  stroke="#7D8AA8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  stroke="#7D8AA8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={42}>
                  {leadStageData.map((entry) => (
                    <Cell key={entry.stage} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Team Workload */}
        <div className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-5">
          <div className="mb-4">
            <h2 className="font-display font-semibold text-base text-[#F5F7FF]">
              Team Workload
            </h2>
            <p className="text-xs text-[#8C98B5] mt-0.5">Open tasks and assigned projects per member</p>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teamWorkloadData} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#7D8AA8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  stroke="#7D8AA8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                <Bar dataKey="openTasks" name="Open Tasks" fill="#3D6BFF" radius={[5, 5, 0, 0]} maxBarSize={28} />
                <Bar
                  dataKey="assignedProjects"
                  name="Projects"
                  fill="#7258FF"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={28}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Progress */}
        <div className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-5">
          <div className="mb-4">
            <h2 className="font-display font-semibold text-base text-[#F5F7FF]">
              Project Progress Report
            </h2>
            <p className="text-xs text-[#8C98B5] mt-0.5">Completion percentage across active work</p>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={projectProgressData}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  stroke="#7D8AA8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v}%`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={130}
                  stroke="#A5B1CA"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={TOOLTIP_STYLE}
                  formatter={(v) => [`${v}%`, "Progress"]}
                  cursor={{ fill: "rgba(255,255,255,0.04)" }}
                />
                <Bar dataKey="progress" fill="#3D6BFF" radius={[0, 6, 6, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Client Activity Breakdown */}
        <div className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-5 overflow-hidden">
          <div className="mb-4">
            <h2 className="font-display font-semibold text-base text-[#F5F7FF]">
              Client Activity Summary
            </h2>
            <p className="text-xs text-[#8C98B5] mt-0.5">Linked projects, notes, and documents</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.07] text-[11px] uppercase tracking-[0.06em] text-[#7D8AA8]">
                  <th className="py-2.5 pr-4 font-medium">Client</th>
                  <th className="py-2.5 px-3 font-medium">Status</th>
                  <th className="py-2.5 px-3 font-medium text-right">Projects</th>
                  <th className="py-2.5 px-3 font-medium text-right">Notes</th>
                  <th className="py-2.5 pl-3 font-medium text-right">Docs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {clientActivityData.map((row) => (
                  <tr key={row.client}>
                    <td className="py-3 pr-4 font-medium text-[#F5F7FF] whitespace-nowrap">
                      {row.client}
                    </td>
                    <td className="py-3 px-3 text-xs text-[#9AA6C2] whitespace-nowrap">
                      {row.status}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-[#DCE6FF]">
                      {row.projects}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-[#A5B1CA]">
                      {row.notes}
                    </td>
                    <td className="py-3 pl-3 text-right font-mono tabular-nums text-[#A5B1CA]">
                      {row.documents}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
