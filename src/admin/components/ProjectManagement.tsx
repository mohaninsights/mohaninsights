import { useState, useMemo, type FormEvent } from "react";
import { Plus, LayoutGrid, LayoutList, Pencil, Trash2, Eye } from "lucide-react";
import { useAdmin } from "../AdminContext";
import type { AgencyProject, ProjectStatus } from "../types";
import {
  PageHeader,
  AdminModal,
  StatusDotLabel,
  INPUT_CLS,
  LABEL_CLS,
  BTN_PRIMARY,
  BTN_SECONDARY,
} from "./AdminUI";

const STATUSES: ProjectStatus[] = ["Planning", "In Progress", "Review", "Completed", "On Hold"];

const statusTone = (status: ProjectStatus) => {
  if (status === "Completed") return "green" as const;
  if (status === "In Progress") return "blue" as const;
  if (status === "Review") return "violet" as const;
  if (status === "On Hold") return "amber" as const;
  return "slate" as const;
};

export default function ProjectManagement() {
  const { projects, setProjects, clients, team, globalSearch, logActivity, notify, requestConfirm } = useAdmin();
  const [view, setView] = useState<"cards" | "table">("cards");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<AgencyProject | null>(null);
  const [detail, setDetail] = useState<AgencyProject | null>(null);

  const [form, setForm] = useState({
    name: "",
    clientId: clients[0]?.id ?? "",
    serviceType: "Technical & On-Page SEO",
    startDate: "2026-12-25",
    deadline: "2027-02-28",
    status: "Planning" as ProjectStatus,
    progress: 15,
    summary: "",
  });

  const q = globalSearch.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      projects.filter((p) => {
        const matchStatus = statusFilter === "All" || p.status === statusFilter;
        const matchSearch =
          !q || `${p.name} ${p.clientName} ${p.serviceType}`.toLowerCase().includes(q);
        return matchStatus && matchSearch;
      }),
    [projects, statusFilter, q]
  );

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: "",
      clientId: clients[0]?.id ?? "",
      serviceType: "Technical & On-Page SEO",
      startDate: new Date().toISOString().slice(0, 10),
      deadline: "2027-02-28",
      status: "Planning",
      progress: 10,
      summary: "",
    });
    setFormOpen(true);
  };

  const openEdit = (p: AgencyProject) => {
    setEditing(p);
    setForm({
      name: p.name,
      clientId: p.clientId,
      serviceType: p.serviceType,
      startDate: p.startDate,
      deadline: p.deadline,
      status: p.status,
      progress: p.progress,
      summary: p.summary,
    });
    setFormOpen(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const client = clients.find((c) => c.id === form.clientId);
    const clientName = client?.company ?? "Unassigned";

    if (editing) {
      setProjects((prev) =>
        prev.map((p) => (p.id === editing.id ? { ...p, ...form, clientName } : p))
      );
      logActivity(`Updated project ${form.name}`, "Projects");
      notify("Project updated.");
    } else {
      const created: AgencyProject = {
        id: `pr-${Date.now()}`,
        ...form,
        clientName,
        assignedMembers: [team[0]?.name ?? "Mohan Kumar"],
      };
      setProjects((prev) => [created, ...prev]);
      logActivity(`Created project ${form.name}`, "Projects");
      notify("Project added.");
    }
    setFormOpen(false);
  };

  const handleDelete = (p: AgencyProject) => {
    requestConfirm({
      title: "Delete Project",
      description: `Remove "${p.name}" from this session?`,
      onConfirm: () => {
        setProjects((prev) => prev.filter((item) => item.id !== p.id));
        if (detail?.id === p.id) setDetail(null);
        logActivity(`Deleted project ${p.name}`, "Projects");
        notify("Project deleted.", "info");
      },
    });
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Projects"
        subtitle="Monitor SEO engagements, deadlines, assigned team members, and completion progress."
        action={
          <button type="button" onClick={openAdd} className={BTN_PRIMARY}>
            <Plus className="w-4 h-4" />
            New Project
          </button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter projects by status"
          className="rounded-lg bg-[#080C17] border border-white/12 px-3 py-2 text-xs sm:text-sm text-[#F5F7FF]"
        >
          <option value="All">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <div className="inline-flex p-1 rounded-lg bg-[#0C101D] border border-white/10">
          <button
            type="button"
            onClick={() => setView("cards")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
              view === "cards" ? "bg-[#3D6BFF] text-white" : "text-[#929DB8] hover:text-white"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            Cards
          </button>
          <button
            type="button"
            onClick={() => setView("table")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
              view === "table" ? "bg-[#3D6BFF] text-white" : "text-[#929DB8] hover:text-white"
            }`}
          >
            <LayoutList className="w-3.5 h-3.5" />
            Table
          </button>
        </div>
      </div>

      {view === "cards" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((p) => (
            <div key={p.id} className="rounded-xl border border-white/[0.08] bg-[#0C101D] p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display font-semibold text-base text-[#F5F7FF]">{p.name}</h2>
                  <p className="text-xs text-[#929DB8] mt-0.5">{p.clientName} · {p.serviceType}</p>
                </div>
                <StatusDotLabel label={p.status} tone={statusTone(p.status)} />
              </div>

              <p className="text-xs text-[#C3CCE0] leading-relaxed">{p.summary}</p>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-[#7A87A4]">Progress</span>
                  <span className="text-[#F5F7FF] tabular-nums">{p.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#3D6BFF] to-[#7258FF]"
                    style={{ width: `${p.progress}%` }}
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[#7A87A4] tabular-nums">Due {p.deadline}</span>
                <div className="flex items-center gap-1">
                  <button type="button" onClick={() => setDetail(p)} aria-label="View project" className="p-1.5 rounded-md hover:bg-white/[0.08] text-[#929DB8] hover:text-white cursor-pointer">
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => openEdit(p)} aria-label="Edit project" className="p-1.5 rounded-md hover:bg-white/[0.08] text-[#929DB8] hover:text-white cursor-pointer">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => handleDelete(p)} aria-label="Delete project" className="p-1.5 rounded-md hover:bg-rose-500/15 text-[#929DB8] hover:text-rose-400 cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-white/[0.08] bg-[#0C101D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-white/[0.07] text-[11px] font-mono uppercase text-[#7A87A4] bg-[#090D18]">
                  <th className="py-3 px-4 font-medium">Project</th>
                  <th className="py-3 px-4 font-medium">Client</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium">Deadline</th>
                  <th className="py-3 px-4 font-medium text-right">Progress</th>
                  <th className="py-3 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-white/[0.02]">
                    <td className="py-3 px-4 font-medium text-[#F5F7FF]">{p.name}</td>
                    <td className="py-3 px-4 text-xs text-[#C3CCE0]">{p.clientName}</td>
                    <td className="py-3 px-4"><StatusDotLabel label={p.status} tone={statusTone(p.status)} /></td>
                    <td className="py-3 px-4 font-mono text-xs text-[#929DB8] tabular-nums">{p.deadline}</td>
                    <td className="py-3 px-4 font-mono text-xs text-right text-[#F5F7FF] tabular-nums">{p.progress}%</td>
                    <td className="py-3 px-4 text-right">
                      <button type="button" onClick={() => openEdit(p)} className="text-xs text-[#6E96FF] hover:underline mr-3 cursor-pointer">Edit</button>
                      <button type="button" onClick={() => handleDelete(p)} className="text-xs text-rose-400 hover:underline cursor-pointer">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AdminModal isOpen={formOpen} title={editing ? "Edit Project" : "New Project"} onClose={() => setFormOpen(false)}>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className={LABEL_CLS}>Project Name *</label>
            <input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className={INPUT_CLS} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLS}>Client</label>
              <select value={form.clientId} onChange={(e) => setForm((f) => ({ ...f, clientId: e.target.value }))} className={INPUT_CLS}>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>{c.company}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Service Type</label>
              <input value={form.serviceType} onChange={(e) => setForm((f) => ({ ...f, serviceType: e.target.value }))} className={INPUT_CLS} />
            </div>
            <div>
              <label className={LABEL_CLS}>Start Date</label>
              <input type="date" value={form.startDate} onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))} className={INPUT_CLS} />
            </div>
            <div>
              <label className={LABEL_CLS}>Deadline</label>
              <input type="date" value={form.deadline} onChange={(e) => setForm((f) => ({ ...f, deadline: e.target.value }))} className={INPUT_CLS} />
            </div>
            <div>
              <label className={LABEL_CLS}>Status</label>
              <select value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as ProjectStatus }))} className={INPUT_CLS}>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Progress ({form.progress}%)</label>
              <input
                type="range"
                min={0}
                max={100}
                value={form.progress}
                onChange={(e) => setForm((f) => ({ ...f, progress: Number(e.target.value) }))}
                className="w-full accent-[#3D6BFF] mt-2"
              />
            </div>
          </div>
          <div>
            <label className={LABEL_CLS}>Summary</label>
            <textarea rows={3} value={form.summary} onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))} className={INPUT_CLS} />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button type="button" onClick={() => setFormOpen(false)} className={BTN_SECONDARY}>Cancel</button>
            <button type="submit" className={BTN_PRIMARY}>{editing ? "Save Changes" : "Create Project"}</button>
          </div>
        </form>
      </AdminModal>

      <AdminModal isOpen={Boolean(detail)} title={detail?.name ?? ""} subtitle={detail?.clientName} onClose={() => setDetail(null)}>
        {detail && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-3 pb-4 border-b border-white/[0.07]">
              <div><span className="text-xs text-[#7A87A4] block">Service</span>{detail.serviceType}</div>
              <div><span className="text-xs text-[#7A87A4] block">Status</span><StatusDotLabel label={detail.status} tone={statusTone(detail.status)} /></div>
              <div><span className="text-xs text-[#7A87A4] block">Start Date</span><span className="font-mono text-xs">{detail.startDate}</span></div>
              <div><span className="text-xs text-[#7A87A4] block">Deadline</span><span className="font-mono text-xs">{detail.deadline}</span></div>
            </div>
            <div>
              <span className="text-xs text-[#7A87A4] block mb-1">Assigned Team</span>
              <p className="text-[#E2E8F0]">{detail.assignedMembers.join(" · ")}</p>
            </div>
            <div>
              <span className="text-xs text-[#7A87A4] block mb-1">Overview</span>
              <p className="text-[#C3CCE0] leading-relaxed">{detail.summary}</p>
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
}
