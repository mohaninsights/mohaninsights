import { useState, useMemo, type FormEvent } from "react";
import {
  Plus,
  Search,
  LayoutList,
  Columns3,
  Eye,
  Pencil,
  Trash2,
  Mail,
  Copy,
  Check,
  Globe,
} from "lucide-react";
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
  return "blue" as const;
};

const formatLeadDate = (value: string) => {
  if (!value) return "—";
  if (value.includes("T")) {
    const dt = new Date(value);
    if (!Number.isNaN(dt.getTime())) {
      return dt.toLocaleString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    }
  }
  return value.slice(0, 10);
};

const createEmptyForm = () => ({
  name: "",
  company: "",
  email: "",
  country: "United Kingdom",
  service: "Search Engine Optimisation",
  source: "Website Form",
  status: "New" as LeadStatus,
  followUpDate: new Date().toISOString().slice(0, 10),
  assignedTo: "Mohan Kumar",
  estimatedValue: 0,
  notes: "",
});

export default function LeadManagement() {
  const { leads, setLeads, team, globalSearch, logActivity, notify, requestConfirm } = useAdmin();
  const [view, setView] = useState<"table" | "kanban">("table");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"newest" | "followUp" | "value">("newest");

  const [formOpen, setFormOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [detailLead, setDetailLead] = useState<Lead | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [form, setForm] = useState(createEmptyForm);

  const effectiveSearch = (search || globalSearch).trim().toLowerCase();

  const filtered = useMemo(() => {
    const base = leads.filter((l) => {
      const matchesStatus = statusFilter === "All" || l.status === statusFilter;
      const matchesSearch =
        !effectiveSearch ||
        `${l.name} ${l.company} ${l.email} ${l.country} ${l.service} ${l.source} ${l.notes}`
          .toLowerCase()
          .includes(effectiveSearch);
      return matchesStatus && matchesSearch;
    });

    if (sortBy === "followUp") {
      return [...base].sort((a, b) => (a.followUpDate || "").localeCompare(b.followUpDate || ""));
    }
    if (sortBy === "value") {
      return [...base].sort((a, b) => b.estimatedValue - a.estimatedValue);
    }
    return [...base].sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  }, [leads, statusFilter, effectiveSearch, sortBy]);

  const newCount = useMemo(() => leads.filter((l) => l.status === "New").length, [leads]);

  const openAdd = () => {
    setEditingLead(null);
    setForm(createEmptyForm());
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
      if (detailLead?.id === editingLead.id) {
        setDetailLead({ ...editingLead, ...form });
      }
      logActivity(`Updated lead ${form.name}`, "Leads / CRM");
      notify("Lead updated in Firestore.");
    } else {
      const nowIso = new Date().toISOString();
      const created: Lead = {
        id: `ld-${Date.now()}`,
        ...form,
        createdAt: nowIso,
      };
      setLeads((prev) => [created, ...prev]);
      logActivity(`Added new lead ${form.name}`, "Leads / CRM");
      notify("New lead saved to Firestore.");
    }
    setFormOpen(false);
  };

  const handleDelete = (lead: Lead) => {
    requestConfirm({
      title: "Delete Lead",
      description: `Permanently remove ${lead.name} (${lead.email}) from Firestore?`,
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
    if (detailLead?.id === leadId) {
      setDetailLead({ ...detailLead, status });
    }
    logActivity(`Moved ${target.name} to ${status}`, "Leads / CRM");
    notify(`Status updated to ${status}.`, "info");
  };

  const handleCopyLead = async (lead: Lead) => {
    const summary = [
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      lead.company ? `Website / Company: ${lead.company}` : null,
      `Service: ${lead.service}`,
      `Market / Country: ${lead.country}`,
      `Source: ${lead.source}`,
      `Received: ${formatLeadDate(lead.createdAt)}`,
      "",
      "Message:",
      lead.notes || "—",
    ]
      .filter((line): line is string => line !== null)
      .join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedId(lead.id);
      notify("Lead summary copied.");
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      notify("Could not copy lead summary.", "warning");
    }
  };

  const selectCls =
    "rounded-lg bg-white border border-[#D4DCEE] px-3 py-2 text-xs sm:text-sm text-[#0E1320] focus:border-[#2F5BFF] focus:outline-none";

  return (
    <div className="space-y-5">
      <PageHeader
        title="Leads / CRM"
        subtitle={
          newCount > 0
            ? `${newCount} new ${newCount === 1 ? "enquiry" : "enquiries"} from your website awaiting review.`
            : "Live enquiries submitted on /contact appear here automatically via Firestore."
        }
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
            <Search className="w-4 h-4 text-[#7A87A0] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, service..."
              className={`${INPUT_CLS} pl-9 py-2`}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by lead status"
            className={selectCls}
          >
            <option value="All">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort leads"
            className={selectCls}
          >
            <option value="newest">Sort: Newest</option>
            <option value="followUp">Sort: Follow-up date</option>
            <option value="value">Sort: Est. value</option>
          </select>
        </div>

        <div className="inline-flex p-1 rounded-lg bg-[#EEF1F7] border border-[#DCE2EE] self-start md:self-auto">
          <button
            type="button"
            onClick={() => setView("table")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
              view === "table" ? "bg-white text-[#0E1320] shadow-xs" : "text-[#526078] hover:text-[#0E1320]"
            }`}
          >
            <LayoutList className="w-3.5 h-3.5" />
            Table
          </button>
          <button
            type="button"
            onClick={() => setView("kanban")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
              view === "kanban" ? "bg-white text-[#0E1320] shadow-xs" : "text-[#526078] hover:text-[#0E1320]"
            }`}
          >
            <Columns3 className="w-3.5 h-3.5" />
            Kanban
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No leads found yet"
          description="When visitors submit the Contact form (/contact), their name, email, service, and message show up here immediately."
          action={
            <button type="button" onClick={openAdd} className={BTN_PRIMARY}>
              Add Lead Manually
            </button>
          }
        />
      ) : view === "table" ? (
        <div className="rounded-xl border border-[#DCE2EE] bg-white overflow-hidden shadow-[0_6px_24px_-16px_rgba(14,19,32,0.12)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[880px]">
              <thead>
                <tr className="border-b border-[#E6EAF2] text-[11px] uppercase tracking-[0.06em] text-[#64728A] bg-[#F8FAFD]">
                  <th className="py-3.5 px-4 font-semibold">Lead &amp; Email</th>
                  <th className="py-3.5 px-4 font-semibold">Service</th>
                  <th className="py-3.5 px-4 font-semibold">Market</th>
                  <th className="py-3.5 px-4 font-semibold">Source</th>
                  <th className="py-3.5 px-4 font-semibold">Received</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF1F7] text-sm">
                {filtered.map((lead) => (
                  <tr
                    key={lead.id}
                    className={`hover:bg-[#F8FAFD] transition-colors ${
                      lead.status === "New" ? "bg-[#F4F7FF]/60" : ""
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => setDetailLead(lead)}
                        className="text-left group cursor-pointer"
                      >
                        <p className="font-semibold text-[#0E1320] group-hover:text-[#2F5BFF] transition-colors">
                          {lead.name}
                        </p>
                        <p className="text-xs text-[#4D5A72] break-all">{lead.email}</p>
                        {lead.company && (
                          <p className="text-[11px] text-[#7A87A0] truncate max-w-[240px]">
                            {lead.company}
                          </p>
                        )}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-medium text-[#1E3369]">
                      {lead.service}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#4D5A72] whitespace-nowrap">
                      {lead.country || "—"}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#64728A] whitespace-nowrap">
                      {lead.source || "—"}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#64728A] tabular-nums whitespace-nowrap">
                      {lead.createdAt ? lead.createdAt.slice(0, 10) : "—"}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <StatusDotLabel label={lead.status} tone={toneForStatus(lead.status)} />
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1">
                        <a
                          href={`mailto:${lead.email}?subject=${encodeURIComponent(
                            `Re: ${lead.service} Enquiry — MohanInsights`
                          )}`}
                          title={`Reply to ${lead.email}`}
                          aria-label={`Email ${lead.name}`}
                          className="p-2 rounded-lg text-[#2F5BFF] hover:bg-[#EEF2FF]"
                        >
                          <Mail className="w-4 h-4" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setDetailLead(lead)}
                          aria-label={`View ${lead.name}`}
                          className="p-2 rounded-lg hover:bg-[#EEF1F7] text-[#526078] hover:text-[#0E1320] cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(lead)}
                          aria-label={`Edit ${lead.name}`}
                          className="p-2 rounded-lg hover:bg-[#EEF1F7] text-[#526078] hover:text-[#0E1320] cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(lead)}
                          aria-label={`Delete ${lead.name}`}
                          className="p-2 rounded-lg hover:bg-rose-50 text-[#526078] hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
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
                className="rounded-xl border border-[#DCE2EE] bg-[#F8FAFD] p-3 space-y-2.5 min-h-[180px]"
              >
                <div className="flex items-center justify-between px-1 pb-2 border-b border-[#E6EAF2]">
                  <StatusDotLabel label={status} tone={toneForStatus(status)} />
                  <span className="font-mono text-[11px] text-[#64728A] tabular-nums">
                    {items.length}
                  </span>
                </div>
                {items.map((lead) => (
                  <div
                    key={lead.id}
                    className="rounded-lg border border-[#DCE2EE] bg-white p-3 space-y-2 hover:border-[#2F5BFF]/50 transition-colors shadow-[0_4px_12px_-10px_rgba(14,19,32,0.12)]"
                  >
                    <button
                      type="button"
                      onClick={() => setDetailLead(lead)}
                      className="text-left w-full cursor-pointer"
                    >
                      <p className="font-semibold text-xs text-[#0E1320] truncate">{lead.name}</p>
                      <p className="text-[11px] text-[#526078] truncate">{lead.email}</p>
                    </button>
                    <div className="flex items-center justify-between text-[10px] font-medium text-[#2F5BFF]">
                      <span className="truncate">{lead.service}</span>
                    </div>
                    <select
                      value={lead.status}
                      onChange={(e) => moveStatus(lead.id, e.target.value as LeadStatus)}
                      aria-label={`Change status for ${lead.name}`}
                      className="w-full rounded bg-[#F8FAFD] border border-[#DCE2EE] px-2 py-1 text-[11px] text-[#0E1320] focus:border-[#2F5BFF] focus:outline-none"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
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
        subtitle="Saved directly to Firestore."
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
                placeholder="Alex Morgan"
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Company / Website</label>
              <input
                value={form.company}
                onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                className={INPUT_CLS}
                placeholder="https://example.com"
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
                placeholder="alex@example.com"
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Country / Market</label>
              <input
                value={form.country}
                onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Required Service</label>
              <input
                value={form.service}
                onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                className={INPUT_CLS}
                placeholder="Search Engine Optimisation"
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Lead Source</label>
              <select
                value={form.source}
                onChange={(e) => setForm((f) => ({ ...f, source: e.target.value }))}
                className={INPUT_CLS}
              >
                <option>Website Form</option>
                <option>Upwork</option>
                <option>LinkedIn</option>
                <option>Referral</option>
                <option>Cold Outreach</option>
                <option>Email</option>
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
                  <option key={s} value={s}>
                    {s}
                  </option>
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
                <option value="Mohan Kumar">Mohan Kumar</option>
                {team
                  .filter((m) => m.name !== "Mohan Kumar")
                  .map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Est. Value (USD)</label>
              <input
                type="number"
                min={0}
                value={form.estimatedValue}
                onChange={(e) =>
                  setForm((f) => ({ ...f, estimatedValue: Number(e.target.value) || 0 }))
                }
                className={INPUT_CLS}
              />
            </div>
          </div>

          <div>
            <label className={LABEL_CLS}>Project Message / Notes</label>
            <textarea
              rows={4}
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
        subtitle={
          detailLead
            ? `${detailLead.source} · Received ${formatLeadDate(detailLead.createdAt)}`
            : undefined
        }
        onClose={() => setDetailLead(null)}
        maxWidth="max-w-lg"
      >
        {detailLead && (
          <div className="space-y-5 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-[#E6EAF2]">
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wider text-[#64728A] mb-0.5">
                  Email
                </span>
                <a
                  href={`mailto:${detailLead.email}?subject=${encodeURIComponent(
                    `Re: ${detailLead.service} Enquiry — MohanInsights`
                  )}`}
                  className="text-[#2F5BFF] hover:underline font-medium break-all"
                >
                  {detailLead.email}
                </a>
              </div>
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wider text-[#64728A] mb-0.5">
                  Status
                </span>
                <select
                  value={detailLead.status}
                  onChange={(e) => moveStatus(detailLead.id, e.target.value as LeadStatus)}
                  aria-label="Update lead status"
                  className="rounded-md bg-[#F8FAFD] border border-[#DCE2EE] px-2.5 py-1 text-xs font-semibold text-[#0E1320] focus:border-[#2F5BFF] focus:outline-none"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wider text-[#64728A] mb-0.5">
                  Service
                </span>
                <span className="text-[#0E1320] font-medium">{detailLead.service || "—"}</span>
              </div>
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wider text-[#64728A] mb-0.5">
                  Market / Country
                </span>
                <span className="text-[#0E1320]">{detailLead.country || "—"}</span>
              </div>
              {detailLead.company && (
                <div className="sm:col-span-2">
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-[#64728A] mb-0.5">
                    Website / Company
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#0E1320] break-all">
                    <Globe className="w-3.5 h-3.5 text-[#64728A] shrink-0" />
                    {detailLead.company}
                  </span>
                </div>
              )}
            </div>

            <div>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-[#64728A] mb-1.5">
                Project Message / Notes
              </span>
              <div className="rounded-xl border border-[#E6EAF2] bg-[#F8FAFD] p-4 text-[#2D384D] leading-relaxed whitespace-pre-wrap">
                {detailLead.notes || "No message provided."}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <button
                type="button"
                onClick={() => void handleCopyLead(detailLead)}
                className={BTN_SECONDARY}
              >
                {copiedId === detailLead.id ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Summary
                  </>
                )}
              </button>
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${detailLead.email}?subject=${encodeURIComponent(
                    `Re: ${detailLead.service} Enquiry — MohanInsights`
                  )}`}
                  className={BTN_SECONDARY}
                >
                  <Mail className="w-4 h-4" />
                  Reply
                </a>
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
          </div>
        )}
      </AdminModal>
    </div>
  );
}
