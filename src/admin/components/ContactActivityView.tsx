import { useMemo, useState } from "react";
import {
  PhoneCall,
  MessageCircle,
  Mail,
  Search,
  RefreshCw,
  Trash2,
  Monitor,
  Smartphone,
  Tablet,
  ExternalLink,
  Info,
} from "lucide-react";
import { useAdmin } from "../AdminContext";
import type { ContactChannel, ContactEvent } from "../types";
import { BTN_SECONDARY, EmptyState, PageHeader } from "./AdminUI";

const CHANNEL_FILTERS: ("All" | ContactChannel)[] = ["All", "Call", "WhatsApp", "Email"];

function formatEventTime(iso: string): string {
  if (!iso) return "—";
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return iso;
  return dt.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function isToday(iso: string): boolean {
  if (!iso) return false;
  return iso.slice(0, 10) === new Date().toISOString().slice(0, 10);
}

function ChannelBadge({ channel }: { channel: ContactChannel }) {
  if (channel === "WhatsApp") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
        <MessageCircle className="w-3 h-3" />
        WhatsApp
      </span>
    );
  }
  if (channel === "Email") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 border border-violet-200 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700">
        <Mail className="w-3 h-3" />
        Email
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
      <PhoneCall className="w-3 h-3" />
      Call
    </span>
  );
}

function DeviceCell({ device, screenSize }: { device: ContactEvent["device"]; screenSize: string }) {
  const Icon = device === "Mobile" ? Smartphone : device === "Tablet" ? Tablet : Monitor;
  return (
    <div className="inline-flex items-center gap-1.5 text-xs text-[#2C364B]">
      <Icon className="w-3.5 h-3.5 text-[#64728A]" />
      <span>{device}</span>
      {screenSize && <span className="text-[11px] text-[#7A87A0] font-mono">({screenSize})</span>}
    </div>
  );
}

export default function ContactActivityView() {
  const { contactEvents, deleteContactEvent, refreshContactEvents, notify, requestConfirm } =
    useAdmin();
  const [filter, setFilter] = useState<"All" | ContactChannel>("All");
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const stats = useMemo(() => {
    const calls = contactEvents.filter((e) => e.channel === "Call").length;
    const whatsapp = contactEvents.filter((e) => e.channel === "WhatsApp").length;
    const emails = contactEvents.filter((e) => e.channel === "Email").length;
    const today = contactEvents.filter((e) => isToday(e.createdAt)).length;
    return { total: contactEvents.length, calls, whatsapp, emails, today };
  }, [contactEvents]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return contactEvents.filter((e) => {
      if (filter !== "All" && e.channel !== filter) return false;
      if (!q) return true;
      return `${e.channel} ${e.target} ${e.pagePath} ${e.buttonLabel} ${e.device} ${e.referrer}`
        .toLowerCase()
        .includes(q);
    });
  }, [contactEvents, filter, search]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshContactEvents();
    setRefreshing(false);
    notify("Interaction logs refreshed.", "info");
  };

  const handleDelete = (ev: ContactEvent) => {
    requestConfirm({
      title: "Delete interaction log?",
      description: `Remove this ${ev.channel} click record from ${ev.pagePath}?`,
      confirmLabel: "Delete",
      onConfirm: async () => {
        const res = await deleteContactEvent(ev.id);
        if (res.ok) notify("Interaction deleted.", "success");
        else notify(res.error || "Could not delete interaction.", "error");
      },
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Calls, WhatsApp & Email Activity"
        subtitle="Track every visitor who directly taps Call, WhatsApp, or Email anywhere on your website."
        action={
          <button
            type="button"
            disabled={refreshing}
            onClick={() => void handleRefresh()}
            className={BTN_SECONDARY + " !py-2 !px-3.5 text-xs"}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#E2E7F2] p-5 space-y-1">
          <p className="text-xs font-medium text-[#64728A]">Total Direct Clicks</p>
          <p className="font-display font-bold text-3xl text-[#0E1320] tabular-nums">
            {stats.total}
          </p>
          <p className="text-[11px] text-[#2F5BFF] font-medium">{stats.today} today</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E2E7F2] p-5 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#64728A]">
            <PhoneCall className="w-3.5 h-3.5 text-[#2F5BFF]" />
            Phone Calls
          </div>
          <p className="font-display font-bold text-3xl text-[#0E1320] tabular-nums">
            {stats.calls}
          </p>
          <p className="text-[11px] text-[#64728A]">tel: button clicks</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E2E7F2] p-5 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#64728A]">
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
            WhatsApp Clicks
          </div>
          <p className="font-display font-bold text-3xl text-[#0E1320] tabular-nums">
            {stats.whatsapp}
          </p>
          <p className="text-[11px] text-[#64728A]">Direct chat opens</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E2E7F2] p-5 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#64728A]">
            <Mail className="w-3.5 h-3.5 text-violet-600" />
            Email Clicks
          </div>
          <p className="font-display font-bold text-3xl text-[#0E1320] tabular-nums">
            {stats.emails}
          </p>
          <p className="text-[11px] text-[#64728A]">mailto: link clicks</p>
        </div>
      </div>

      {/* Honest Privacy Note */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#DCE2EE] bg-[#F4F7FC] px-4 py-3 text-xs text-[#4D5A72]">
        <Info className="w-4 h-4 text-[#2F5BFF] shrink-0 mt-0.5" />
        <span>
          Browsers do not share a caller&apos;s personal phone number on direct call clicks for
          privacy. Every click records the exact channel, target number/email, page URL, button
          clicked, device type, screen size, referrer source, and timestamp.
        </span>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 bg-white border border-[#E2E7F2] rounded-xl p-1">
          {CHANNEL_FILTERS.map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setFilter(ch)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                filter === ch
                  ? "bg-[#2F5BFF] text-white"
                  : "text-[#4D5A72] hover:bg-[#F4F6FB] hover:text-[#0E1320]"
              }`}
            >
              {ch}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#7A87A0] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search page, button, device..."
            className="w-full rounded-xl border border-[#DCE2EE] bg-white pl-9 pr-3 py-2 text-xs text-[#0E1320] placeholder:text-[#8C98B5]"
          />
        </div>
      </div>

      {/* Table / Empty State */}
      <div className="bg-white rounded-2xl border border-[#E2E7F2] overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-8">
            <EmptyState
              title="No direct contact clicks yet"
              description="Whenever a visitor clicks Call, WhatsApp, or Email anywhere on your website, full details will appear here automatically."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E7F2] bg-[#F8FAFD] text-[11px] font-semibold uppercase tracking-wider text-[#64728A]">
                  <th className="py-3 px-4">Channel</th>
                  <th className="py-3 px-4">Target</th>
                  <th className="py-3 px-4">Page &amp; Button</th>
                  <th className="py-3 px-4">Device</th>
                  <th className="py-3 px-4">Source / Referrer</th>
                  <th className="py-3 px-4">Date &amp; Time</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF1F7] text-sm">
                {filtered.map((ev) => (
                  <tr key={ev.id} className="hover:bg-[#F8FAFD] transition-colors">
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <ChannelBadge channel={ev.channel} />
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#0E1320] whitespace-nowrap">
                      {ev.target}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="space-y-0.5 min-w-[180px]">
                        <a
                          href={ev.pagePath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2F5BFF] hover:underline"
                        >
                          {ev.pagePath}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <p className="text-[11px] text-[#64728A] line-clamp-1">{ev.buttonLabel}</p>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <DeviceCell device={ev.device} screenSize={ev.screenSize} />
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#4D5A72] max-w-[180px] truncate">
                      {ev.referrer || "Direct"}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#4D5A72] whitespace-nowrap tabular-nums">
                      {formatEventTime(ev.createdAt)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(ev)}
                        aria-label="Delete interaction log"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#7A87A0] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
