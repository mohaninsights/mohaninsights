import { Fragment, useState, useRef, useEffect, useMemo, type FormEvent, type KeyboardEvent } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  Link2,
  Quote,
  Globe,
  AlertCircle,
  ExternalLink,
  ArrowLeft,
  ImagePlus,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { useAdmin } from "../AdminContext";
import {
  isFirestoreImageRef,
  uploadBlogImageFile,
  useResolvedBlogImage,
} from "../../lib/blogImages";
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

function renderInlinePreview(text: string) {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*\n]+\*|\[[^\]]+\]\([^)]+\))/g;
  return text.split(tokenRegex).map((part, idx) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#0E1320]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (linkMatch) {
      const [, label, rawUrl] = linkMatch;
      const url = rawUrl.trim();
      const safe =
        (url.startsWith("/") && !url.startsWith("//")) ||
        url.startsWith("https://") ||
        url.startsWith("http://") ||
        url.startsWith("mailto:");
      return safe ? (
        <a
          key={idx}
          href={url}
          target={url.startsWith("http") ? "_blank" : undefined}
          rel={url.startsWith("http") ? "noopener noreferrer" : undefined}
          className="text-[#2F5BFF] underline underline-offset-2"
        >
          {label}
        </a>
      ) : (
        <span key={idx}>{label}</span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function ResolvedPreviewImage({
  src,
  alt,
  className = "",
  caption,
}: {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
}) {
  const { url, loading, failed } = useResolvedBlogImage(src);
  const [imgError, setImgError] = useState(false);

  if (loading) {
    return (
      <div className="my-3 h-44 w-full rounded-xl border border-[#DCE2EE] bg-[#F4F7FC] animate-pulse" />
    );
  }
  if (!url || failed || imgError) {
    return (
      <div className="my-3 rounded-xl border border-dashed border-amber-300 bg-amber-50 px-4 py-6 text-center text-xs text-amber-800">
        Could not load image preview.
      </div>
    );
  }
  return (
    <figure className="my-4 space-y-1.5">
      <img
        src={url}
        alt={alt || "Blog image preview"}
        onError={() => setImgError(true)}
        className={`w-full max-h-80 object-cover rounded-xl border border-[#DCE2EE] bg-white ${className}`}
      />
      {caption && (
        <figcaption className="text-center text-xs text-[#64728A]">{caption}</figcaption>
      )}
    </figure>
  );
}

function renderSafeMarkdownPreview(text: string) {
  const lines = text.split("\n");
  return lines.map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={idx} className="h-3" />;
    const imgMatch = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(trimmed);
    if (imgMatch) {
      const [, alt, rawUrl] = imgMatch;
      const refOrUrl = rawUrl.trim();
      const safe =
        isFirestoreImageRef(refOrUrl) ||
        (refOrUrl.startsWith("/") && !refOrUrl.startsWith("//")) ||
        refOrUrl.startsWith("https://") ||
        refOrUrl.startsWith("http://");
      if (!safe) return null;
      return (
        <Fragment key={idx}>
          <ResolvedPreviewImage
            src={refOrUrl}
            alt={alt.trim() || "Blog image preview"}
            caption={alt.trim() || undefined}
          />
        </Fragment>
      );
    }
    if (trimmed.startsWith("### ")) {
      return (
        <h4 key={idx} className="font-display font-semibold text-base text-[#0E1320] mt-3 mb-1">
          {renderInlinePreview(trimmed.slice(4))}
        </h4>
      );
    }
    if (trimmed.startsWith("## ")) {
      return (
        <h3 key={idx} className="font-display font-semibold text-lg text-[#0E1320] mt-4 mb-1.5">
          {renderInlinePreview(trimmed.slice(3))}
        </h3>
      );
    }
    if (trimmed.startsWith("> ")) {
      return (
        <blockquote
          key={idx}
          className="border-l-2 border-[#2F5BFF] pl-3.5 py-1 italic text-[#364359] bg-[#F4F7FC] rounded-r my-2"
        >
          {renderInlinePreview(trimmed.slice(2))}
        </blockquote>
      );
    }
    if (trimmed.startsWith("- ")) {
      return (
        <li key={idx} className="ml-5 list-disc text-sm text-[#364359] leading-relaxed">
          {renderInlinePreview(trimmed.slice(2))}
        </li>
      );
    }
    return (
      <p key={idx} className="text-sm text-[#364359] leading-relaxed">
        {renderInlinePreview(trimmed)}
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

const BLOG_DRAFT_STORAGE_KEY = "mohaninsights_blog_editor_draft_v1";

interface StoredBlogDraft {
  isNew: boolean;
  post: BlogPost;
  savedAt: string;
}

type BlogFieldErrors = Partial<
  Record<
    "title" | "slug" | "category" | "tags" | "featuredImage" | "content" | "metaTitle" | "metaDescription",
    string
  >
>;

function readLocalBlogDraft(): StoredBlogDraft | null {
  try {
    const raw = window.localStorage.getItem(BLOG_DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredBlogDraft;
    if (!parsed || !parsed.post || typeof parsed.post.id !== "string") return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeLocalBlogDraft(draft: StoredBlogDraft) {
  try {
    window.localStorage.setItem(BLOG_DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota errors
  }
}

function clearLocalBlogDraft() {
  try {
    window.localStorage.removeItem(BLOG_DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

function normalizeBlogSlugInput(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function validateBlogPost(
  post: BlogPost,
  existingPosts: BlogPost[],
  currentSlug: string
): BlogFieldErrors {
  const errors: BlogFieldErrors = {};
  const trimmedTitle = post.title.trim();
  if (!trimmedTitle) {
    errors.title = "Please enter an article title.";
  } else if (trimmedTitle.length > 220) {
    errors.title = "Title must be 220 characters or fewer.";
  }

  if (!currentSlug) {
    errors.slug = "Please enter a URL slug (letters, numbers, and hyphens only).";
  } else if (currentSlug.length > 180) {
    errors.slug = "Slug must be 180 characters or fewer.";
  } else if (!/^[a-z0-9-]+$/.test(currentSlug)) {
    errors.slug = "Slug may only contain lowercase letters, numbers, and hyphens.";
  } else if (existingPosts.some((b) => b.id !== post.id && b.slug === currentSlug)) {
    errors.slug = `The URL "/blogs/${currentSlug}" is already used by another post.`;
  }

  if (post.category.length > 100) {
    errors.category = "Category must be 100 characters or fewer.";
  }
  if (post.tags.length > 300) {
    errors.tags = "Tags must be 300 characters or fewer.";
  }

  const trimmedImg = post.featuredImage.trim();
  if (trimmedImg.length > 1000) {
    errors.featuredImage = "Featured image URL must be 1,000 characters or fewer.";
  } else if (trimmedImg && /^(javascript|data|vbscript):/i.test(trimmedImg)) {
    errors.featuredImage = "Please enter a valid http(s) URL or relative image path.";
  }

  const trimmedContent = post.content.trim();
  if (!trimmedContent) {
    errors.content = "Please write article content before saving.";
  } else if (post.content.length > 50000) {
    errors.content = "Article content must be 50,000 characters or fewer.";
  }

  if (post.metaTitle.length > 180) {
    errors.metaTitle = "SEO Meta Title must be 180 characters or fewer.";
  }
  if (post.metaDescription.length > 400) {
    errors.metaDescription = "SEO Meta Description must be 400 characters or fewer.";
  }

  return errors;
}

function serializeBlogDraft(post: BlogPost | null): string {
  if (!post) return "";
  return JSON.stringify({
    title: post.title,
    slug: post.slug,
    category: post.category,
    tags: post.tags,
    featuredImage: post.featuredImage,
    content: post.content,
    metaTitle: post.metaTitle,
    metaDescription: post.metaDescription,
    status: post.status,
  });
}

function BlogManager() {
  const {
    blogPosts,
    saveBlogPost,
    deleteBlogPost,
    setHasUnsavedChanges,
    globalSearch,
    logActivity,
    notify,
    requestConfirm,
  } = useAdmin();
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [initialSnapshot, setInitialSnapshot] = useState("");
  const [isNew, setIsNew] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<BlogFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [autosaveLabel, setAutosaveLabel] = useState<string | null>(null);
  const [savedDraftPrompt, setSavedDraftPrompt] = useState<StoredBlogDraft | null>(() =>
    readLocalBlogDraft()
  );
  const [featuredImgError, setFeaturedImgError] = useState(false);
  const [featuredUploading, setFeaturedUploading] = useState(false);
  const [featuredUploadError, setFeaturedUploadError] = useState<string | null>(null);
  const [showFeaturedUrlInput, setShowFeaturedUrlInput] = useState(false);
  const featuredFileInputRef = useRef<HTMLInputElement | null>(null);

  const [activeToolPanel, setActiveToolPanel] = useState<"image" | "link" | null>(null);
  const [insertImgUrl, setInsertImgUrl] = useState("");
  const [insertImgAlt, setInsertImgAlt] = useState("");
  const [inlineUploading, setInlineUploading] = useState(false);
  const [inlineUploadError, setInlineUploadError] = useState<string | null>(null);
  const [showInlineUrlInput, setShowInlineUrlInput] = useState(false);
  const inlineFileInputRef = useRef<HTMLInputElement | null>(null);

  const [insertLinkText, setInsertLinkText] = useState("");
  const [insertLinkUrl, setInsertLinkUrl] = useState("https://");
  const editorRef = useRef<HTMLTextAreaElement | null>(null);

  const handleFeaturedFileSelected = async (file: File | undefined) => {
    if (!file) return;
    setFeaturedUploadError(null);
    setFeaturedImgError(false);
    setFeaturedUploading(true);
    try {
      const uploaded = await uploadBlogImageFile(file);
      setEditing((prev) => (prev ? { ...prev, featuredImage: uploaded.ref } : prev));
      if (fieldErrors.featuredImage) {
        setFieldErrors((prev) => ({ ...prev, featuredImage: undefined }));
      }
      notify(`Featured image uploaded (${uploaded.approxKb} KB)`);
    } catch (err) {
      setFeaturedUploadError(
        err instanceof Error ? err.message : "Could not upload image. Please try another file."
      );
    } finally {
      setFeaturedUploading(false);
      if (featuredFileInputRef.current) featuredFileInputRef.current.value = "";
    }
  };

  const handleInlineFileSelected = async (file: File | undefined) => {
    if (!file) return;
    setInlineUploadError(null);
    setInlineUploading(true);
    try {
      const uploaded = await uploadBlogImageFile(file);
      setInsertImgUrl(uploaded.ref);
      if (!insertImgAlt.trim()) {
        setInsertImgAlt(file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
      }
      notify(`Image ready to insert (${uploaded.approxKb} KB)`);
    } catch (err) {
      setInlineUploadError(
        err instanceof Error ? err.message : "Could not upload image. Please try another file."
      );
    } finally {
      setInlineUploading(false);
      if (inlineFileInputRef.current) inlineFileInputRef.current.value = "";
    }
  };
  const latestDraftRef = useRef<{ editing: BlogPost | null; isDirty: boolean; isNew: boolean }>({
    editing: null,
    isDirty: false,
    isNew: false,
  });

  const isDirty = useMemo(
    () => Boolean(editing) && serializeBlogDraft(editing) !== initialSnapshot,
    [editing, initialSnapshot]
  );

  latestDraftRef.current = { editing, isDirty, isNew };

  // Inform AdminContext so switching sidebar sections warns before discarding unsaved edits
  useEffect(() => {
    setHasUnsavedChanges(isDirty);
    return () => {
      setHasUnsavedChanges(false);
    };
  }, [isDirty, setHasUnsavedChanges]);

  // Warn before browser refresh / tab close when blog edits are unsaved
  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [isDirty]);

  // Auto-save active blog edits locally (debounced) so work is never lost on refresh
  useEffect(() => {
    if (!editing || !isDirty) return;
    const timer = window.setTimeout(() => {
      const savedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      writeLocalBlogDraft({ isNew, post: editing, savedAt });
      setAutosaveLabel(`Draft saved locally at ${savedAt}`);
    }, 450);
    return () => window.clearTimeout(timer);
  }, [editing, isDirty, isNew]);

  // Flush the latest unsaved draft synchronously if component unmounts unexpectedly
  useEffect(() => {
    return () => {
      const current = latestDraftRef.current;
      if (current.editing && current.isDirty) {
        const savedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        writeLocalBlogDraft({ isNew: current.isNew, post: current.editing, savedAt });
      }
    };
  }, []);

  const filtered = blogPosts.filter((b) =>
    `${b.title} ${b.slug} ${b.category} ${b.tags}`.toLowerCase().includes(globalSearch.toLowerCase())
  );

  const openEditor = (post: BlogPost, creating: boolean) => {
    setIsNew(creating);
    setSlugTouched(!creating && Boolean(post.slug));
    setPreviewMode(false);
    setFieldErrors({});
    setSubmitError(null);
    setConfirmDiscard(false);
    setAutosaveLabel(null);
    setEditing({ ...post });
    setInitialSnapshot(serializeBlogDraft(post));
  };

  const closeEditorImmediately = () => {
    setEditing(null);
    setInitialSnapshot("");
    setPreviewMode(false);
    setFieldErrors({});
    setSubmitError(null);
    setConfirmDiscard(false);
    setAutosaveLabel(null);
    setHasUnsavedChanges(false);
  };

  const handleRequestClose = () => {
    if (isSaving) return;
    if (isDirty) {
      setConfirmDiscard(true);
      return;
    }
    closeEditorImmediately();
  };

  const handleDiscardChanges = () => {
    clearLocalBlogDraft();
    setSavedDraftPrompt(null);
    closeEditorImmediately();
  };

  const handleRestoreDraft = () => {
    if (!savedDraftPrompt) return;
    const restored = savedDraftPrompt.post;
    setIsNew(savedDraftPrompt.isNew);
    setSlugTouched(Boolean(restored.slug));
    setPreviewMode(false);
    setFieldErrors({});
    setSubmitError(null);
    setConfirmDiscard(false);
    setAutosaveLabel(`Restored draft from ${savedDraftPrompt.savedAt}`);
    setEditing({ ...restored });
    // Keep initialSnapshot empty so restored draft is recognized as unsaved until saved to Firestore
    setInitialSnapshot("");
    setSavedDraftPrompt(null);
  };

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
    }
  };

  const applyFormat = (prefix: string, suffix = "", placeholder = "text") => {
    if (!editing || !editorRef.current) return;
    const el = editorRef.current;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = editing.content.slice(start, end) || placeholder;
    const insert = prefix + selected + suffix;
    setEditing((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        content: prev.content.slice(0, start) + insert + prev.content.slice(end),
      };
    });
    if (fieldErrors.content) {
      setFieldErrors((prev) => ({ ...prev, content: undefined }));
    }
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + prefix.length, start + prefix.length + selected.length);
    });
  };

  const insertSnippetAtCursor = (snippet: string) => {
    if (!editing) return;
    const el = editorRef.current;
    const start = el ? el.selectionStart : editing.content.length;
    const end = el ? el.selectionEnd : editing.content.length;
    setEditing((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        content: prev.content.slice(0, start) + snippet + prev.content.slice(end),
      };
    });
    if (fieldErrors.content) {
      setFieldErrors((prev) => ({ ...prev, content: undefined }));
    }
    window.requestAnimationFrame(() => {
      if (!el) return;
      el.focus();
      const caret = start + snippet.length;
      el.setSelectionRange(caret, caret);
    });
  };

  const openLinkTool = () => {
    if (activeToolPanel === "link") {
      setActiveToolPanel(null);
      return;
    }
    const el = editorRef.current;
    const selected =
      editing && el ? editing.content.slice(el.selectionStart, el.selectionEnd).trim() : "";
    setInsertLinkText(selected);
    setInsertLinkUrl("https://");
    setActiveToolPanel("link");
  };

  const handleConfirmInsertLink = () => {
    const url = insertLinkUrl.trim();
    if (!url || /^(javascript|data|vbscript):/i.test(url)) return;
    const text = insertLinkText.trim() || url;
    insertSnippetAtCursor(`[${text}](${url})`);
    setInsertLinkText("");
    setInsertLinkUrl("https://");
    setActiveToolPanel(null);
  };

  const handleConfirmInsertImage = () => {
    const url = insertImgUrl.trim();
    if (!url || /^(javascript|data|vbscript):/i.test(url)) return;
    const alt = insertImgAlt.trim() || "Article visual";
    insertSnippetAtCursor(`\n\n![${alt}](${url})\n\n`);
    setInsertImgUrl("");
    setInsertImgAlt("");
    setActiveToolPanel(null);
  };

  const persistPost = async (overrideStatus?: BlogPost["status"]) => {
    if (!editing || isSaving) return;

    const candidateStatus = overrideStatus ?? editing.status;
    const normalizedSlug = normalizeBlogSlugInput(editing.slug || editing.title);
    const candidate: BlogPost = {
      ...editing,
      title: editing.title.trim(),
      slug: normalizedSlug,
      category: editing.category.trim(),
      tags: editing.tags.trim(),
      featuredImage: editing.featuredImage.trim(),
      metaTitle: editing.metaTitle.trim(),
      metaDescription: editing.metaDescription.trim(),
      status: candidateStatus,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    const errors = validateBlogPost(candidate, blogPosts, normalizedSlug);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError("Please fix the highlighted fields before saving. Your draft is still here.");
      return;
    }

    setFieldErrors({});
    setSubmitError(null);
    setIsSaving(true);

    const result = await saveBlogPost(candidate, isNew);
    setIsSaving(false);

    if (!result.ok || !result.post) {
      setSubmitError(
        result.error || "Could not save this blog post. Your content has been preserved — please try again."
      );
      notify("Save failed — your draft is still open", "error");
      return;
    }

    const saved = result.post;
    clearLocalBlogDraft();
    setSavedDraftPrompt(null);
    logActivity(
      `${isNew ? "Created" : "Updated"} blog post "${saved.title}" (${saved.status})`,
      "Blog Manager"
    );

    if (overrideStatus === "Draft") {
      // Keep the user right inside the editor when clicking "Save Draft"
      setIsNew(false);
      setSlugTouched(true);
      setEditing({ ...saved });
      setInitialSnapshot(serializeBlogDraft(saved));
      setHasUnsavedChanges(false);
      setAutosaveLabel("Draft saved to Firestore");
      notify("Draft saved to Firestore");
      return;
    }

    notify(
      saved.status === "Published"
        ? `Blog post live at /blogs/${saved.slug}`
        : "Blog draft saved to Firestore"
    );
    closeEditorImmediately();
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    void persistPost();
  };

  if (editing) {
    return (
      <>
        <PageHeader
          title={isNew ? "Create Blog Post" : "Edit Blog Post"}
          subtitle={
            autosaveLabel
              ? `Posts set to Published appear immediately on /blogs · ${autosaveLabel}`
              : "Dedicated editor — your work stays open and auto-saves locally until you publish or leave."
          }
          action={
            <button
              type="button"
              disabled={isSaving}
              onClick={handleRequestClose}
              className={BTN_SECONDARY}
            >
              <ArrowLeft className="w-4 h-4" /> Back to Blogs
            </button>
          }
        />

        <div className="rounded-2xl border border-[#DCE2EE] bg-white p-5 sm:p-7 shadow-[0_6px_24px_-16px_rgba(14,19,32,0.12)]">
          <form onSubmit={handleSave} noValidate className="space-y-5">
            {confirmDiscard && (
              <div
                role="alert"
                className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <p className="text-xs sm:text-sm text-amber-900">
                  You have unsaved changes. Discard them and return to the blog list?
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setConfirmDiscard(false)}
                    className={BTN_SECONDARY}
                  >
                    Keep Editing
                  </button>
                  <button
                    type="button"
                    onClick={handleDiscardChanges}
                    className="px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    Discard &amp; Go Back
                  </button>
                </div>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm text-rose-800 flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS} htmlFor="blog-title">
                  Title *
                </label>
                <input
                  id="blog-title"
                  value={editing.title}
                  onKeyDown={handleInputKeyDown}
                  onChange={(e) => {
                    const title = e.target.value;
                    setEditing((prev) =>
                      prev
                        ? {
                            ...prev,
                            title,
                            slug: isNew && !slugTouched ? normalizeBlogSlugInput(title) : prev.slug,
                          }
                        : prev
                    );
                    if (fieldErrors.title) {
                      setFieldErrors((prev) => ({ ...prev, title: undefined }));
                    }
                  }}
                  className={`${INPUT_CLS} ${fieldErrors.title ? "border-rose-400 focus:border-rose-500" : ""}`}
                  placeholder="e.g. Practical Technical SEO Checklist"
                />
                {fieldErrors.title && (
                  <p className="mt-1 text-xs text-rose-600">{fieldErrors.title}</p>
                )}
              </div>
              <div>
                <label className={LABEL_CLS} htmlFor="blog-slug">
                  URL Slug (/blogs/...) *
                </label>
                <input
                  id="blog-slug"
                  value={editing.slug}
                  onKeyDown={handleInputKeyDown}
                  onChange={(e) => {
                    setSlugTouched(true);
                    const raw = e.target.value.toLowerCase().replace(/\s+/g, "-");
                    setEditing((prev) => (prev ? { ...prev, slug: raw } : prev));
                    if (fieldErrors.slug) {
                      setFieldErrors((prev) => ({ ...prev, slug: undefined }));
                    }
                  }}
                  onBlur={() => {
                    setEditing((prev) =>
                      prev ? { ...prev, slug: normalizeBlogSlugInput(prev.slug || prev.title) } : prev
                    );
                  }}
                  className={`${INPUT_CLS} font-mono text-xs ${fieldErrors.slug ? "border-rose-400 focus:border-rose-500" : ""}`}
                  placeholder="technical-seo-checklist"
                />
                {fieldErrors.slug ? (
                  <p className="mt-1 text-xs text-rose-600">{fieldErrors.slug}</p>
                ) : (
                  <p className="mt-1 text-[11px] font-mono text-[#64728A] truncate">
                    Live URL: https://mohaninsights.vercel.app/blogs/{normalizeBlogSlugInput(editing.slug || editing.title) || "your-slug"}
                  </p>
                )}
              </div>
              <div>
                <label className={LABEL_CLS} htmlFor="blog-category">
                  Category
                </label>
                <select
                  id="blog-category"
                  value={
                    INSIGHT_CATEGORY_PRESETS.includes(editing.category)
                      ? editing.category
                      : "__custom"
                  }
                  onChange={(e) => {
                    const nextCategory = e.target.value;
                    if (nextCategory !== "__custom") {
                      setEditing((prev) => (prev ? { ...prev, category: nextCategory } : prev));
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
                {fieldErrors.category && (
                  <p className="mt-1 text-xs text-rose-600">{fieldErrors.category}</p>
                )}
              </div>
              <div>
                <label className={LABEL_CLS} htmlFor="blog-status">
                  Status
                </label>
                <select
                  id="blog-status"
                  value={editing.status}
                  onChange={(e) => {
                    const nextStatus = e.target.value as BlogPost["status"];
                    setEditing((prev) => (prev ? { ...prev, status: nextStatus } : prev));
                  }}
                  className={INPUT_CLS}
                >
                  <option value="Draft">Draft (Hidden)</option>
                  <option value="Published">Published (Live on /blogs)</option>
                </select>
              </div>
              <div>
                <label className={LABEL_CLS} htmlFor="blog-tags">
                  Tags (comma separated)
                </label>
                <input
                  id="blog-tags"
                  value={editing.tags}
                  onKeyDown={handleInputKeyDown}
                  onChange={(e) => {
                    const tags = e.target.value;
                    setEditing((prev) => (prev ? { ...prev, tags } : prev));
                    if (fieldErrors.tags) {
                      setFieldErrors((prev) => ({ ...prev, tags: undefined }));
                    }
                  }}
                  className={INPUT_CLS}
                  placeholder="seo, checklist, indexing"
                />
                {fieldErrors.tags && (
                  <p className="mt-1 text-xs text-rose-600">{fieldErrors.tags}</p>
                )}
              </div>
              <div>
                <span className={LABEL_CLS}>Featured Image (optional)</span>
                <input
                  ref={featuredFileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => void handleFeaturedFileSelected(e.target.files?.[0])}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={featuredUploading}
                    onClick={() => featuredFileInputRef.current?.click()}
                    className={`${BTN_SECONDARY} ${featuredUploading ? "opacity-65" : ""}`}
                  >
                    {featuredUploading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#2F5BFF]" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 text-[#2F5BFF]" />
                        {editing.featuredImage.trim() ? "Replace Image" : "Add Featured Image"}
                      </>
                    )}
                  </button>
                  {editing.featuredImage.trim() && (
                    <button
                      type="button"
                      onClick={() => {
                        setFeaturedImgError(false);
                        setFeaturedUploadError(null);
                        setEditing((prev) => (prev ? { ...prev, featuredImage: "" } : prev));
                      }}
                      className="text-xs font-medium text-rose-600 hover:underline px-2 py-1 cursor-pointer"
                    >
                      Remove
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowFeaturedUrlInput((v) => !v)}
                    className="text-xs text-[#64728A] hover:text-[#2F5BFF] underline underline-offset-2 ml-auto cursor-pointer"
                  >
                    {showFeaturedUrlInput ? "Hide URL input" : "Use URL instead"}
                  </button>
                </div>

                {showFeaturedUrlInput && (
                  <input
                    id="blog-image"
                    value={isFirestoreImageRef(editing.featuredImage) ? "" : editing.featuredImage}
                    onKeyDown={handleInputKeyDown}
                    onChange={(e) => {
                      const featuredImage = e.target.value;
                      setFeaturedImgError(false);
                      setEditing((prev) => (prev ? { ...prev, featuredImage } : prev));
                      if (fieldErrors.featuredImage) {
                        setFieldErrors((prev) => ({ ...prev, featuredImage: undefined }));
                      }
                    }}
                    className={`${INPUT_CLS} mt-2.5 ${fieldErrors.featuredImage ? "border-rose-400 focus:border-rose-500" : ""}`}
                    placeholder="https://images.unsplash.com/... or /assets/cover.jpg"
                  />
                )}

                {featuredUploadError && (
                  <p className="mt-1.5 text-xs text-rose-600">{featuredUploadError}</p>
                )}
                {fieldErrors.featuredImage ? (
                  <p className="mt-1.5 text-xs text-rose-600">{fieldErrors.featuredImage}</p>
                ) : (
                  <p className="mt-1.5 text-[11px] text-[#64728A]">
                    Upload JPG, PNG, or WebP from your computer or phone — auto-optimised and shown on /blogs and the article header.
                  </p>
                )}
              </div>
            </div>

            {editing.featuredImage.trim() && (
              <div className="rounded-xl border border-[#DCE2EE] bg-[#F8FAFD] p-3.5 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="w-full sm:w-52 shrink-0">
                  <ResolvedPreviewImage
                    src={editing.featuredImage.trim()}
                    alt="Featured cover preview"
                    className="my-0 aspect-[16/10] max-h-none"
                  />
                </div>
                <div className="space-y-1.5 text-xs text-[#4D5A72] min-w-0">
                  <p className="font-semibold text-[#0E1320]">Featured Image Ready</p>
                  <p className="text-[11px] text-[#64728A]">
                    {isFirestoreImageRef(editing.featuredImage)
                      ? "Uploaded directly from your device and saved safely for your live blog."
                      : editing.featuredImage.trim()}
                  </p>
                  <div className="flex items-center gap-3 pt-0.5">
                    <button
                      type="button"
                      onClick={() => featuredFileInputRef.current?.click()}
                      className="text-[#2F5BFF] hover:underline font-medium cursor-pointer"
                    >
                      Change image
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFeaturedImgError(false);
                        setFeaturedUploadError(null);
                        setEditing((prev) => (prev ? { ...prev, featuredImage: "" } : prev));
                      }}
                      className="text-rose-600 hover:underline font-medium cursor-pointer"
                    >
                      Remove image
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div>
              <div
                className={`rounded-xl border bg-white overflow-hidden ${fieldErrors.content ? "border-rose-400" : "border-[#D4DCEE]"}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-[#E6EAF2] bg-[#F8FAFD]">
                  <div className="flex flex-wrap items-center gap-1">
                    {[
                      { icon: Heading2, label: "Heading (H2)", fn: () => applyFormat("## ", "", "Section Heading") },
                      { icon: Heading3, label: "Subheading (H3)", fn: () => applyFormat("### ", "", "Subheading") },
                      { icon: Bold, label: "Bold", fn: () => applyFormat("**", "**", "bold text") },
                      { icon: Italic, label: "Italic", fn: () => applyFormat("*", "*", "italic text") },
                      { icon: List, label: "Bullet list", fn: () => applyFormat("- ", "", "List item") },
                      { icon: Quote, label: "Quote / Callout", fn: () => applyFormat("> ", "", "Key insight") },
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
                    <span className="h-4 w-px bg-[#DCE2EE] mx-1" aria-hidden="true" />
                    <button
                      type="button"
                      disabled={previewMode}
                      onClick={() =>
                        setActiveToolPanel((cur) => (cur === "image" ? null : "image"))
                      }
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors disabled:opacity-40 cursor-pointer ${
                        activeToolPanel === "image"
                          ? "bg-[#2F5BFF] text-white"
                          : "bg-white border border-[#D4DCEE] text-[#0E1320] hover:border-[#2F5BFF]/60"
                      }`}
                    >
                      <ImagePlus className="w-3.5 h-3.5" />
                      Add Image
                    </button>
                    <button
                      type="button"
                      disabled={previewMode}
                      onClick={openLinkTool}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors disabled:opacity-40 cursor-pointer ${
                        activeToolPanel === "link"
                          ? "bg-[#2F5BFF] text-white"
                          : "bg-white border border-[#D4DCEE] text-[#0E1320] hover:border-[#2F5BFF]/60"
                      }`}
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      Add URL / Link
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveToolPanel(null);
                      setPreviewMode((v) => !v);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2F5BFF] hover:text-[#1F44D6] px-2 py-1 rounded cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {previewMode ? "Edit Markdown" : "Preview"}
                  </button>
                </div>

                {!previewMode && activeToolPanel === "image" && (
                  <div className="px-4 py-4 border-b border-[#DCE2EE] bg-[#F4F7FF] space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-[#1D3FD1]">
                        Add Image to Article
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveToolPanel(null)}
                        aria-label="Close image panel"
                        className="text-[#526078] hover:text-[#0E1320] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <input
                      ref={inlineFileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => void handleInlineFileSelected(e.target.files?.[0])}
                    />

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        disabled={inlineUploading}
                        onClick={() => inlineFileInputRef.current?.click()}
                        className={`${BTN_SECONDARY} py-1.5 px-3 text-xs ${inlineUploading ? "opacity-65" : ""}`}
                      >
                        {inlineUploading ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#2F5BFF]" />
                            Uploading...
                          </>
                        ) : (
                          <>
                            <Upload className="w-3.5 h-3.5 text-[#2F5BFF]" />
                            {insertImgUrl ? "Choose Different File" : "Upload Image from File"}
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowInlineUrlInput((v) => !v)}
                        className="text-[11px] text-[#526078] hover:text-[#2F5BFF] underline underline-offset-2 cursor-pointer"
                      >
                        {showInlineUrlInput ? "Hide URL option" : "or paste URL"}
                      </button>
                    </div>

                    {inlineUploadError && (
                      <p className="text-xs text-rose-600">{inlineUploadError}</p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {showInlineUrlInput && (
                        <input
                          type="url"
                          value={isFirestoreImageRef(insertImgUrl) ? "" : insertImgUrl}
                          onKeyDown={handleInputKeyDown}
                          onChange={(e) => setInsertImgUrl(e.target.value)}
                          placeholder="Image URL (https://... or /assets/...)"
                          className={INPUT_CLS}
                        />
                      )}
                      <input
                        type="text"
                        value={insertImgAlt}
                        onKeyDown={handleInputKeyDown}
                        onChange={(e) => setInsertImgAlt(e.target.value)}
                        placeholder="Caption / Alt text (good for SEO)"
                        className={`${INPUT_CLS} ${showInlineUrlInput ? "" : "sm:col-span-2"}`}
                      />
                    </div>

                    {insertImgUrl.trim() && (
                      <div className="max-w-xs">
                        <ResolvedPreviewImage
                          src={insertImgUrl.trim()}
                          alt={insertImgAlt.trim() || "Preview"}
                          className="my-0 max-h-40"
                        />
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] text-[#526078]">
                        {insertImgUrl.trim()
                          ? "Ready — click Insert Image to place it at your cursor."
                          : "Select an image file first, then insert it into your article."}
                      </span>
                      <button
                        type="button"
                        onClick={handleConfirmInsertImage}
                        disabled={!insertImgUrl.trim() || inlineUploading}
                        className={`${BTN_PRIMARY} disabled:opacity-50 py-1.5 px-3 text-xs`}
                      >
                        Insert Image
                      </button>
                    </div>
                  </div>
                )}

                {!previewMode && activeToolPanel === "link" && (
                  <div className="px-4 py-3.5 border-b border-[#DCE2EE] bg-[#F4F7FF] space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-[#1D3FD1]">
                        Insert Link / URL into Article
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveToolPanel(null)}
                        aria-label="Close link panel"
                        className="text-[#526078] hover:text-[#0E1320] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={insertLinkText}
                        onKeyDown={handleInputKeyDown}
                        onChange={(e) => setInsertLinkText(e.target.value)}
                        placeholder="Anchor text (e.g. Technical SEO Audit)"
                        className={INPUT_CLS}
                      />
                      <input
                        type="url"
                        value={insertLinkUrl}
                        onKeyDown={handleInputKeyDown}
                        onChange={(e) => setInsertLinkUrl(e.target.value)}
                        placeholder="https://example.com or /services"
                        className={INPUT_CLS}
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] text-[#526078]">
                        Inserts <code className="font-mono">[Anchor text](url)</code> at your cursor position.
                      </span>
                      <button
                        type="button"
                        onClick={handleConfirmInsertLink}
                        disabled={!insertLinkUrl.trim()}
                        className={`${BTN_PRIMARY} disabled:opacity-50 py-1.5 px-3 text-xs`}
                      >
                        Insert Link
                      </button>
                    </div>
                  </div>
                )}

                {previewMode ? (
                  <div className="p-5 min-h-[280px] overflow-y-auto bg-white space-y-4">
                    {editing.featuredImage.trim() && !featuredImgError && (
                      <ResolvedPreviewImage
                        src={editing.featuredImage.trim()}
                        alt={editing.title || "Featured cover preview"}
                        className="max-h-72 my-0"
                      />
                    )}
                    <div>{renderSafeMarkdownPreview(editing.content)}</div>
                  </div>
                ) : (
                  <textarea
                    ref={editorRef}
                    rows={12}
                    value={editing.content}
                    onChange={(e) => {
                      const content = e.target.value;
                      setEditing((prev) => (prev ? { ...prev, content } : prev));
                      if (fieldErrors.content) {
                        setFieldErrors((prev) => ({ ...prev, content: undefined }));
                      }
                    }}
                    className="w-full bg-white px-4 py-3.5 text-sm text-[#0E1320] placeholder:text-[#8894AB] focus:outline-none resize-y leading-relaxed"
                  />
                )}
              </div>
              {fieldErrors.content && (
                <p className="mt-1 text-xs text-rose-600">{fieldErrors.content}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E6EAF2]">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-medium text-[#364359]" htmlFor="blog-meta-title">
                    SEO Meta Title
                  </label>
                  <span className="text-[11px] font-mono text-[#7A87A0]">
                    {editing.metaTitle.length}/180
                  </span>
                </div>
                <input
                  id="blog-meta-title"
                  value={editing.metaTitle}
                  onKeyDown={handleInputKeyDown}
                  onChange={(e) => {
                    const metaTitle = e.target.value;
                    setEditing((prev) => (prev ? { ...prev, metaTitle } : prev));
                    if (fieldErrors.metaTitle) {
                      setFieldErrors((prev) => ({ ...prev, metaTitle: undefined }));
                    }
                  }}
                  className={INPUT_CLS}
                />
                {fieldErrors.metaTitle && (
                  <p className="mt-1 text-xs text-rose-600">{fieldErrors.metaTitle}</p>
                )}
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-medium text-[#364359]" htmlFor="blog-meta-desc">
                    SEO Meta Description
                  </label>
                  <span className="text-[11px] font-mono text-[#7A87A0]">
                    {editing.metaDescription.length}/400
                  </span>
                </div>
                <input
                  id="blog-meta-desc"
                  value={editing.metaDescription}
                  onKeyDown={handleInputKeyDown}
                  onChange={(e) => {
                    const metaDescription = e.target.value;
                    setEditing((prev) => (prev ? { ...prev, metaDescription } : prev));
                    if (fieldErrors.metaDescription) {
                      setFieldErrors((prev) => ({ ...prev, metaDescription: undefined }));
                    }
                  }}
                  className={INPUT_CLS}
                />
                {fieldErrors.metaDescription && (
                  <p className="mt-1 text-xs text-rose-600">{fieldErrors.metaDescription}</p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E6EAF2]">
              <span className="text-xs text-[#64728A]">
                {isDirty ? "Unsaved changes (auto-saved locally)" : "All changes saved"}
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={handleRequestClose}
                  className={BTN_SECONDARY}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => void persistPost("Draft")}
                  className={BTN_SECONDARY}
                >
                  {isSaving ? "Saving..." : "Save Draft"}
                </button>
                <button type="submit" disabled={isSaving} className={BTN_PRIMARY}>
                  {isSaving
                    ? "Saving..."
                    : editing.status === "Published"
                      ? isNew
                        ? "Publish Post"
                        : "Save & Update"
                      : "Save Post"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Blog Manager"
        subtitle="Write, save, and publish articles directly to the public Blogs page (/blogs) via Firestore."
        action={
          <div className="flex items-center gap-2">
            <a href="/blogs" target="_blank" rel="noreferrer" className={BTN_SECONDARY}>
              <ExternalLink className="w-4 h-4" /> View Blogs
            </a>
            <button
              type="button"
              onClick={() =>
                openEditor(
                  {
                    id: `post-${Date.now()}`,
                    title: "",
                    slug: "",
                    category: INSIGHT_CATEGORY_PRESETS[0],
                    tags: "",
                    featuredImage: "",
                    content: "## Key Takeaways\n\nWrite your article content here...",
                    metaTitle: "",
                    metaDescription: "",
                    status: "Draft",
                    updatedAt: new Date().toISOString().slice(0, 10),
                  },
                  true
                )
              }
              className={BTN_PRIMARY}
            >
              <Plus className="w-4 h-4" /> New Post
            </button>
          </div>
        }
      />

      {savedDraftPrompt && (
        <div className="mb-4 rounded-xl border border-[#C9D8FF] bg-[#EEF3FF] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-[#1E3369]">
            <span className="font-semibold">Unsaved local draft found:</span>{" "}
            {savedDraftPrompt.post.title || "Untitled blog post"} (auto-saved at{" "}
            {savedDraftPrompt.savedAt})
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button type="button" onClick={handleRestoreDraft} className={BTN_PRIMARY}>
              Restore Draft
            </button>
            <button
              type="button"
              onClick={() => {
                clearLocalBlogDraft();
                setSavedDraftPrompt(null);
              }}
              className={BTN_SECONDARY}
            >
              Discard
            </button>
          </div>
        </div>
      )}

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
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 px-5 text-center text-sm text-[#64728A]">
                    No blog posts match your filter yet. Click &ldquo;New Post&rdquo; to write one.
                  </td>
                </tr>
              ) : (
                filtered.map((post) => (
                  <tr key={post.id} className="hover:bg-[#F8FAFD] transition-colors">
                    <td className="py-3.5 px-5">
                      <p className="font-semibold text-[#0E1320]">{post.title}</p>
                      {post.status === "Published" ? (
                        <a
                          href={`/blogs/${post.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-[#2F5BFF] hover:underline mt-0.5"
                        >
                          /blogs/{post.slug}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <p className="text-xs font-mono text-[#7A87A0] mt-0.5">
                          /blogs/{post.slug}
                        </p>
                      )}
                    </td>
                    <td className="py-3.5 px-5 text-[#4D5A72]">{post.category}</td>
                    <td className="py-3.5 px-5 font-mono text-xs text-[#64728A] tabular-nums whitespace-nowrap">
                      {post.updatedAt}
                    </td>
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <StatusDotLabel
                        label={post.status}
                        tone={post.status === "Published" ? "green" : "amber"}
                      />
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        {post.status === "Published" && (
                          <a
                            href={`/blogs/${post.slug}`}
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
                          onClick={() => openEditor(post, false)}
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
                              description: `Permanently remove "${post.title}" from Firestore and the public Blogs page?`,
                              onConfirm: () => {
                                void (async () => {
                                  const res = await deleteBlogPost(post.id);
                                  if (!res.ok) {
                                    notify(res.error || "Failed to delete blog post", "error");
                                    return;
                                  }
                                  logActivity(`Deleted blog post "${post.title}"`, "Blog Manager");
                                  notify("Post deleted", "warning");
                                })();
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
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
