import { useState, useMemo, type FormEvent } from "react";
import { Plus, Search, LayoutList, Columns3, Eye, Pencil, Trash2 } from "lucide-react";
import { useAdmin } from "../AdminContext";
import type { Lead, LeadStatus } from "../types";
import {
  PageHeader,
  AdminModal,
  StatusDotLabel,
  EmptyState,
  INPUT_CLS,
  LABEL_CLS,
  BTN_PRIMARY,
  BTN_SECONDARY,
} from "./AdminUI";

const STATUSES: LeadStatus[] = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal Sent",
  "Converted",
  "Lost",
];

const toneForStatus = (status: LeadStatus) => {
  if (status === "Converted") return "green" as const;
  if (status === "Lost") return "red" as const;
  if (status === "Proposal Sent") return "violet" as const;
  if (status === "Qualified") return "blue" as const;
  if (status === "Contacted") return "amber" as const;
  return "slate" as const;
};

const EMPTY_FORM = {
  name: "",
  company: "",
  email: "",
  country: "United Kingdom",
  service: "SEO Audit",
  source: "Upwork",
  status: "New" as LeadStatus,
  followUpDate: "2026-12-30",
  assignedTo: "Mohan Kumar",
  estimatedValue: 1000,
  notes: "",
};

export default function LeadManagement() {
  const { leads, setLeads, team, globalSearch, logActivity, notify, requestConfirm } = useAdmin();
  const [view, setView] = useState<"table" | "kanban">("table");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"newest" | "followUp" | "value">("newest");

  const [formOpen, setFormOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [detailLead, setDetailLead] = useState<Lead | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const effectiveSearch = (search || globalSearch).trim().toLowerCase();

  const filtered = useMemo(() => {
    const base = leads.filter((l) => {
      const matchesStatus = statusFilter === "All" || l.status === statusFilter;
      const matchesSearch =
        !effectiveSearch ||
        `${l.name} ${l.company} ${l.email} ${l.country} ${l.service}`
          .toLowerCase()
          .includes(effectiveSearch);
      return matchesStatus && matchesSearch;
    });

    if (sortBy === "followUp") return [...base].sort((a, b) => a.followUpDate.localeCompare(b.followUpDate));
    if (sortBy === "value") return [...base].sort((a, b) => b.estimatedValue - a.estimatedValue);
    return [...base].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [leads, statusFilter, effectiveSearch, sortBy]);

  const openAdd = () => {
    setEditingLead(null);
    setForm(EMPTY_FORM);
    setFormOpen(true);
  };

  const openEdit = (lead: Lead) => {
    setEditingLead(lead);
    setForm({
      name: lead.name,
      company: lead.company,
      email: lead.email,
      country: lead.country,
      service: lead.service,
      source: lead.source,
      status: lead.status,
      followUpDate: lead.followUpDate,
      assignedTo: lead.assignedTo,
      estimatedValue: lead.estimatedValue,
      notes: lead.notes,
    });
    setFormOpen(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      notify("Name and email are required.", "warning");
      return;
    }

    if (editingLead) {
      setLeads((prev) =>
        prev.map((l) => (l.id === editingLead.id ? { ...l, ...form } : l))
      );
      logActivity(`Updated lead ${form.name}`, "Leads / CRM");
      notify("Lead updated in session.");
    } else {
      const created: Lead = {
        id: `ld-${Date.now()}`,
        ...form,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setLeads((prev) => [created, ...prev]);
      logActivity(`Added new lead ${form.name}`, "Leads / CRM");
      notify("New lead added (demo session).");
    }
    setFormOpen(false);
  };

  const handleDelete = (lead: Lead) => {
    requestConfirm({
      title: "Delete Lead",
      description: `Remove ${lead.name} (${lead.company}) from this session's CRM pipeline?`,
      onConfirm: () => {
        setLeads((prev) => prev.filter((l) => l.id !== lead.id));
        if (detailLead?.id === lead.id) setDetailLead(null);
        logActivity(`Deleted lead ${lead.name}`, "Leads / CRM");
        notify("Lead removed.", "info");
      },
    });
  };

  const moveStatus = (leadId: string, status: LeadStatus) => {
    const target = leads.find((l) => l.id === leadId);
    if (!target || target.status === status) return;
    setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, status } : l)));
    logActivity(`Moved ${target.name} to ${status}`, "Leads / CRM");
    notify(`Status updated to ${status}.`, "info");
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Leads / CRM"
        subtitle="Track international enquiries, follow-ups, and pipeline stages (demo data)."
        action={
          <button type="button" onClick={openAdd} className={BTN_PRIMARY}>
            <Plus className="w-4 h-4" />
            Add Lead
          </button>
        }
      />

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="w-4 h-4 text-[#7A87A4] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leads..."
              className={`${INPUT_CLS} pl-9 py-2`}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by lead status"
            className="rounded-lg bg-[#080C17] border border-white/12 px-3 py-2 text-xs sm:text-sm text-[#F5F7FF] focus:border-[#3D6BFF] focus:outline-none"
          >
            <option value="All">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort leads"
            className="rounded-lg bg-[#080C17] border border-white/12 px-3 py-2 text-xs sm:text-sm text-[#F5F7FF] focus:border-[#3D6BFF] focus:outline-none"
          >
            <option value="newest">Sort: Newest</option>
            <option value="followUp">Sort: Follow-up date</option>
            <option value="value">Sort: Est. value</option>
          </select>
        </div>

        <div className="inline-flex p-1 rounded-lg bg-[#0C101D] border border-white/10 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setView("table")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
              view === "table" ? "bg-[#3D6BFF] text-white" : "text-[#929DB8] hover:text-white"
            }`}
          >
            <LayoutList className="w-3.5 h-3.5" />
            Table
          </button>
          <button
            type="button"
            onClick={() => setView("kanban")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
              view === "kanban" ? "bg-[#3D6BFF] text-white" : "text-[#929DB8] hover:text-white"
            }`}
          >
            <Columns3 className="w-3.5 h-3.5" />
            Kanban
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching leads found"
          description="Try clearing your search or status filter, or add a new lead to this session."
          action={
            <button type="button" onClick={openAdd} className={BTN_PRIMARY}>
              Add First Lead
            </button>
          }
        />
      ) : view === "table" ? (
        <div className="rounded-xl border border-white/[0.08] bg-[#0C101D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[920px]">
              <thead>
                <tr className="border-b border-white/[0.07] text-[11px] font-mono uppercase tracking-wider text-[#7A87A4] bg-[#090D18]">
                  <th className="py-3 px-4 font-medium">Lead / Company</th>
                  <th className="py-3 px-4 font-medium">Country</th>
                  <th className="py-3 px-4 font-medium">Service</th>
                  <th className="py-3 px-4 font-medium">Source</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium">Follow-up</th>
                  <th className="py-3 px-4 font-medium">Owner</th>
                  <th className="py-3 px-4 font-medium text-right">Est. Value</th>
                  <th className="py-3 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {filtered.map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 px-4">
                      <p className="font-medium text-[#F5F7FF]">{lead.name}</p>
                      <p className="text-xs text-[#7A87A4]">{lead.company}</p>
                    </td>
                    <td className="py-3 px-4 text-[#C3CCE0] text-xs">{lead.country}</td>
                    <td className="py-3 px-4 text-[#C3CCE0] text-xs">{lead.service}</td>
                    <td className="py-3 px-4 text-[#929DB8] text-xs">{lead.source}</td>
                    <td className="py-3 px-4">
                      <StatusDotLabel label={lead.status} tone={toneForStatus(lead.status)} />
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[#929DB8] tabular-nums">
                      {lead.followUpDate}
                    </td>
                    <td className="py-3 px-4 text-xs text-[#C3CCE0]">{lead.assignedTo}</td>
                    <td className="py-3 px-4 font-mono text-xs text-[#F5F7FF] text-right tabular-nums">
                      ${lead.estimatedValue.toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => setDetailLead(lead)}
                          aria-label={`View ${lead.name}`}
                          className="p-1.5 rounded-md hover:bg-white/[0.08] text-[#929DB8] hover:text-white cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(lead)}
                          aria-label={`Edit ${lead.name}`}
                          className="p-1.5 rounded-md hover:bg-white/[0.08] text-[#929DB8] hover:text-white cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(lead)}
                          aria-label={`Delete ${lead.name}`}
                          className="p-1.5 rounded-md hover:bg-rose-500/15 text-[#929DB8] hover:text-rose-400 cursor-pointer"
                        >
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
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6 gap-3.5 items-start">
          {STATUSES.map((status) => {
            const items = filtered.filter((l) => l.status === status);
            return (
              <div
                key={status}
                className="rounded-xl border border-white/[0.08] bg-[#0A0E19] p-3 space-y-2.5 min-h-[180px]"
              >
                <div className="flex items-center justify-between px-1 pb-2 border-b border-white/[0.06]">
                  <StatusDotLabel label={status} tone={toneForStatus(status)} />
                  <span className="font-mono text-[11px] text-[#7A87A4] tabular-nums">
                    {items.length}
                  </span>
                </div>
                {items.map((lead) => (
                  <div
                    key={lead.id}
                    className="rounded-lg border border-white/[0.08] bg-[#0E1322] p-3 space-y-2 hover:border-[#3D6BFF]/40 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setDetailLead(lead)}
                      className="text-left w-full cursor-pointer"
                    >
                      <p className="font-medium text-xs text-[#F5F7FF] truncate">{lead.name}</p>
                      <p className="text-[11px] text-[#7A87A4] truncate">{lead.company}</p>
                    </button>
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#929DB8]">
                      <span>{lead.service}</span>
                      <span className="tabular-nums text-[#E2E8F0]">${lead.estimatedValue}</span>
                    </div>
                    <select
                      value={lead.status}
                      onChange={(e) => moveStatus(lead.id, e.target.value as LeadStatus)}
                      aria-label={`Change status for ${lead.name}`}
                      className="w-full rounded bg-[#080C17] border border-white/10 px-2 py-1 text-[11px] text-[#C3CCE0] focus:border-[#3D6BFF] focus:outline-none"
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

      {/* Add / Edit Lead Modal */}
      <AdminModal
        isOpen={formOpen}
        title={editingLead ? "Edit Lead" : "Add New Lead"}
        subtitle="Changes apply only to the current browser session."
        onClose={() => setFormOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLS}>Lead Name *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className={INPUT_CLS}
                placeholder="Jane Cooper"
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Company</label>
              <input
                value={form.company}
                onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                className={INPUT_CLS}
                placeholder="Example Ltd."
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Email *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className={INPUT_CLS}
                placeholder="jane@example.com"
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Country</label>
              <input
                value={form.country}
                onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Required Service</label>
              <select
                value={form.service}
                onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                className={INPUT_CLS}
              >
                <option>Technical SEO</option>
                <option>On-Page SEO</option>
                <option>Keyword Research</option>
                <option>Local SEO</option>
                <option>Content Optimisation</option>
                <option>SEO Audit</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Lead Source</label>
              <select
                value={form.source}
                onChange={(e) => setForm((f) => ({ ...f, source: e.target.value }))}
                className={INPUT_CLS}
              >
                <option>Upwork</option>
                <option>Website Form</option>
                <option>LinkedIn</option>
                <option>Referral</option>
                <option>Cold Outreach</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as LeadStatus }))}
                className={INPUT_CLS}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Follow-up Date</label>
              <input
                type="date"
                value={form.followUpDate}
                onChange={(e) => setForm((f) => ({ ...f, followUpDate: e.target.value }))}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Assigned Member</label>
              <select
                value={form.assignedTo}
                onChange={(e) => setForm((f) => ({ ...f, assignedTo: e.target.value }))}
                className={INPUT_CLS}
              >
                {team.map((m) => (
                  <option key={m.id} value={m.name}>{m.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Est. Value (USD)</label>
              <input
                type="number"
                min={0}
                value={form.estimatedValue}
                onChange={(e) => setForm((f) => ({ ...f, estimatedValue: Number(e.target.value) || 0 }))}
                className={INPUT_CLS}
              />
            </div>
          </div>

          <div>
            <label className={LABEL_CLS}>Notes</label>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
              className={INPUT_CLS}
              placeholder="Goals, challenges, timeline..."
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button type="button" onClick={() => setFormOpen(false)} className={BTN_SECONDARY}>
              Cancel
            </button>
            <button type="submit" className={BTN_PRIMARY}>
              {editingLead ? "Save Changes" : "Create Lead"}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Lead Detail Modal */}
      <AdminModal
        isOpen={Boolean(detailLead)}
        title={detailLead?.name ?? ""}
        subtitle={detailLead ? `${detailLead.company} · ${detailLead.country}` : undefined}
        onClose={() => setDetailLead(null)}
        maxWidth="max-w-lg"
      >
        {detailLead && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-3 pb-4 border-b border-white/[0.07]">
              <div>
                <span className="block text-[11px] text-[#7A87A4]">Email</span>
                <span className="text-[#F5F7FF] break-all">{detailLead.email}</span>
              </div>
              <div>
                <span className="block text-[11px] text-[#7A87A4]">Status</span>
                <StatusDotLabel label={detailLead.status} tone={toneForStatus(detailLead.status)} />
              </div>
              <div>
                <span className="block text-[11px] text-[#7A87A4]">Service</span>
                <span className="text-[#E2E8F0]">{detailLead.service}</span>
              </div>
              <div>
                <span className="block text-[11px] text-[#7A87A4]">Source</span>
                <span className="text-[#E2E8F0]">{detailLead.source}</span>
              </div>
              <div>
                <span className="block text-[11px] text-[#7A87A4]">Follow-up</span>
                <span className="font-mono text-xs text-[#E2E8F0]">{detailLead.followUpDate}</span>
              </div>
              <div>
                <span className="block text-[11px] text-[#7A87A4]">Est. Value</span>
                <span className="font-mono text-xs text-[#F5F7FF]">${detailLead.estimatedValue.toLocaleString()}</span>
              </div>
            </div>
            <div>
              <span className="block text-[11px] text-[#7A87A4] mb-1">Notes</span>
              <p className="text-[#C3CCE0] leading-relaxed">{detailLead.notes || "No notes yet."}</p>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  const target = detailLead;
                  setDetailLead(null);
                  openEdit(target);
                }}
                className={BTN_PRIMARY}
              >
                Edit Lead
              </button>
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
}
