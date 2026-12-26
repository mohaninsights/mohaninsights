import { useState, type FormEvent } from "react";
import { Save, Globe, ShieldAlert, Search, Bell, UserCog } from "lucide-react";
import { useAdmin } from "../AdminContext";
import { PageHeader, INPUT_CLS, LABEL_CLS, BTN_PRIMARY } from "./AdminUI";

export type SettingsSection = "seo-settings" | "website-settings" | "activity-logs";

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-3.5 border-b border-white/[0.06] last:border-b-0">
      <div>
        <p className="text-sm font-medium text-[#F5F7FF]">{label}</p>
        <p className="text-xs text-[#8C98B5] mt-0.5">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors shrink-0 cursor-pointer ${
          checked ? "bg-[#3D6BFF]" : "bg-white/[0.12]"
        }`}
      >
        <span
          className={`block w-4 h-4 rounded-full bg-white transition-transform mt-1 ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

function SeoSettingsView() {
  const { settings, setSettings, logActivity, notify } = useAdmin();

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    logActivity("Updated default SEO metadata preferences", "SEO Settings");
    notify("SEO settings saved for this session");
  };

  return (
    <>
      <PageHeader
        title="SEO Settings"
        subtitle="Configure default search snippet templates, canonical base URL, and indexing controls."
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <form
          onSubmit={handleSave}
          className="xl:col-span-2 rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-5 sm:p-6 space-y-5"
        >
          <div>
            <label className={LABEL_CLS}>Default Meta Title</label>
            <input
              value={settings.defaultMetaTitle}
              onChange={(e) => setSettings({ ...settings, defaultMetaTitle: e.target.value })}
              className={INPUT_CLS}
            />
            <p className="text-[11px] text-[#7D8AA8] mt-1 tabular-nums">
              {settings.defaultMetaTitle.length} / 60 recommended characters
            </p>
          </div>
          <div>
            <label className={LABEL_CLS}>Default Meta Description</label>
            <textarea
              rows={3}
              value={settings.defaultMetaDescription}
              onChange={(e) => setSettings({ ...settings, defaultMetaDescription: e.target.value })}
              className={INPUT_CLS}
            />
            <p className="text-[11px] text-[#7D8AA8] mt-1 tabular-nums">
              {settings.defaultMetaDescription.length} / 160 recommended characters
            </p>
          </div>
          <div>
            <label className={LABEL_CLS}>Canonical Base URL</label>
            <input
              type="url"
              value={settings.canonicalBase}
              onChange={(e) => setSettings({ ...settings, canonicalBase: e.target.value })}
              className={INPUT_CLS + " font-mono text-xs"}
            />
          </div>

          <div className="pt-2 border-t border-white/[0.06]">
            <ToggleRow
              label="Allow Search Indexing (Public Site)"
              description="Controls the public site robots directive once wired to your deployment build."
              checked={settings.robotsIndex}
              onChange={(robotsIndex) => setSettings({ ...settings, robotsIndex })}
            />
            <ToggleRow
              label="Generate XML Sitemap"
              description="Keep /admin routes excluded from sitemap.xml and marked noindex, nofollow."
              checked={settings.sitemapEnabled}
              onChange={(sitemapEnabled) => setSettings({ ...settings, sitemapEnabled })}
            />
          </div>

          <div className="flex justify-end pt-2">
            <button type="submit" className={BTN_PRIMARY}>
              <Save className="w-4 h-4" /> Save SEO Settings
            </button>
          </div>
        </form>

        {/* Live SERP Preview */}
        <div className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-5 h-fit space-y-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.06em] text-[#7D8AA8]">
            <Globe className="w-3.5 h-3.5 text-[#6B95FF]" /> Search Snippet Preview
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-[#070B14] p-4 space-y-1.5">
            <p className="text-xs text-[#9AA6C2] truncate">{settings.canonicalBase}</p>
            <p className="text-base font-medium text-[#7AA2FF] leading-snug line-clamp-2">
              {settings.defaultMetaTitle || "MohanInsights — International SEO"}
            </p>
            <p className="text-xs text-[#A5B1CA] leading-relaxed line-clamp-3">
              {settings.defaultMetaDescription}
            </p>
          </div>
          <p className="text-[11px] text-[#7D8AA8] leading-relaxed">
            Admin routes always inject <code className="font-mono text-[#A5B1CA]">noindex, nofollow</code> so the dashboard stays out of search results.
          </p>
        </div>
      </div>
    </>
  );
}

function WebsiteSettingsView() {
  const { settings, setSettings, logActivity, notify } = useAdmin();

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    logActivity("Updated agency profile and notification settings", "Website Settings");
    notify("Website settings updated for this session");
  };

  return (
    <>
      <PageHeader
        title="Website Settings"
        subtitle="Manage brand identity, contact channels, notification preferences, and account status."
      />

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-5 sm:p-6 space-y-4">
            <h2 className="font-display font-semibold text-base text-[#F5F7FF] mb-2">
              Brand & Contact Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS}>Agency Name</label>
                <input
                  value={settings.agencyName}
                  onChange={(e) => setSettings({ ...settings, agencyName: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Location</label>
                <input
                  value={settings.location}
                  onChange={(e) => setSettings({ ...settings, location: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={LABEL_CLS}>Tagline</label>
                <input
                  value={settings.tagline}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Primary Email</label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Phone</label>
                <input
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={LABEL_CLS}>Upwork Profile URL</label>
                <input
                  type="url"
                  value={settings.upworkUrl}
                  onChange={(e) => setSettings({ ...settings, upworkUrl: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>LinkedIn URL</label>
                <input
                  type="url"
                  value={settings.linkedinUrl}
                  onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>GitHub URL</label>
                <input
                  type="url"
                  value={settings.githubUrl}
                  onChange={(e) => setSettings({ ...settings, githubUrl: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Notifications */}
            <div className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-5">
              <div className="flex items-center gap-2 mb-3">
                <Bell className="w-4 h-4 text-[#6B95FF]" />
                <h2 className="font-display font-semibold text-base text-[#F5F7FF]">
                  Notifications
                </h2>
              </div>
              <ToggleRow
                label="New Lead Alerts"
                description="Alert when new enquiries arrive."
                checked={settings.notifyNewLeads}
                onChange={(notifyNewLeads) => setSettings({ ...settings, notifyNewLeads })}
              />
              <ToggleRow
                label="Task Deadlines"
                description="Reminder 24h before due dates."
                checked={settings.notifyTaskDeadlines}
                onChange={(notifyTaskDeadlines) =>
                  setSettings({ ...settings, notifyTaskDeadlines })
                }
              />
              <ToggleRow
                label="Overdue Invoices"
                description="Flag unpaid invoices past due."
                checked={settings.notifyInvoiceOverdue}
                onChange={(notifyInvoiceOverdue) =>
                  setSettings({ ...settings, notifyInvoiceOverdue })
                }
              />
              <ToggleRow
                label="Weekly Summary Email"
                description="Monday digest of agency progress."
                checked={settings.weeklySummaryEmail}
                onChange={(weeklySummaryEmail) =>
                  setSettings({ ...settings, weeklySummaryEmail })
                }
              />
            </div>

            {/* Account & Security Status */}
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-emerald-300">
                <UserCog className="w-4 h-4 shrink-0" />
                <h2 className="font-display font-semibold text-sm">
                  Account &amp; Security Status
                </h2>
              </div>
              <p className="text-xs text-emerald-100/80 leading-relaxed">
                Protected by <strong>Firebase Auth (Google Sign-In)</strong> and hardened Firestore Security Rules. Only verified admin accounts can read or write agency data.
              </p>
              <div className="pt-2 flex items-center gap-2 text-[11px] font-mono text-[#A5B1CA]">
                <ShieldAlert className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Published blog posts are publicly readable at /blog.
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button type="submit" className={BTN_PRIMARY}>
            <Save className="w-4 h-4" /> Save Settings
          </button>
        </div>
      </form>
    </>
  );
}

function ActivityLogsView() {
  const { activities } = useAdmin();
  const [search, setSearch] = useState("");
  const [moduleFilter, setModuleFilter] = useState("All");

  const modules = ["All", ...Array.from(new Set(activities.map((a) => a.module)))];

  const filtered = activities.filter((entry) => {
    const matchesModule = moduleFilter === "All" || entry.module === moduleFilter;
    const matchesSearch = `${entry.action} ${entry.module} ${entry.actor}`
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesModule && matchesSearch;
  });

  return (
    <>
      <PageHeader
        title="Activity Logs"
        subtitle="Chronological audit trail of actions performed during this browser session."
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap items-center gap-1.5">
          {modules.map((mod) => (
            <button
              key={mod}
              type="button"
              onClick={() => setModuleFilter(mod)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                moduleFilter === mod
                  ? "bg-[#3D6BFF]/20 text-[#DCE6FF] border border-[#3D6BFF]/40"
                  : "text-[#929DB8] border border-white/[0.06] hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              {mod}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#6B7A99] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search logs..."
            className={INPUT_CLS + " pl-9 py-2 text-xs"}
          />
        </div>
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.07] bg-[#080C17] text-[11px] uppercase tracking-[0.06em] text-[#7D8AA8]">
                <th className="py-3.5 px-5 font-medium">Action</th>
                <th className="py-3.5 px-5 font-medium">Module</th>
                <th className="py-3.5 px-5 font-medium">Actor</th>
                <th className="py-3.5 px-5 font-medium text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {filtered.map((entry) => (
                <tr key={entry.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-5 text-[#F5F7FF]">{entry.action}</td>
                  <td className="py-3.5 px-5 text-xs text-[#7AA2FF] whitespace-nowrap">
                    {entry.module}
                  </td>
                  <td className="py-3.5 px-5 text-xs text-[#A5B1CA] whitespace-nowrap">
                    {entry.actor}
                  </td>
                  <td className="py-3.5 px-5 text-right font-mono text-xs text-[#7D8AA8] tabular-nums whitespace-nowrap">
                    {entry.timestamp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default function Settings({ section }: { section: SettingsSection }) {
  switch (section) {
    case "seo-settings":
      return <SeoSettingsView />;
    case "website-settings":
      return <WebsiteSettingsView />;
    case "activity-logs":
      return <ActivityLogsView />;
  }
}
