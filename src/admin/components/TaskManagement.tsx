import { useState, useMemo, type FormEvent } from "react";
import { Plus, LayoutList, Columns3, Pencil, Trash2 } from "lucide-react";
import { useAdmin } from "../AdminContext";
import type { AgencyTask, TaskPriority, TaskStatus } from "../types";
import {
  PageHeader,
  AdminModal,
  StatusDotLabel,
  INPUT_CLS,
  LABEL_CLS,
  BTN_PRIMARY,
  BTN_SECONDARY,
} from "./AdminUI";

const PRIORITIES: TaskPriority[] = ["Low", "Medium", "High", "Urgent"];
const STATUSES: TaskStatus[] = ["To Do", "In Progress", "Review", "Done"];

const priorityTone = (p: TaskPriority) => {
  if (p === "Urgent") return "red" as const;
  if (p === "High") return "amber" as const;
  if (p === "Medium") return "blue" as const;
  return "slate" as const;
};

export default function TaskManagement() {
  const { tasks, setTasks, projects, team, globalSearch, logActivity, notify, requestConfirm } = useAdmin();
  const [view, setView] = useState<"list" | "kanban">("list");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<AgencyTask | null>(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    assignedTo: team[0]?.name ?? "Mohan Kumar",
    projectId: projects[0]?.id ?? "",
    priority: "Medium" as TaskPriority,
    dueDate: "2026-12-30",
    status: "To Do" as TaskStatus,
  });

  const q = globalSearch.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      tasks.filter((t) => {
        const matchP = priorityFilter === "All" || t.priority === priorityFilter;
        const matchQ = !q || `${t.title} ${t.projectName} ${t.assignedTo}`.toLowerCase().includes(q);
        return matchP && matchQ;
      }),
    [tasks, priorityFilter, q]
  );

  const openAdd = () => {
    setEditing(null);
    setForm({
      title: "",
      description: "",
      assignedTo: team[0]?.name ?? "Mohan Kumar",
      projectId: projects[0]?.id ?? "",
      priority: "Medium",
      dueDate: "2026-12-30",
      status: "To Do",
    });
    setFormOpen(true);
  };

  const openEdit = (t: AgencyTask) => {
    setEditing(t);
    setForm({
      title: t.title,
      description: t.description,
      assignedTo: t.assignedTo,
      projectId: t.projectId,
      priority: t.priority,
      dueDate: t.dueDate,
      status: t.status,
    });
    setFormOpen(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const project = projects.find((p) => p.id === form.projectId);
    const projectName = project?.name ?? "General";

    if (editing) {
      setTasks((prev) => prev.map((t) => (t.id === editing.id ? { ...t, ...form, projectName } : t)));
      logActivity(`Updated task "${form.title}"`, "Tasks");
      notify("Task updated.");
    } else {
      const created: AgencyTask = { id: `tk-${Date.now()}`, ...form, projectName };
      setTasks((prev) => [created, ...prev]);
      logActivity(`Created task "${form.title}"`, "Tasks");
      notify("Task created.");
    }
    setFormOpen(false);
  };

  const moveTask = (id: string, status: TaskStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    logActivity(`Changed task status to ${status}`, "Tasks");
    notify(`Task moved to ${status}.`, "info");
  };

  const handleDelete = (t: AgencyTask) => {
    requestConfirm({
      title: "Delete Task",
      description: `Remove "${t.title}" from this session?`,
      onConfirm: () => {
        setTasks((prev) => prev.filter((item) => item.id !== t.id));
        logActivity(`Deleted task "${t.title}"`, "Tasks");
        notify("Task deleted.", "info");
      },
    });
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Tasks"
        subtitle="Manage SEO deliverables, priorities, owners, and due dates across projects."
        action={
          <button type="button" onClick={openAdd} className={BTN_PRIMARY}>
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          aria-label="Filter by priority"
          className="rounded-lg bg-[#080C17] border border-white/12 px-3 py-2 text-xs sm:text-sm text-[#F5F7FF]"
        >
          <option value="All">All priorities</option>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        <div className="inline-flex p-1 rounded-lg bg-[#0C101D] border border-white/10">
          <button
            type="button"
            onClick={() => setView("list")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
              view === "list" ? "bg-[#3D6BFF] text-white" : "text-[#929DB8] hover:text-white"
            }`}
          >
            <LayoutList className="w-3.5 h-3.5" />
            List
          </button>
          <button
            type="button"
            onClick={() => setView("kanban")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
              view === "kanban" ? "bg-[#3D6BFF] text-white" : "text-[#929DB8] hover:text-white"
            }`}
          >
            <Columns3 className="w-3.5 h-3.5" />
            Kanban
          </button>
        </div>
      </div>

      {view === "list" ? (
        <div className="rounded-xl border border-white/[0.08] bg-[#0C101D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="border-b border-white/[0.07] text-[11px] font-mono uppercase text-[#7A87A4] bg-[#090D18]">
                  <th className="py-3 px-4 font-medium">Task</th>
                  <th className="py-3 px-4 font-medium">Project</th>
                  <th className="py-3 px-4 font-medium">Assigned</th>
                  <th className="py-3 px-4 font-medium">Priority</th>
                  <th className="py-3 px-4 font-medium">Due Date</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {filtered.map((t) => (
                  <tr key={t.id} className="hover:bg-white/[0.02]">
                    <td className="py-3 px-4">
                      <p className="font-medium text-[#F5F7FF]">{t.title}</p>
                      <p className="text-xs text-[#7A87A4] truncate max-w-xs">{t.description}</p>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#C3CCE0]">{t.projectName}</td>
                    <td className="py-3 px-4 text-xs text-[#C3CCE0]">{t.assignedTo}</td>
                    <td className="py-3 px-4"><StatusDotLabel label={t.priority} tone={priorityTone(t.priority)} /></td>
                    <td className="py-3 px-4 font-mono text-xs text-[#929DB8] tabular-nums">{t.dueDate}</td>
                    <td className="py-3 px-4">
                      <select
                        value={t.status}
                        onChange={(e) => moveTask(t.id, e.target.value as TaskStatus)}
                        aria-label={`Status for ${t.title}`}
                        className="rounded bg-[#080C17] border border-white/10 px-2 py-1 text-xs text-[#E2E8F0]"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <button type="button" onClick={() => openEdit(t)} aria-label="Edit task" className="p-1.5 rounded hover:bg-white/[0.08] text-[#929DB8] hover:text-white cursor-pointer">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button type="button" onClick={() => handleDelete(t)} aria-label="Delete task" className="p-1.5 rounded hover:bg-rose-500/15 text-[#929DB8] hover:text-rose-400 cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
          {STATUSES.map((status) => {
            const items = filtered.filter((t) => t.status === status);
            return (
              <div key={status} className="rounded-xl border border-white/[0.08] bg-[#0A0E19] p-3.5 space-y-3 min-h-[220px]">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                  <span className="font-display font-semibold text-xs text-[#F5F7FF]">{status}</span>
                  <span className="font-mono text-xs text-[#7A87A4] tabular-nums">{items.length}</span>
                </div>
                {items.map((t) => (
                  <div key={t.id} className="rounded-lg border border-white/[0.08] bg-[#0E1322] p-3.5 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-xs text-[#F5F7FF] leading-snug">{t.title}</p>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <StatusDotLabel label={t.priority} tone={priorityTone(t.priority)} />
                      <span className="font-mono text-[#7A87A4] tabular-nums">{t.dueDate}</span>
                    </div>
                    <p className="text-[11px] text-[#8C98B5] truncate">{t.assignedTo} · {t.projectName}</p>
                    <select
                      value={t.status}
                      onChange={(e) => moveTask(t.id, e.target.value as TaskStatus)}
                      className="w-full rounded bg-[#080C17] border border-white/10 px-2 py-1 text-[11px] text-[#C3CCE0]"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}

      <AdminModal isOpen={formOpen} title={editing ? "Edit Task" : "Add Task"} onClose={() => setFormOpen(false)}>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className={LABEL_CLS}>Task Title *</label>
            <input required value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className={INPUT_CLS} />
          </div>
          <div>
            <label className={LABEL_CLS}>Description</label>
            <textarea rows={3} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className={INPUT_CLS} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLS}>Project</label>
              <select value={form.projectId} onChange={(e) => setForm((f) => ({ ...f, projectId: e.target.value }))} className={INPUT_CLS}>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Assigned Member</label>
              <select value={form.assignedTo} onChange={(e) => setForm((f) => ({ ...f, assignedTo: e.target.value }))} className={INPUT_CLS}>
                {team.map((m) => (
                  <option key={m.id} value={m.name}>{m.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Priority</label>
              <select value={form.priority} onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value as TaskPriority }))} className={INPUT_CLS}>
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Due Date</label>
              <input type="date" value={form.dueDate} onChange={(e) => setForm((f) => ({ ...f, dueDate: e.target.value }))} className={INPUT_CLS} />
            </div>
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button type="button" onClick={() => setFormOpen(false)} className={BTN_SECONDARY}>Cancel</button>
            <button type="submit" className={BTN_PRIMARY}>{editing ? "Save Changes" : "Create Task"}</button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
