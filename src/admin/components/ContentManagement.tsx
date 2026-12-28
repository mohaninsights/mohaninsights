import { useState, useRef, type FormEvent } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  Bold,
  Italic,
  Heading2,
  List,
  Link2,
  Quote,
  Globe,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { useAdmin } from "../AdminContext";
import {
  DEFAULT_CMS_CASE_STUDIES,
  DEFAULT_CMS_PORTFOLIO,
  DEFAULT_CMS_SERVICES,
  DEFAULT_SITE_PAGES,
} from "../../data/cmsDefaults";
import type {
  CmsService,
  PortfolioItem,
  CmsCaseStudy,
  BlogPost,
  SitePage,
  TestimonialItem,
} from "../types";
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

export type CmsSection =
  | "services"
  | "portfolio"
  | "case-studies"
  | "blog"
  | "pages"
  | "testimonials";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const INSIGHT_CATEGORY_PRESETS = [
  "Search Engine Optimisation",
  "Technical SEO",
  "Content Marketing",
  "Digital Marketing",
  "Social Media",
  "Web & Technology",
];

function renderSafeMarkdownPreview(text: string) {
  const lines = text.split("\n");
  return lines.map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={idx} className="h-3" />;
    if (trimmed.startsWith("## ")) {
      return (
        <h3 key={idx} className="font-display font-semibold text-lg text-[#0E1320] mt-4 mb-1.5">
          {trimmed.slice(3)}
        </h3>
      );
    }
    if (trimmed.startsWith("> ")) {
      return (
        <blockquote
          key={idx}
          className="border-l-2 border-[#2F5BFF] pl-3.5 py-1 italic text-[#364359] bg-[#F4F7FC] rounded-r my-2"
        >
          {trimmed.slice(2)}
        </blockquote>
      );
    }
    if (trimmed.startsWith("- ")) {
      return (
        <li key={idx} className="ml-5 list-disc text-sm text-[#364359] leading-relaxed">
          {trimmed.slice(2)}
        </li>
      );
    }
    return (
      <p key={idx} className="text-sm text-[#364359] leading-relaxed">
        {trimmed}
      </p>
    );
  });
}

function mergeById<T extends { id: string }>(defaults: T[], saved: T[]): T[] {
  const savedMap = new Map(saved.map((item) => [item.id, item]));
  const merged = defaults.map((base) => {
    const match = savedMap.get(base.id);
    if (match) {
      savedMap.delete(base.id);
      return match;
    }
    return base;
  });
  savedMap.forEach((extra) => merged.push(extra));
  return merged;
}

function ServicesEditor() {
  const { services, setServices, globalSearch, logActivity, notify, requestConfirm } = useAdmin();
  const [editing, setEditing] = useState<CmsService | null>(null);
  const [isNew, setIsNew] = useState(false);

  const mergedServices = mergeById(DEFAULT_CMS_SERVICES, services);
  const filtered = mergedServices.filter((s) =>
    `${s.title} ${s.description}`.toLowerCase().includes(globalSearch.toLowerCase())
  );

  const openNew = () => {
    setIsNew(true);
    setEditing({
      id: `srv-${Date.now()}`,
      title: "",
      description: "",
      featuredImage: "",
      metaTitle: "",
      metaDescription: "",
      status: "Published",
    });
  };

  const upsertService = (nextItem: CmsService) => {
    setServices((prev) => {
      const exists = prev.some((item) => item.id === nextItem.id);
      return exists
        ? prev.map((item) => (item.id === nextItem.id ? nextItem : item))
        : [nextItem, ...prev];
    });
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    upsertService(editing);
    logActivity(`${isNew ? "Added" : "Updated"} service "${editing.title}"`, "Services");
    notify(
      editing.status === "Published"
        ? "Service saved & live on /services"
        : "Service saved as Draft in Firestore"
    );
    setEditing(null);
  };

  const toggleStatus = (item: CmsService) => {
    const nextStatus = item.status === "Published" ? "Draft" : "Published";
    upsertService({ ...item, status: nextStatus });
    logActivity(`Set service "${item.title}" to ${nextStatus}`, "Services");
    notify(`Service marked ${nextStatus}`, "info");
  };

  return (
    <>
      <PageHeader
        title="Services Manager"
        subtitle="Edit or add services displayed live on the Homepage and /services page via Firestore."
        action={
          <div className="flex items-center gap-2">
            <a href="/services" target="_blank" rel="noreferrer" className={BTN_SECONDARY}>
              <ExternalLink className="w-4 h-4" /> View Live
            </a>
            <button type="button" onClick={openNew} className={BTN_PRIMARY}>
              <Plus className="w-4 h-4" /> Add Service
            </button>
          </div>
        }
      />
      {filtered.length === 0 ? (
        <EmptyState
          title="No matching services"
          description="Try clearing the search query or create a new SEO service entry."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[#DCE2EE] bg-white p-5 flex flex-col justify-between gap-4 hover:border-[#2F5BFF]/50 transition-colors shadow-[0_6px_24px_-16px_rgba(14,19,32,0.1)]"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-semibold text-base text-[#0E1320]">
                    {item.title}
                  </h3>
                  <StatusDotLabel
                    label={item.status}
                    tone={item.status === "Published" ? "green" : "amber"}
                  />
                </div>
                <p className="text-sm text-[#4D5A72] leading-relaxed">{item.description}</p>
                <div className="pt-2 border-t border-[#EEF1F7] space-y-1">
                  <p className="text-xs text-[#64728A] line-clamp-1">
                    Short card copy: {item.metaDescription || "Uses description"}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#EEF1F7]">
                <button
                  type="button"
                  onClick={() => toggleStatus(item)}
                  className="text-xs font-semibold text-[#2F5BFF] hover:text-[#1F44D6] cursor-pointer"
                >
                  {item.status === "Published" ? "Move to Draft" : "Publish Live"}
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={`Edit ${item.title}`}
                    onClick={() => {
                      setIsNew(false);
                      setEditing({ ...item });
                    }}
                    className="p-2 rounded-lg text-[#526078] hover:text-[#0E1320] hover:bg-[#EEF1F7] cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${item.title}`}
                    onClick={() =>
                      requestConfirm({
                        title: "Delete Service",
                        description: `Remove "${item.title}" from Firestore?`,
                        onConfirm: () => {
                          setServices((prev) => prev.filter((s) => s.id !== item.id));
                          logActivity(`Deleted service "${item.title}"`, "Services");
                          notify("Service removed", "warning");
                        },
                      })
                    }
                    className="p-2 rounded-lg text-[#526078] hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <AdminModal
        isOpen={Boolean(editing)}
        title={isNew ? "Add New Service" : "Edit Service"}
        subtitle="Published services update live on your Homepage and /services page."
        onClose={() => setEditing(null)}
      >
        {editing && (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS}>Service Title</label>
                <input
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="e.g. Technical SEO Audit"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Status</label>
                <select
                  value={editing.status}
                  onChange={(e) =>
                    setEditing({ ...editing, status: e.target.value as CmsService["status"] })
                  }
                  className={INPUT_CLS}
                >
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                </select>
              </div>
            </div>
            <div>
              <label className={LABEL_CLS}>Short Description</label>
              <textarea
                rows={3}
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className={INPUT_CLS}
                placeholder="Describe what clients receive with this service..."
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Featured Image Filename</label>
              <input
                value={editing.featuredImage}
                onChange={(e) => setEditing({ ...editing, featuredImage: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/[0.06]">
              <div>
                <label className={LABEL_CLS}>Meta Title</label>
                <input
                  value={editing.metaTitle}
                  onChange={(e) => setEditing({ ...editing, metaTitle: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="SEO title tag"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Meta Description</label>
                <input
                  value={editing.metaDescription}
                  onChange={(e) => setEditing({ ...editing, metaDescription: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="Search snippet description"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2.5 pt-3">
              <button type="button" onClick={() => setEditing(null)} className={BTN_SECONDARY}>
                Cancel
              </button>
              <button type="submit" className={BTN_PRIMARY}>
                Save Service
              </button>
            </div>
          </form>
        )}
      </AdminModal>
    </>
  );
}

function PortfolioEditor() {
  const { portfolio, setPortfolio, globalSearch, logActivity, notify, requestConfirm } = useAdmin();
  const [editing, setEditing] = useState<PortfolioItem | null>(null);
  const [isNew, setIsNew] = useState(false);

  const mergedPortfolio = mergeById(DEFAULT_CMS_PORTFOLIO, portfolio);
  const filtered = mergedPortfolio.filter((p) =>
    `${p.title} ${p.client} ${p.category}`.toLowerCase().includes(globalSearch.toLowerCase())
  );

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    setPortfolio((prev) => {
      const exists = prev.some((item) => item.id === editing.id);
      return exists
        ? prev.map((item) => (item.id === editing.id ? editing : item))
        : [editing, ...prev];
    });
    logActivity(`${isNew ? "Added" : "Updated"} portfolio item "${editing.title}"`, "Portfolio");
    notify(
      editing.status === "Published"
        ? "Project saved & live on /work"
        : "Project saved as Draft in Firestore"
    );
    setEditing(null);
  };

  return (
    <>
      <PageHeader
        title="Projects Portfolio (Our Work)"
        subtitle="Manage the live projects displayed on /work via Firestore."
        action={
          <div className="flex items-center gap-2">
            <a href="/work" target="_blank" rel="noreferrer" className={BTN_SECONDARY}>
              <ExternalLink className="w-4 h-4" /> View Our Work
            </a>
            <button
              type="button"
              onClick={() => {
                setIsNew(true);
                setEditing({
                  id: `pf-${Date.now()}`,
                  title: "",
                  client: "",
                  category: "Case Study",
                  url: "/case-studies",
                  status: "Published",
                  summary: "",
                });
              }}
              className={BTN_PRIMARY}
            >
              <Plus className="w-4 h-4" /> Add Project
            </button>
          </div>
        }
      />
      <div className="rounded-xl border border-[#DCE2EE] bg-white overflow-hidden shadow-[0_6px_24px_-16px_rgba(14,19,32,0.12)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E6EAF2] bg-[#F8FAFD] text-[11px] uppercase tracking-[0.06em] text-[#64728A]">
                <th className="py-3.5 px-5 font-medium">Project</th>
                <th className="py-3.5 px-5 font-medium">Client</th>
                <th className="py-3.5 px-5 font-medium">Category</th>
                <th className="py-3.5 px-5 font-medium">Status</th>
                <th className="py-3.5 px-5 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-5">
                    <p className="font-medium text-[#F5F7FF]">{item.title}</p>
                    <p className="text-xs text-[#8C98B5] mt-0.5 line-clamp-1">{item.summary}</p>
                  </td>
                  <td className="py-3.5 px-5 text-[#C3CCE0]">{item.client}</td>
                  <td className="py-3.5 px-5 text-[#929DB8]">{item.category}</td>
                  <td className="py-3.5 px-5">
                    <StatusDotLabel
                      label={item.status}
                      tone={item.status === "Published" ? "green" : "amber"}
                    />
                  </td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${item.title}`}
                          className="p-2 rounded-lg text-[#929DB8] hover:text-[#7AA2FF] hover:bg-white/[0.06]"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <button
                        type="button"
                        aria-label={`Edit ${item.title}`}
                        onClick={() => {
                          setIsNew(false);
                          setEditing({ ...item });
                        }}
                        className="p-2 rounded-lg text-[#929DB8] hover:text-white hover:bg-white/[0.06] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${item.title}`}
                        onClick={() =>
                          requestConfirm({
                            title: "Delete Portfolio Item",
                            description: `Delete "${item.title}" from this session's portfolio list?`,
                            onConfirm: () => {
                              setPortfolio((prev) => prev.filter((p) => p.id !== item.id));
                              logActivity(`Deleted portfolio item "${item.title}"`, "Portfolio");
                              notify("Portfolio item deleted", "warning");
                            },
                          })
                        }
                        className="p-2 rounded-lg text-[#929DB8] hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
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

      <AdminModal
        isOpen={Boolean(editing)}
        title={isNew ? "Add Portfolio Item" : "Edit Portfolio Item"}
        onClose={() => setEditing(null)}
      >
        {editing && (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS}>Title</label>
                <input
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Client</label>
                <input
                  required
                  value={editing.client}
                  onChange={(e) => setEditing({ ...editing, client: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Category</label>
                <input
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Status</label>
                <select
                  value={editing.status}
                  onChange={(e) =>
                    setEditing({ ...editing, status: e.target.value as PortfolioItem["status"] })
                  }
                  className={INPUT_CLS}
                >
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                </select>
              </div>
            </div>
            <div>
              <label className={LABEL_CLS}>Reference URL</label>
              <input
                type="url"
                value={editing.url}
                onChange={(e) => setEditing({ ...editing, url: e.target.value })}
                className={INPUT_CLS}
                placeholder="https://example.com"
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Summary</label>
              <textarea
                rows={3}
                value={editing.summary}
                onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              <button type="button" onClick={() => setEditing(null)} className={BTN_SECONDARY}>
                Cancel
              </button>
              <button type="submit" className={BTN_PRIMARY}>
                Save Item
              </button>
            </div>
          </form>
        )}
      </AdminModal>
    </>
  );
}

function CaseStudiesEditor() {
  const { caseStudies, setCaseStudies, globalSearch, logActivity, notify, requestConfirm } =
    useAdmin();
  const [editing, setEditing] = useState<CmsCaseStudy | null>(null);
  const [isNew, setIsNew] = useState(false);

  const mergedCaseStudies = mergeById(DEFAULT_CMS_CASE_STUDIES, caseStudies);
  const filtered = mergedCaseStudies.filter((c) =>
    `${c.title} ${c.client} ${c.industry}`.toLowerCase().includes(globalSearch.toLowerCase())
  );

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    setCaseStudies((prev) => {
      const exists = prev.some((c) => c.id === editing.id);
      return exists
        ? prev.map((c) => (c.id === editing.id ? editing : c))
        : [editing, ...prev];
    });
    logActivity(`${isNew ? "Created" : "Updated"} case study "${editing.title}"`, "Case Studies");
    notify(
      editing.status === "Published"
        ? "Case study saved & live on /case-studies"
        : "Case study saved as Draft in Firestore"
    );
    setEditing(null);
  };

  return (
    <>
      <PageHeader
        title="Case Studies"
        subtitle="Manage documented SEO narratives synced live to /case-studies via Firestore."
        action={
          <div className="flex items-center gap-2">
            <a href="/case-studies" target="_blank" rel="noreferrer" className={BTN_SECONDARY}>
              <ExternalLink className="w-4 h-4" /> View Live
            </a>
            <button
              type="button"
              onClick={() => {
                setIsNew(true);
                setEditing({
                  id: `cs-${Date.now()}`,
                  title: "",
                  client: "",
                  industry: "",
                  overview: "",
                  challenge: "",
                  strategy: "",
                  execution: "",
                  results: "",
                  screenshotLabel: "",
                  metaTitle: "",
                  metaDescription: "",
                  status: "Published",
                });
              }}
              className={BTN_PRIMARY}
            >
              <Plus className="w-4 h-4" /> New Case Study
            </button>
          </div>
        }
      />

      <div className="space-y-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
          >
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-display font-semibold text-lg text-[#F5F7FF]">{item.title}</h3>
                <StatusDotLabel
                  label={item.status}
                  tone={item.status === "Published" ? "green" : "amber"}
                />
              </div>
              <p className="text-xs font-mono text-[#7D8AA8]">
                {item.client} · {item.industry}
              </p>
              <p className="text-sm text-[#A5B1CA] leading-relaxed">{item.overview}</p>
              <p className="text-xs text-emerald-400/90 pt-1">Outcome: {item.results}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsNew(false);
                  setEditing({ ...item });
                }}
                className={BTN_SECONDARY}
              >
                <Pencil className="w-3.5 h-3.5" /> Edit Narrative
              </button>
              <button
                type="button"
                aria-label={`Delete ${item.title}`}
                onClick={() =>
                  requestConfirm({
                    title: "Delete Case Study",
                    description: `Remove "${item.title}" from this session?`,
                    onConfirm: () => {
                      setCaseStudies((prev) => prev.filter((c) => c.id !== item.id));
                      logActivity(`Deleted case study "${item.title}"`, "Case Studies");
                      notify("Case study removed", "warning");
                    },
                  })
                }
                className="p-2.5 rounded-lg border border-white/[0.08] text-[#929DB8] hover:text-rose-400 hover:border-rose-500/30 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <AdminModal
        isOpen={Boolean(editing)}
        title={isNew ? "New Case Study" : "Edit Case Study"}
        maxWidth="max-w-3xl"
        onClose={() => setEditing(null)}
      >
        {editing && (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS}>Case Study Title</label>
                <input
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Status</label>
                <select
                  value={editing.status}
                  onChange={(e) =>
                    setEditing({ ...editing, status: e.target.value as CmsCaseStudy["status"] })
                  }
                  className={INPUT_CLS}
                >
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>Client Name</label>
                <input
                  required
                  value={editing.client}
                  onChange={(e) => setEditing({ ...editing, client: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Industry</label>
                <input
                  value={editing.industry}
                  onChange={(e) => setEditing({ ...editing, industry: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
            </div>
            {(["overview", "challenge", "strategy", "execution", "results"] as const).map((field) => (
              <div key={field}>
                <label className={LABEL_CLS + " capitalize"}>{field}</label>
                <textarea
                  rows={2}
                  value={editing[field]}
                  onChange={(e) => setEditing({ ...editing, [field]: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
            ))}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/[0.06]">
              <div>
                <label className={LABEL_CLS}>Evidence Screenshot Label</label>
                <input
                  value={editing.screenshotLabel}
                  onChange={(e) => setEditing({ ...editing, screenshotLabel: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="e.g. GSC 12-Month Export"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Meta Title</label>
                <input
                  value={editing.metaTitle}
                  onChange={(e) => setEditing({ ...editing, metaTitle: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              <button type="button" onClick={() => setEditing(null)} className={BTN_SECONDARY}>
                Cancel
              </button>
              <button type="submit" className={BTN_PRIMARY}>
                Save Case Study
              </button>
            </div>
          </form>
        )}
      </AdminModal>
    </>
  );
}

function BlogManager() {
  const { blogPosts, setBlogPosts, globalSearch, logActivity, notify, requestConfirm } = useAdmin();
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const editorRef = useRef<HTMLTextAreaElement | null>(null);

  const filtered = blogPosts.filter((b) =>
    `${b.title} ${b.category} ${b.tags}`.toLowerCase().includes(globalSearch.toLowerCase())
  );

  const applyFormat = (prefix: string, suffix = "", placeholder = "text") => {
    if (!editing || !editorRef.current) return;
    const el = editorRef.current;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = editing.content.slice(start, end) || placeholder;
    const nextContent =
      editing.content.slice(0, start) +
      prefix +
      selected +
      suffix +
      editing.content.slice(end);
    setEditing({ ...editing, content: nextContent });
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + prefix.length, start + prefix.length + selected.length);
    });
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    const normalized: BlogPost = {
      ...editing,
      slug: editing.slug.trim() || slugify(editing.title),
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    if (isNew) {
      setBlogPosts((prev) => [normalized, ...prev]);
      logActivity(`Created blog post "${normalized.title}"`, "Blog Manager");
      notify(normalized.status === "Published" ? "Blog post published to /insights" : "Blog draft saved to Firestore");
    } else {
      setBlogPosts((prev) => prev.map((b) => (b.id === normalized.id ? normalized : b)));
      logActivity(`Updated blog post "${normalized.title}"`, "Blog Manager");
      notify(normalized.status === "Published" ? "Published post updated on /insights" : "Blog post saved to Firestore");
    }
    setEditing(null);
    setPreviewMode(false);
  };

  return (
    <>
      <PageHeader
        title="Blog Manager"
        subtitle="Write, save, and publish articles directly to the public Insights page via Firestore."
        action={
          <div className="flex items-center gap-2">
            <a
              href="/insights"
              target="_blank"
              rel="noreferrer"
              className={BTN_SECONDARY}
            >
              <ExternalLink className="w-4 h-4" /> View Insights
            </a>
            <button
              type="button"
              onClick={() => {
                setIsNew(true);
                setPreviewMode(false);
                setEditing({
                  id: `post-${Date.now()}`,
                  title: "",
                  slug: "",
                  category: INSIGHT_CATEGORY_PRESETS[0],
                  tags: "",
                  featuredImage: "",
                  content: "## Key Takeaways\n\nWrite your article content here...",
                  metaTitle: "",
                  metaDescription: "",
                  status: "Published",
                  updatedAt: new Date().toISOString().slice(0, 10),
                });
              }}
              className={BTN_PRIMARY}
            >
              <Plus className="w-4 h-4" /> New Post
            </button>
          </div>
        }
      />
      <div className="rounded-xl border border-[#DCE2EE] bg-white overflow-hidden shadow-[0_6px_24px_-16px_rgba(14,19,32,0.12)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E6EAF2] bg-[#F8FAFD] text-[11px] uppercase tracking-[0.06em] text-[#64728A]">
                <th className="py-3.5 px-5 font-semibold">Article Title</th>
                <th className="py-3.5 px-5 font-semibold">Category</th>
                <th className="py-3.5 px-5 font-semibold">Updated</th>
                <th className="py-3.5 px-5 font-semibold">Status</th>
                <th className="py-3.5 px-5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF1F7] text-sm">
              {filtered.map((post) => (
                <tr key={post.id} className="hover:bg-[#F8FAFD] transition-colors">
                  <td className="py-3.5 px-5">
                    <p className="font-semibold text-[#0E1320]">{post.title}</p>
                    {post.status === "Published" ? (
                      <a
                        href={`/insights/${post.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-[#2F5BFF] hover:underline mt-0.5"
                      >
                        /insights/{post.slug}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <p className="text-xs font-mono text-[#7A87A0] mt-0.5">/insights/{post.slug}</p>
                    )}
                  </td>
                  <td className="py-3.5 px-5 text-[#4D5A72]">{post.category}</td>
                  <td className="py-3.5 px-5 font-mono text-xs text-[#64728A] tabular-nums">
                    {post.updatedAt}
                  </td>
                  <td className="py-3.5 px-5">
                    <StatusDotLabel
                      label={post.status}
                      tone={post.status === "Published" ? "green" : "amber"}
                    />
                  </td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      {post.status === "Published" && (
                        <a
                          href={`/insights/${post.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          title="Open live article"
                          aria-label={`Open live ${post.title}`}
                          className="p-2 rounded-lg text-[#2F5BFF] hover:bg-[#EEF2FF]"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <button
                        type="button"
                        aria-label={`Edit ${post.title}`}
                        onClick={() => {
                          setIsNew(false);
                          setPreviewMode(false);
                          setEditing({ ...post });
                        }}
                        className="p-2 rounded-lg text-[#526078] hover:text-[#0E1320] hover:bg-[#EEF1F7] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${post.title}`}
                        onClick={() =>
                          requestConfirm({
                            title: "Delete Blog Post",
                            description: `Permanently remove "${post.title}" from Firestore and the public Insights page?`,
                            onConfirm: () => {
                              setBlogPosts((prev) => prev.filter((b) => b.id !== post.id));
                              logActivity(`Deleted blog post "${post.title}"`, "Blog Manager");
                              notify("Post deleted", "warning");
                            },
                          })
                        }
                        className="p-2 rounded-lg text-[#526078] hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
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

      <AdminModal
        isOpen={Boolean(editing)}
        title={isNew ? "Create Blog Post" : "Edit Blog Post"}
        subtitle="Posts set to Published appear immediately on /insights."
        maxWidth="max-w-3xl"
        onClose={() => {
          setEditing(null);
          setPreviewMode(false);
        }}
      >
        {editing && (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS}>Title</label>
                <input
                  required
                  value={editing.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    setEditing({
                      ...editing,
                      title,
                      slug: isNew ? slugify(title) : editing.slug,
                    });
                  }}
                  className={INPUT_CLS}
                  placeholder="e.g. Practical Technical SEO Checklist"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>URL Slug (/insights/...)</label>
                <input
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                  className={INPUT_CLS + " font-mono text-xs"}
                  placeholder="technical-seo-checklist"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Category</label>
                <select
                  value={
                    INSIGHT_CATEGORY_PRESETS.includes(editing.category)
                      ? editing.category
                      : "__custom"
                  }
                  onChange={(e) => {
                    if (e.target.value !== "__custom") {
                      setEditing({ ...editing, category: e.target.value });
                    }
                  }}
                  className={INPUT_CLS}
                >
                  {INSIGHT_CATEGORY_PRESETS.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                  {!INSIGHT_CATEGORY_PRESETS.includes(editing.category) && (
                    <option value="__custom">{editing.category || "Custom"}</option>
                  )}
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>Status</label>
                <select
                  value={editing.status}
                  onChange={(e) =>
                    setEditing({ ...editing, status: e.target.value as BlogPost["status"] })
                  }
                  className={INPUT_CLS}
                >
                  <option value="Draft">Draft (Hidden)</option>
                  <option value="Published">Published (Live on /insights)</option>
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>Tags (comma separated)</label>
                <input
                  value={editing.tags}
                  onChange={(e) => setEditing({ ...editing, tags: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="seo, checklist, indexing"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Featured Image URL (optional)</label>
                <input
                  value={editing.featuredImage}
                  onChange={(e) => setEditing({ ...editing, featuredImage: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="https://... or cover-image.jpg"
                />
              </div>
            </div>

            <div className="rounded-xl border border-[#D4DCEE] bg-white overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-[#E6EAF2] bg-[#F8FAFD]">
                <div className="flex items-center gap-1">
                  {[
                    { icon: Heading2, label: "Heading", fn: () => applyFormat("## ", "", "Section Heading") },
                    { icon: Bold, label: "Bold", fn: () => applyFormat("**", "**", "bold text") },
                    { icon: Italic, label: "Italic", fn: () => applyFormat("*", "*", "italic text") },
                    { icon: List, label: "Bullet list", fn: () => applyFormat("- ", "", "List item") },
                    { icon: Quote, label: "Quote", fn: () => applyFormat("> ", "", "Key insight") },
                    { icon: Link2, label: "Link", fn: () => applyFormat("[", "](https://)", "Anchor text") },
                  ].map((tool) => (
                    <button
                      key={tool.label}
                      type="button"
                      title={tool.label}
                      aria-label={tool.label}
                      onClick={tool.fn}
                      disabled={previewMode}
                      className="p-1.5 rounded-md text-[#526078] hover:text-[#0E1320] hover:bg-[#E6ECF5] disabled:opacity-40 cursor-pointer"
                    >
                      <tool.icon className="w-4 h-4" />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewMode((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2F5BFF] hover:text-[#1F44D6] px-2 py-1 rounded cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {previewMode ? "Edit Markdown" : "Preview"}
                </button>
              </div>
              {previewMode ? (
                <div className="p-4 min-h-[200px] max-h-[300px] overflow-y-auto bg-white">
                  {renderSafeMarkdownPreview(editing.content)}
                </div>
              ) : (
                <textarea
                  ref={editorRef}
                  rows={8}
                  value={editing.content}
                  onChange={(e) => setEditing({ ...editing, content: e.target.value })}
                  className="w-full bg-white px-4 py-3 text-sm text-[#0E1320] placeholder:text-[#8894AB] focus:outline-none resize-y leading-relaxed"
                />
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E6EAF2]">
              <div>
                <label className={LABEL_CLS}>SEO Meta Title</label>
                <input
                  value={editing.metaTitle}
                  onChange={(e) => setEditing({ ...editing, metaTitle: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>SEO Meta Description</label>
                <input
                  value={editing.metaDescription}
                  onChange={(e) => setEditing({ ...editing, metaDescription: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setPreviewMode(false);
                }}
                className={BTN_SECONDARY}
              >
                Cancel
              </button>
              <button type="submit" className={BTN_PRIMARY}>
                Save Post
              </button>
            </div>
          </form>
        )}
      </AdminModal>
    </>
  );
}

function PagesManager() {
  const { pages, setPages, logActivity, notify } = useAdmin();
  const [editing, setEditing] = useState<SitePage | null>(null);

  const mergedPages = mergeById(DEFAULT_SITE_PAGES, pages);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const updated: SitePage = { ...editing, updatedAt: new Date().toISOString().slice(0, 10) };
    setPages((prev) => {
      const exists = prev.some((p) => p.id === updated.id);
      return exists ? prev.map((p) => (p.id === updated.id ? updated : p)) : [updated, ...prev];
    });
    logActivity(`Updated live page content for "${updated.name}"`, "Pages Manager");
    notify(`${updated.name} saved & live on ${updated.path}`);
    setEditing(null);
  };

  return (
    <>
      <PageHeader
        title="Pages Manager"
        subtitle="Edit hero headlines, subtitles, and SEO meta tags for any public website page — synced live via Firestore."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mergedPages.map((page) => (
          <div
            key={page.id}
            className="rounded-xl border border-[#DCE2EE] bg-white p-5 flex flex-col justify-between gap-4 shadow-[0_6px_24px_-16px_rgba(14,19,32,0.1)]"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display font-semibold text-base text-[#0E1320] flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#2F5BFF]" />
                    {page.name}
                  </h3>
                  <a
                    href={page.path}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#2F5BFF] hover:underline mt-0.5"
                  >
                    {page.path}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <StatusDotLabel
                  label={page.status}
                  tone={page.status === "Published" ? "green" : "amber"}
                />
              </div>
              <p className="text-sm font-semibold text-[#0E1320] pt-1 whitespace-pre-line leading-snug">
                {page.heroTitle}
              </p>
              <p className="text-xs text-[#526078] line-clamp-2">{page.heroSubtitle}</p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#EEF1F7]">
              <span className="text-[11px] font-mono text-[#7A87A0] tabular-nums">
                Updated {page.updatedAt}
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={page.path}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#526078] hover:text-[#0E1320]"
                >
                  Open Live
                </a>
                <button
                  type="button"
                  onClick={() => setEditing({ ...page })}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2F5BFF] hover:text-[#1F44D6] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit Content
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AdminModal
        isOpen={Boolean(editing)}
        title={editing ? `Edit ${editing.name}` : "Edit Page"}
        subtitle="Changes set to Published update live on your public website immediately."
        onClose={() => setEditing(null)}
      >
        {editing && (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS}>Route Path</label>
                <input
                  value={editing.path}
                  onChange={(e) => setEditing({ ...editing, path: e.target.value })}
                  className={INPUT_CLS + " font-mono text-xs"}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Status</label>
                <select
                  value={editing.status}
                  onChange={(e) =>
                    setEditing({ ...editing, status: e.target.value as SitePage["status"] })
                  }
                  className={INPUT_CLS}
                >
                  <option value="Published">Published (Live on Website)</option>
                  <option value="Draft">Draft (Keep Live Default)</option>
                </select>
              </div>
            </div>
            <div>
              <label className={LABEL_CLS}>Hero Headline (press Enter for a 2-line heading)</label>
              <textarea
                rows={2}
                required
                value={editing.heroTitle}
                onChange={(e) => setEditing({ ...editing, heroTitle: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Hero Subtitle</label>
              <textarea
                rows={3}
                value={editing.heroSubtitle}
                onChange={(e) => setEditing({ ...editing, heroSubtitle: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div className="pt-2 border-t border-[#E6EAF2] space-y-3">
              <div>
                <label className={LABEL_CLS}>SEO Meta Title</label>
                <input
                  value={editing.metaTitle}
                  onChange={(e) => setEditing({ ...editing, metaTitle: e.target.value })}
                  className={INPUT_CLS}
                />
                <p className="text-[11px] text-[#7A87A0] mt-1 tabular-nums">
                  {editing.metaTitle.length} / 60 recommended characters
                </p>
              </div>
              <div>
                <label className={LABEL_CLS}>SEO Meta Description</label>
                <textarea
                  rows={2}
                  value={editing.metaDescription}
                  onChange={(e) => setEditing({ ...editing, metaDescription: e.target.value })}
                  className={INPUT_CLS}
                />
                <p className="text-[11px] text-[#7A87A0] mt-1 tabular-nums">
                  {editing.metaDescription.length} / 160 recommended characters
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              <button type="button" onClick={() => setEditing(null)} className={BTN_SECONDARY}>
                Cancel
              </button>
              <button type="submit" className={BTN_PRIMARY}>
                Save &amp; Publish
              </button>
            </div>
          </form>
        )}
      </AdminModal>
    </>
  );
}

function TestimonialsManager() {
  const { testimonials, setTestimonials, logActivity, notify, requestConfirm } = useAdmin();
  const [editing, setEditing] = useState<TestimonialItem | null>(null);
  const [isNew, setIsNew] = useState(false);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.trim()) return;
    if (isNew) {
      setTestimonials((prev) => [editing, ...prev]);
      logActivity(`Added testimonial entry from "${editing.name}"`, "Testimonials");
      notify("Testimonial saved (session only)");
    } else {
      setTestimonials((prev) => prev.map((t) => (t.id === editing.id ? editing : t)));
      logActivity(`Updated testimonial entry from "${editing.name}"`, "Testimonials");
      notify("Testimonial updated");
    }
    setEditing(null);
  };

  return (
    <>
      <PageHeader
        title="Testimonials"
        subtitle="Store verified client feedback before publishing it on the public portfolio."
        action={
          <button
            type="button"
            onClick={() => {
              setIsNew(true);
              setEditing({
                id: `test-${Date.now()}`,
                name: "",
                role: "",
                company: "",
                country: "",
                quote: "",
                status: "Draft (Sample)",
              });
            }}
            className={BTN_PRIMARY}
          >
            <Plus className="w-4 h-4" /> Add Testimonial
          </button>
        }
      />

      <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-4 py-3 text-xs text-amber-200/90 leading-relaxed">
        <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <span>
          Keep placeholder quotes marked <strong>Draft (Sample)</strong> or <strong>Hidden</strong>{" "}
          until verified client permission is received. Never publish fabricated testimonials.
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display font-semibold text-base text-[#F5F7FF]">{t.name}</h3>
                  <p className="text-xs text-[#8C98B5]">
                    {t.role} · {t.company} ({t.country})
                  </p>
                </div>
                <StatusDotLabel
                  label={t.status}
                  tone={
                    t.status === "Published"
                      ? "green"
                      : t.status === "Hidden"
                      ? "slate"
                      : "amber"
                  }
                />
              </div>
              <p className="text-sm text-[#C3CCE0] italic leading-relaxed">“{t.quote}”</p>
            </div>
            <div className="flex items-center justify-end gap-1 pt-3 border-t border-white/[0.06]">
              <button
                type="button"
                aria-label={`Edit ${t.name}`}
                onClick={() => {
                  setIsNew(false);
                  setEditing({ ...t });
                }}
                className="p-2 rounded-lg text-[#929DB8] hover:text-white hover:bg-white/[0.06] cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label={`Delete ${t.name}`}
                onClick={() =>
                  requestConfirm({
                    title: "Delete Testimonial",
                    description: `Remove testimonial from "${t.name}"?`,
                    onConfirm: () => {
                      setTestimonials((prev) => prev.filter((item) => item.id !== t.id));
                      logActivity(`Deleted testimonial "${t.name}"`, "Testimonials");
                      notify("Testimonial deleted", "warning");
                    },
                  })
                }
                className="p-2 rounded-lg text-[#929DB8] hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <AdminModal
        isOpen={Boolean(editing)}
        title={isNew ? "Add Testimonial" : "Edit Testimonial"}
        onClose={() => setEditing(null)}
      >
        {editing && (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS}>Client Name</label>
                <input
                  required
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Role / Title</label>
                <input
                  value={editing.role}
                  onChange={(e) => setEditing({ ...editing, role: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Company</label>
                <input
                  value={editing.company}
                  onChange={(e) => setEditing({ ...editing, company: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Country</label>
                <input
                  value={editing.country}
                  onChange={(e) => setEditing({ ...editing, country: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>
            </div>
            <div>
              <label className={LABEL_CLS}>Status</label>
              <select
                value={editing.status}
                onChange={(e) =>
                  setEditing({ ...editing, status: e.target.value as TestimonialItem["status"] })
                }
                className={INPUT_CLS}
              >
                <option value="Draft (Sample)">Draft (Sample)</option>
                <option value="Hidden">Hidden</option>
                <option value="Published">Published (Verified Only)</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Quote</label>
              <textarea
                rows={4}
                required
                value={editing.quote}
                onChange={(e) => setEditing({ ...editing, quote: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              <button type="button" onClick={() => setEditing(null)} className={BTN_SECONDARY}>
                Cancel
              </button>
              <button type="submit" className={BTN_PRIMARY}>
                Save Testimonial
              </button>
            </div>
          </form>
        )}
      </AdminModal>
    </>
  );
}

export default function ContentManagement({ section }: { section: CmsSection }) {
  switch (section) {
    case "services":
      return <ServicesEditor />;
    case "portfolio":
      return <PortfolioEditor />;
    case "case-studies":
      return <CaseStudiesEditor />;
    case "blog":
      return <BlogManager />;
    case "pages":
      return <PagesManager />;
    case "testimonials":
      return <TestimonialsManager />;
  }
}
