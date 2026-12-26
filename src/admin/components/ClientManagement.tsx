import { useState, useMemo, type FormEvent } from "react";
import { Plus, Search, ArrowLeft, ExternalLink, FileText, Pencil, Trash2 } from "lucide-react";
import { useAdmin } from "../AdminContext";
import type { Client } from "../types";
import {
  PageHeader,
  AdminModal,
  StatusDotLabel,
  INPUT_CLS,
  LABEL_CLS,
  BTN_PRIMARY,
  BTN_SECONDARY,
} from "./AdminUI";

const EMPTY_CLIENT = {
  name: "",
  company: "",
  country: "United Kingdom",
  email: "",
  phone: "",
  website: "",
  status: "Onboarding" as Client["status"],
};

export default function ClientManagement() {
  const {
    clients,
    setClients,
    projects,
    tasks,
    activities,
    globalSearch,
    logActivity,
    notify,
    requestConfirm,
  } = useAdmin();

  const [search, setSearch] = useState("");
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [detailTab, setDetailTab] = useState<"overview" | "projects" | "tasks" | "notes" | "documents" | "activity">("overview");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Client | null>(null);
  const [form, setForm] = useState(EMPTY_CLIENT);
  const [newNote, setNewNote] = useState("");

  const effectiveSearch = (search || globalSearch).trim().toLowerCase();

  const filtered = useMemo(() => {
    return clients.filter(
      (c) =>
        !effectiveSearch ||
        `${c.name} ${c.company} ${c.country} ${c.email}`.toLowerCase().includes(effectiveSearch)
    );
  }, [clients, effectiveSearch]);

  const selectedClient = clients.find((c) => c.id === selectedClientId) ?? null;

  const clientTone = (status: Client["status"]) => {
    if (status === "Active") return "green" as const;
    if (status === "Onboarding") return "blue" as const;
    if (status === "Paused") return "amber" as const;
    return "slate" as const;
  };

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_CLIENT);
    setFormOpen(true);
  };

  const openEdit = (c: Client) => {
    setEditing(c);
    setForm({
      name: c.name,
      company: c.company,
      country: c.country,
      email: c.email,
      phone: c.phone,
      website: c.website,
      status: c.status,
    });
    setFormOpen(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.company.trim()) {
      notify("Client name and company are required.", "warning");
      return;
    }
    if (editing) {
      setClients((prev) => prev.map((c) => (c.id === editing.id ? { ...c, ...form } : c)));
      logActivity(`Updated client ${form.company}`, "Clients");
      notify("Client updated.");
    } else {
      const created: Client = {
        id: `cl-${Date.now()}`,
        ...form,
        joinedDate: new Date().toISOString().slice(0, 10),
        notes: [],
        documents: [],
      };
      setClients((prev) => [created, ...prev]);
      logActivity(`Added client ${form.company}`, "Clients");
      notify("Client profile created.");
    }
    setFormOpen(false);
  };

  const handleAddNote = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedClient || !newNote.trim()) return;
    const note = {
      id: `n-${Date.now()}`,
      text: newNote.trim(),
      author: "Mohan Kumar",
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setClients((prev) =>
      prev.map((c) => (c.id === selectedClient.id ? { ...c, notes: [note, ...c.notes] } : c))
    );
    setNewNote("");
    logActivity(`Added note to ${selectedClient.company}`, "Clients");
    notify("Note saved for this session.");
  };

  const handleDelete = (c: Client) => {
    requestConfirm({
      title: "Delete Client Profile",
      description: `Remove ${c.company} from this session?`,
      onConfirm: () => {
        setClients((prev) => prev.filter((item) => item.id !== c.id));
        if (selectedClientId === c.id) setSelectedClientId(null);
        logActivity(`Deleted client ${c.company}`, "Clients");
        notify("Client removed.", "info");
      },
    });
  };

  if (selectedClient) {
    const clientProjects = projects.filter((p) => p.clientId === selectedClient.id);
    const projectIds = new Set(clientProjects.map((p) => p.id));
    const clientTasks = tasks.filter((t) => projectIds.has(t.projectId));

    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => setSelectedClientId(null)}
          className="inline-flex items-center gap-1.5 text-sm text-[#929DB8] hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Clients
        </button>

        <div className="rounded-xl border border-white/[0.08] bg-[#0C101D] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display font-bold text-2xl text-[#F5F7FF]">
                {selectedClient.company}
              </h1>
              <StatusDotLabel label={selectedClient.status} tone={clientTone(selectedClient.status)} />
            </div>
            <p className="text-sm text-[#929DB8]">
              {selectedClient.name} · {selectedClient.country} · Joined {selectedClient.joinedDate}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => openEdit(selectedClient)} className={BTN_SECONDARY}>
              <Pencil className="w-3.5 h-3.5" />
              Edit Profile
            </button>
          </div>
        </div>

        {/* Profile Tabs */}
        <div className="flex flex-wrap gap-1 border-b border-white/[0.08] pb-0">
          {(["overview", "projects", "tasks", "notes", "documents", "activity"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setDetailTab(tab)}
              className={`px-4 py-2.5 text-xs sm:text-sm font-medium capitalize border-b-2 transition-colors cursor-pointer ${
                detailTab === tab
                  ? "border-[#3D6BFF] text-[#F5F7FF]"
                  : "border-transparent text-[#8C98B5] hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {detailTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-white/[0.08] bg-[#0C101D] p-5 space-y-3 text-sm">
              <h2 className="font-display font-semibold text-base text-[#F5F7FF]">Contact Details</h2>
              <p><span className="text-[#7A87A4]">Email:</span> <span className="text-[#E2E8F0]">{selectedClient.email}</span></p>
              <p><span className="text-[#7A87A4]">Phone:</span> <span className="text-[#E2E8F0]">{selectedClient.phone || "—"}</span></p>
              <p className="flex items-center gap-1.5">
                <span className="text-[#7A87A4]">Website:</span>
                {selectedClient.website ? (
                  <a href={selectedClient.website} target="_blank" rel="noopener noreferrer" className="text-[#6E96FF] hover:underline inline-flex items-center gap-1">
                    {selectedClient.website}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-[#929DB8]">—</span>
                )}
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#0C101D] p-5 grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-[#7A87A4]">Active Projects</span>
                <p className="font-display font-bold text-3xl text-[#F5F7FF] tabular-nums mt-1">
                  {clientProjects.length}
                </p>
              </div>
              <div>
                <span className="text-xs text-[#7A87A4]">Open Tasks</span>
                <p className="font-display font-bold text-3xl text-[#F5F7FF] tabular-nums mt-1">
                  {clientTasks.filter((t) => t.status !== "Done").length}
                </p>
              </div>
            </div>
          </div>
        )}

        {detailTab === "projects" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {clientProjects.length === 0 ? (
              <p className="text-sm text-[#8C98B5]">No projects assigned to this client yet.</p>
            ) : (
              clientProjects.map((p) => (
                <div key={p.id} className="rounded-xl border border-white/[0.08] bg-[#0C101D] p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-semibold text-base text-[#F5F7FF]">{p.name}</h3>
                    <span className="font-mono text-xs text-[#6E96FF] tabular-nums">{p.progress}%</span>
                  </div>
                  <p className="text-xs text-[#929DB8]">{p.serviceType} · Due {p.deadline}</p>
                  <p className="text-xs text-[#C3CCE0]">{p.summary}</p>
                </div>
              ))
            )}
          </div>
        )}

        {detailTab === "tasks" && (
          <div className="rounded-xl border border-white/[0.08] bg-[#0C101D] divide-y divide-white/[0.06]">
            {clientTasks.length === 0 ? (
              <p className="p-5 text-sm text-[#8C98B5]">No tasks linked to this client.</p>
            ) : (
              clientTasks.map((t) => (
                <div key={t.id} className="p-4 flex items-center justify-between gap-4 text-sm">
                  <div>
                    <p className="font-medium text-[#F5F7FF]">{t.title}</p>
                    <p className="text-xs text-[#7A87A4]">{t.assignedTo} · Due {t.dueDate}</p>
                  </div>
                  <span className="text-xs font-mono text-[#929DB8]">{t.status}</span>
                </div>
              ))
            )}
          </div>
        )}

        {detailTab === "notes" && (
          <div className="space-y-4">
            <form onSubmit={handleAddNote} className="flex flex-col sm:flex-row gap-2.5">
              <input
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Write a client note..."
                className={INPUT_CLS}
              />
              <button type="submit" className={BTN_PRIMARY}>Add Note</button>
            </form>
            <div className="space-y-2.5">
              {selectedClient.notes.length === 0 ? (
                <p className="text-sm text-[#8C98B5]">No notes added yet.</p>
              ) : (
                selectedClient.notes.map((n) => (
                  <div key={n.id} className="rounded-xl border border-white/[0.08] bg-[#0C101D] p-4 space-y-1">
                    <p className="text-sm text-[#E2E8F0]">{n.text}</p>
                    <p className="text-[11px] font-mono text-[#7A87A4]">{n.author} · {n.createdAt}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {detailTab === "documents" && (
          <div className="rounded-xl border border-white/[0.08] bg-[#0C101D] divide-y divide-white/[0.06]">
            {selectedClient.documents.length === 0 ? (
              <p className="p-5 text-sm text-[#8C98B5]">No documents uploaded (sample placeholders only).</p>
            ) : (
              selectedClient.documents.map((d) => (
                <div key={d.id} className="p-4 flex items-center justify-between gap-4 text-sm">
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-[#6E96FF]" />
                    <div>
                      <p className="font-medium text-[#F5F7FF]">{d.name}</p>
                      <p className="text-xs text-[#7A87A4]">{d.type} · {d.size} · {d.uploadedAt}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {detailTab === "activity" && (
          <div className="rounded-xl border border-white/[0.08] bg-[#0C101D] divide-y divide-white/[0.06]">
            {activities.slice(0, 8).map((a) => (
              <div key={a.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                <span className="text-[#E2E8F0]">{a.action}</span>
                <span className="font-mono text-[#7A87A4] shrink-0">{a.timestamp}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Clients"
        subtitle="Manage active agency clients, contacts, projects, and notes."
        action={
          <button type="button" onClick={openAdd} className={BTN_PRIMARY}>
            <Plus className="w-4 h-4" />
            Add Client
          </button>
        }
      />

      <div className="relative max-w-xs">
        <Search className="w-4 h-4 text-[#7A87A4] absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search clients..."
          className={`${INPUT_CLS} pl-9 py-2`}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((client) => {
          const count = projects.filter((p) => p.clientId === client.id).length;
          return (
            <div
              key={client.id}
              className="rounded-xl border border-white/[0.08] bg-[#0C101D] hover:border-[#3D6BFF]/40 p-5 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display font-semibold text-base text-[#F5F7FF]">
                      {client.company}
                    </h2>
                    <p className="text-xs text-[#929DB8] mt-0.5">
                      {client.name} · {client.country}
                    </p>
                  </div>
                  <StatusDotLabel label={client.status} tone={clientTone(client.status)} />
                </div>
                <p className="text-xs text-[#7A87A4] truncate">{client.email}</p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-[#929DB8] tabular-nums">
                  {count} {count === 1 ? "project" : "projects"}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedClientId(client.id);
                      setDetailTab("overview");
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#3D6BFF]/14 hover:bg-[#3D6BFF] text-xs font-medium text-[#9EB8FF] hover:text-white transition-colors cursor-pointer"
                  >
                    Open Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(client)}
                    aria-label={`Edit ${client.company}`}
                    className="p-1.5 rounded-md hover:bg-white/[0.08] text-[#929DB8] hover:text-white cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(client)}
                    aria-label={`Delete ${client.company}`}
                    className="p-1.5 rounded-md hover:bg-rose-500/15 text-[#929DB8] hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <AdminModal
        isOpen={formOpen}
        title={editing ? "Edit Client" : "Add Client Profile"}
        onClose={() => setFormOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLS}>Contact Name *</label>
              <input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className={INPUT_CLS} />
            </div>
            <div>
              <label className={LABEL_CLS}>Company *</label>
              <input required value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} className={INPUT_CLS} />
            </div>
            <div>
              <label className={LABEL_CLS}>Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className={INPUT_CLS} />
            </div>
            <div>
              <label className={LABEL_CLS}>Phone</label>
              <input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} className={INPUT_CLS} />
            </div>
            <div>
              <label className={LABEL_CLS}>Country</label>
              <input value={form.country} onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))} className={INPUT_CLS} />
            </div>
            <div>
              <label className={LABEL_CLS}>Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as Client["status"] }))}
                className={INPUT_CLS}
              >
                <option>Active</option>
                <option>Onboarding</option>
                <option>Paused</option>
                <option>Completed</option>
              </select>
            </div>
          </div>
          <div>
            <label className={LABEL_CLS}>Website URL</label>
            <input value={form.website} onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))} className={INPUT_CLS} placeholder="https://" />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button type="button" onClick={() => setFormOpen(false)} className={BTN_SECONDARY}>Cancel</button>
            <button type="submit" className={BTN_PRIMARY}>{editing ? "Save Changes" : "Create Client"}</button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
