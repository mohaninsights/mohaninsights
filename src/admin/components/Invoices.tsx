import { useState, useMemo, type FormEvent } from "react";
import { Plus, Pencil, Trash2, CheckCircle2, Send, Info } from "lucide-react";
import { useAdmin } from "../AdminContext";
import type { Invoice, InvoiceStatus } from "../types";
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

const STATUSES: Array<"All" | InvoiceStatus> = ["All", "Draft", "Sent", "Paid", "Overdue"];
const CURRENCIES: Invoice["currency"][] = ["USD", "GBP", "AED", "INR"];

function statusTone(status: InvoiceStatus) {
  switch (status) {
    case "Paid":
      return "green" as const;
    case "Sent":
      return "blue" as const;
    case "Overdue":
      return "red" as const;
    default:
      return "amber" as const;
  }
}

export default function Invoices() {
  const { invoices, setInvoices, globalSearch, logActivity, notify, requestConfirm } = useAdmin();
  const [statusFilter, setStatusFilter] = useState<"All" | InvoiceStatus>("All");
  const [editing, setEditing] = useState<Invoice | null>(null);
  const [isNew, setIsNew] = useState(false);

  const filtered = useMemo(() => {
    return invoices.filter((inv) => {
      const matchesStatus = statusFilter === "All" || inv.status === statusFilter;
      const matchesQuery = `${inv.number} ${inv.clientName} ${inv.currency}`
        .toLowerCase()
        .includes(globalSearch.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [invoices, statusFilter, globalSearch]);

  const countsByStatus = useMemo(() => {
    return {
      Draft: invoices.filter((i) => i.status === "Draft").length,
      Sent: invoices.filter((i) => i.status === "Sent").length,
      Paid: invoices.filter((i) => i.status === "Paid").length,
      Overdue: invoices.filter((i) => i.status === "Overdue").length,
    };
  }, [invoices]);

  const totalsByCurrency = useMemo(() => {
    const map = new Map<Invoice["currency"], number>();
    invoices.forEach((inv) => {
      if (inv.status === "Paid") return;
      map.set(inv.currency, (map.get(inv.currency) ?? 0) + inv.amount);
    });
    return Array.from(map.entries());
  }, [invoices]);

  const openNew = () => {
    setIsNew(true);
    const nextNum = `INV-${new Date().getFullYear()}-${String(invoices.length + 1).padStart(3, "0")}`;
    const today = new Date().toISOString().slice(0, 10);
    setEditing({
      id: `inv-${Date.now()}`,
      number: nextNum,
      clientName: "",
      issueDate: today,
      dueDate: today,
      amount: 0,
      currency: "USD",
      status: "Draft",
      notes: "",
    });
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.clientName.trim() || !editing.number.trim()) return;
    if (isNew) {
      setInvoices((prev) => [editing, ...prev]);
      logActivity(`Created invoice ${editing.number} (${editing.clientName})`, "Invoices");
      notify("Invoice draft created (session only)");
    } else {
      setInvoices((prev) => prev.map((inv) => (inv.id === editing.id ? editing : inv)));
      logActivity(`Updated invoice ${editing.number}`, "Invoices");
      notify("Invoice updated");
    }
    setEditing(null);
  };

  const quickUpdateStatus = (inv: Invoice, status: InvoiceStatus) => {
    setInvoices((prev) => prev.map((i) => (i.id === inv.id ? { ...i, status } : i)));
    logActivity(`Marked ${inv.number} as ${status}`, "Invoices");
    notify(`${inv.number} marked ${status}`, "info");
  };

  return (
    <>
      <PageHeader
        title="Invoices"
        subtitle="Track agency invoices, due dates, and payment status using session demonstration records."
        action={
          <button type="button" onClick={openNew} className={BTN_PRIMARY}>
            <Plus className="w-4 h-4" /> Create Invoice
          </button>
        }
      />

      <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-[#0B1120] px-4 py-3 text-xs text-[#9AA6C2]">
        <Info className="w-4 h-4 text-[#6B95FF] shrink-0 mt-0.5" />
        <span>
          Demonstration billing records only. Amounts are grouped separately by currency and no real emails or payments are triggered.
        </span>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {(["Draft", "Sent", "Paid", "Overdue"] as const).map((st) => (
          <div
            key={st}
            className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-4 flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#8C98B5]">{st}</span>
              <StatusDotLabel label={st} tone={statusTone(st)} />
            </div>
            <p className="font-display font-bold text-2xl text-[#F5F7FF] tabular-nums">
              {countsByStatus[st]}
            </p>
          </div>
        ))}
      </div>

      {/* Open Totals by Currency */}
      {totalsByCurrency.length > 0 && (
        <div className="mb-6 rounded-xl border border-white/[0.08] bg-[#0A0F1D] px-5 py-3.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <span className="text-xs uppercase tracking-[0.06em] text-[#7D8AA8]">
            Open Balances (Demo):
          </span>
          {totalsByCurrency.map(([cur, total]) => (
            <span key={cur} className="font-mono text-[#E8EEFF] tabular-nums">
              {cur} {total.toLocaleString()}
            </span>
          ))}
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-1.5 mb-4">
        {STATUSES.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              statusFilter === st
                ? "bg-[#3D6BFF]/20 text-[#DCE6FF] border border-[#3D6BFF]/40"
                : "text-[#929DB8] border border-white/[0.06] hover:bg-white/[0.05] hover:text-white"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No invoices match this filter"
          description="Create a new draft invoice or switch the status filter to see sample billing records."
        />
      ) : (
        <div className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.07] bg-[#080C17] text-[11px] uppercase tracking-[0.06em] text-[#7D8AA8]">
                  <th className="py-3.5 px-5 font-medium">Invoice #</th>
                  <th className="py-3.5 px-5 font-medium">Client</th>
                  <th className="py-3.5 px-5 font-medium">Issued</th>
                  <th className="py-3.5 px-5 font-medium">Due Date</th>
                  <th className="py-3.5 px-5 font-medium text-right">Amount</th>
                  <th className="py-3.5 px-5 font-medium">Status</th>
                  <th className="py-3.5 px-5 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {filtered.map((inv) => (
                  <tr key={inv.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-5 font-mono text-xs text-[#DCE6FF] whitespace-nowrap">
                      {inv.number}
                    </td>
                    <td className="py-3.5 px-5 font-medium text-[#F5F7FF] whitespace-nowrap">
                      {inv.clientName}
                    </td>
                    <td className="py-3.5 px-5 font-mono text-xs text-[#929DB8] tabular-nums whitespace-nowrap">
                      {inv.issueDate}
                    </td>
                    <td className="py-3.5 px-5 font-mono text-xs text-[#929DB8] tabular-nums whitespace-nowrap">
                      {inv.dueDate}
                    </td>
                    <td className="py-3.5 px-5 font-mono text-sm text-[#F5F7FF] text-right tabular-nums whitespace-nowrap">
                      {inv.currency} {inv.amount.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-5">
                      <StatusDotLabel label={inv.status} tone={statusTone(inv.status)} />
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        {inv.status === "Draft" && (
                          <button
                            type="button"
                            title="Mark Sent"
                            aria-label={`Mark ${inv.number} as sent`}
                            onClick={() => quickUpdateStatus(inv, "Sent")}
                            className="p-2 rounded-lg text-[#929DB8] hover:text-[#7AA2FF] hover:bg-white/[0.06] cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {inv.status !== "Paid" && (
                          <button
                            type="button"
                            title="Mark Paid"
                            aria-label={`Mark ${inv.number} as paid`}
                            onClick={() => quickUpdateStatus(inv, "Paid")}
                            className="p-2 rounded-lg text-[#929DB8] hover:text-emerald-400 hover:bg-emerald-500/10 cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          aria-label={`Edit ${inv.number}`}
                          onClick={() => {
                            setIsNew(false);
                            setEditing({ ...inv });
                          }}
                          className="p-2 rounded-lg text-[#929DB8] hover:text-white hover:bg-white/[0.06] cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${inv.number}`}
                          onClick={() =>
                            requestConfirm({
                              title: "Delete Invoice",
                              description: `Remove invoice ${inv.number} for ${inv.clientName}?`,
                              onConfirm: () => {
                                setInvoices((prev) => prev.filter((item) => item.id !== inv.id));
                                logActivity(`Deleted invoice ${inv.number}`, "Invoices");
                                notify("Invoice removed", "warning");
                              },
                            })
                          }
                          className="p-2 rounded-lg text-[#929DB8] hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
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
      )}

      <AdminModal
        isOpen={Boolean(editing)}
        title={isNew ? "Create Invoice Draft" : `Edit ${editing?.number ?? "Invoice"}`}
        subtitle="Session-only prototype record — no invoice emails are sent."
        onClose={() => setEditing(null)}
      >
        {editing && (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS}>Invoice Number</label>
                <input
                  required
                  value={editing.number}
                  onChange={(e) => setEditing({ ...editing, number: e.target.value })}
                  className={INPUT_CLS + " font-mono"}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Client Name</label>
                <input
                  required
                  value={editing.clientName}
                  onChange={(e) => setEditing({ ...editing, clientName: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="Client or company"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Issue Date</label>
                <input
                  type="date"
                  value={editing.issueDate}
                  onChange={(e) => setEditing({ ...editing, issueDate: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Due Date</label>
                <input
                  type="date"
                  value={editing.dueDate}
                  onChange={(e) => setEditing({ ...editing, dueDate: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Currency</label>
                <select
                  value={editing.currency}
                  onChange={(e) =>
                    setEditing({ ...editing, currency: e.target.value as Invoice["currency"] })
                  }
                  className={INPUT_CLS}
                >
                  {CURRENCIES.map((cur) => (
                    <option key={cur} value={cur}>
                      {cur}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>Amount</label>
                <input
                  type="number"
                  min={0}
                  step="1"
                  required
                  value={editing.amount}
                  onChange={(e) => setEditing({ ...editing, amount: Number(e.target.value) || 0 })}
                  className={INPUT_CLS + " font-mono tabular-nums"}
                />
              </div>
            </div>
            <div>
              <label className={LABEL_CLS}>Status</label>
              <select
                value={editing.status}
                onChange={(e) =>
                  setEditing({ ...editing, status: e.target.value as InvoiceStatus })
                }
                className={INPUT_CLS}
              >
                <option value="Draft">Draft</option>
                <option value="Sent">Sent</option>
                <option value="Paid">Paid</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Notes / Line Summary</label>
              <textarea
                rows={3}
                value={editing.notes}
                onChange={(e) => setEditing({ ...editing, notes: e.target.value })}
                className={INPUT_CLS}
                placeholder="Scope, retainer period, or payment reference..."
              />
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              <button type="button" onClick={() => setEditing(null)} className={BTN_SECONDARY}>
                Cancel
              </button>
              <button type="submit" className={BTN_PRIMARY}>
                Save Invoice
              </button>
            </div>
          </form>
        )}
      </AdminModal>
    </>
  );
}
