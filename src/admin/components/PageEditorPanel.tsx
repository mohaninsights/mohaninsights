import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  RotateCcw,
  Save,
  Upload,
} from "lucide-react";
import { useAdmin } from "../AdminContext";
import { DEFAULT_SITE_PAGES } from "../../data/cmsDefaults";
import {
  parseSectionsJson,
  type PageEditorSchema,
  type PageSectionField,
} from "../../data/pageEditorSchemas";
import {
  uploadBlogImageFile,
  useResolvedBlogImage,
  isFirestoreImageRef,
} from "../../lib/blogImages";
import type { SitePage } from "../types";
import { BTN_PRIMARY, BTN_SECONDARY, INPUT_CLS, LABEL_CLS, PageHeader } from "./AdminUI";

interface ImageFieldEditorProps {
  label: string;
  hint?: string;
  value: string;
  fallbackUrl: string;
  onChange: (next: string) => void;
  onNotify: (msg: string, tone?: "success" | "error" | "info") => void;
}

function ImageFieldEditor({
  label,
  hint,
  value,
  fallbackUrl,
  onChange,
  onNotify,
}: ImageFieldEditorProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  const previewCandidate = value.trim() || fallbackUrl;
  const isFs = isFirestoreImageRef(previewCandidate);
  const { url: resolvedUrl, loading } = useResolvedBlogImage(isFs ? previewCandidate : undefined);
  const displayUrl = isFs ? resolvedUrl || fallbackUrl : previewCandidate;

  const handleFileChange = async (file: File | null) => {
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await uploadBlogImageFile(file);
      onChange(uploaded.ref);
      onNotify(`Image uploaded (${uploaded.approxKb} KB) — click Save Changes to publish!`, "success");
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Could not upload image.", "error");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className={LABEL_CLS + " mb-0"}>{label}</label>
        {value && value !== fallbackUrl && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-[11px] font-medium text-[#526078] hover:text-[#2F5BFF] cursor-pointer"
          >
            Use default image
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start">
        <div className="relative w-full sm:w-44 aspect-[16/10] rounded-xl overflow-hidden border border-[#DCE2EE] bg-[#F4F6FB] shrink-0 flex items-center justify-center">
          {loading ? (
            <Loader2 className="w-5 h-5 text-[#2F5BFF] animate-spin" />
          ) : displayUrl ? (
            <img
              src={displayUrl}
              alt={label}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <ImageIcon className="w-6 h-6 text-[#9AA6C2]" />
          )}
        </div>

        <div className="flex-1 w-full space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => void handleFileChange(e.target.files?.[0] ?? null)}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className={BTN_SECONDARY + " !py-2 !px-3.5 text-xs"}
            >
              {uploading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5" />
              )}
              {uploading ? "Uploading..." : "Upload Image"}
            </button>
            <span className="text-[11px] text-[#64728A]">JPG, PNG, or WebP (auto-compressed)</span>
          </div>

          <input
            type="text"
            value={isFirestoreImageRef(value) ? "" : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              isFirestoreImageRef(value)
                ? "Custom uploaded image active — paste a URL to replace"
                : "Or paste an image URL (https://... or /assets/...)"
            }
            className={INPUT_CLS + " text-xs"}
          />
          {hint && <p className="text-[11px] text-[#64728A]">{hint}</p>}
        </div>
      </div>
    </div>
  );
}

interface PageEditorPanelProps {
  schema: PageEditorSchema;
}

export default function PageEditorPanel({ schema }: PageEditorPanelProps) {
  const { pages, savePage, navigate, logActivity, notify } = useAdmin();

  const defaultSitePage = useMemo(
    () =>
      DEFAULT_SITE_PAGES.find((p) => p.id === schema.pageId) ?? {
        id: schema.pageId,
        name: schema.name,
        path: schema.path,
        heroTitle: schema.name,
        heroSubtitle: "",
        metaTitle: `${schema.name} — MohanInsights`,
        metaDescription: "",
        status: "Published" as const,
        updatedAt: new Date().toISOString().slice(0, 10),
      },
    [schema]
  );

  const savedPage = useMemo(
    () => pages.find((p) => p.id === schema.pageId),
    [pages, schema.pageId]
  );

  const [heroTitle, setHeroTitle] = useState(defaultSitePage.heroTitle);
  const [heroSubtitle, setHeroSubtitle] = useState(defaultSitePage.heroSubtitle);
  const [heroImage, setHeroImage] = useState("");
  const [metaTitle, setMetaTitle] = useState(defaultSitePage.metaTitle);
  const [metaDescription, setMetaDescription] = useState(defaultSitePage.metaDescription);
  const [status, setStatus] = useState<SitePage["status"]>("Published");
  const [sectionValues, setSectionValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const src = savedPage ?? defaultSitePage;
    setHeroTitle(src.heroTitle || defaultSitePage.heroTitle);
    setHeroSubtitle(src.heroSubtitle || defaultSitePage.heroSubtitle);
    setHeroImage(src.heroImage || "");
    setMetaTitle(src.metaTitle || defaultSitePage.metaTitle);
    setMetaDescription(src.metaDescription || defaultSitePage.metaDescription);
    setStatus(src.status || "Published");

    const parsed = parseSectionsJson(src.sectionsJson);
    const merged: Record<string, string> = {};
    schema.fields.forEach((field) => {
      merged[field.key] = parsed[field.key] ?? "";
    });
    setSectionValues(merged);
  }, [schema, savedPage, defaultSitePage]);

  const groupedFields = useMemo(() => {
    const groups = new Map<string, PageSectionField[]>();
    schema.fields.forEach((field) => {
      const list = groups.get(field.group) ?? [];
      list.push(field);
      groups.set(field.group, list);
    });
    return Array.from(groups.entries());
  }, [schema.fields]);

  const handleSave = async () => {
    setSaving(true);
    const cleanSections: Record<string, string> = {};
    Object.entries(sectionValues).forEach(([k, v]) => {
      if (typeof v === "string" && v.trim()) cleanSections[k] = v.trim();
    });

    const payload: SitePage = {
      id: schema.pageId,
      name: schema.name,
      path: schema.path,
      heroTitle: heroTitle.trim() || defaultSitePage.heroTitle,
      heroSubtitle: heroSubtitle.trim(),
      heroImage: heroImage.trim(),
      sectionsJson: JSON.stringify(cleanSections),
      metaTitle: metaTitle.trim() || defaultSitePage.metaTitle,
      metaDescription: metaDescription.trim(),
      status,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    const res = await savePage(payload);
    setSaving(false);

    if (res.ok) {
      logActivity(`Updated ${schema.name} content & images`, "Pages CMS");
      notify(`${schema.name} saved & live on website!`, "success");
    } else {
      notify(res.error || "Could not save page changes.", "error");
    }
  };

  const handleReset = () => {
    setHeroTitle(defaultSitePage.heroTitle);
    setHeroSubtitle(defaultSitePage.heroSubtitle);
    setHeroImage("");
    setMetaTitle(defaultSitePage.metaTitle);
    setMetaDescription(defaultSitePage.metaDescription);
    setStatus("Published");
    const empty: Record<string, string> = {};
    schema.fields.forEach((f) => {
      empty[f.key] = "";
    });
    setSectionValues(empty);
    notify("Fields reset to default preview — click Save Changes to apply.", "info");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={schema.name}
        subtitle={`${schema.description} (${schema.path})`}
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            {schema.relatedContentRoute && schema.relatedContentLabel && (
              <button
                type="button"
                onClick={() => navigate(schema.relatedContentRoute!)}
                className={BTN_SECONDARY + " !py-2 !px-3.5 text-xs"}
              >
                {schema.relatedContentLabel}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
            <a
              href={schema.path}
              target="_blank"
              rel="noopener noreferrer"
              className={BTN_SECONDARY + " !py-2 !px-3.5 text-xs"}
            >
              Open Live Page
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={handleReset}
              className={BTN_SECONDARY + " !py-2 !px-3.5 text-xs"}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave()}
              className={BTN_PRIMARY + " !py-2 !px-4 text-xs"}
            >
              {saving ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        }
      />

      {/* Hero Content & Image Card */}
      <div className="bg-white rounded-2xl border border-[#E2E7F2] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EDF1F7]">
          <div>
            <h2 className="font-display font-bold text-base text-[#0E1320]">Hero Section</h2>
            <p className="text-xs text-[#64728A]">
              Main headline, subtitle, and primary visual shown at the top of {schema.path}.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium text-[#64728A]">Status:</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as SitePage["status"])}
              className="rounded-lg border border-[#DCE2EE] bg-white px-2.5 py-1 text-xs font-medium text-[#0E1320]"
            >
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className={LABEL_CLS}>Hero Headline (press Enter for line break)</label>
            <textarea
              rows={3}
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
              className={INPUT_CLS + " resize-y"}
              placeholder={defaultSitePage.heroTitle}
            />
          </div>

          <div className="space-y-1.5">
            <label className={LABEL_CLS}>Hero Subtitle</label>
            <textarea
              rows={3}
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              className={INPUT_CLS + " resize-y"}
              placeholder={defaultSitePage.heroSubtitle}
            />
          </div>
        </div>

        <div className="pt-2 border-t border-[#EDF1F7]">
          <ImageFieldEditor
            label={schema.heroImageLabel}
            hint={schema.heroImageHint}
            value={heroImage}
            fallbackUrl={schema.defaultHeroImage}
            onChange={setHeroImage}
            onNotify={notify}
          />
        </div>
      </div>

      {/* Dynamic Grouped Sections */}
      {groupedFields.map(([groupName, fields]) => (
        <div
          key={groupName}
          className="bg-white rounded-2xl border border-[#E2E7F2] p-5 sm:p-6 space-y-5"
        >
          <div className="pb-3 border-b border-[#EDF1F7]">
            <h2 className="font-display font-bold text-base text-[#0E1320]">{groupName}</h2>
            <p className="text-xs text-[#64728A]">
              Leave any field blank to keep the built-in default content.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {fields.map((field) => {
              const val = sectionValues[field.key] ?? "";
              if (field.type === "image") {
                return (
                  <div key={field.key} className="lg:col-span-2">
                    <ImageFieldEditor
                      label={field.label}
                      hint={field.hint}
                      value={val}
                      fallbackUrl={field.defaultValue}
                      onChange={(next) =>
                        setSectionValues((prev) => ({ ...prev, [field.key]: next }))
                      }
                      onNotify={notify}
                    />
                  </div>
                );
              }
              if (field.type === "textarea") {
                return (
                  <div key={field.key} className="lg:col-span-2 space-y-1.5">
                    <label className={LABEL_CLS}>{field.label}</label>
                    <textarea
                      rows={3}
                      value={val}
                      onChange={(e) =>
                        setSectionValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                      }
                      placeholder={field.defaultValue}
                      className={INPUT_CLS + " resize-y"}
                    />
                    {field.hint && <p className="text-[11px] text-[#64728A]">{field.hint}</p>}
                  </div>
                );
              }
              return (
                <div key={field.key} className="space-y-1.5">
                  <label className={LABEL_CLS}>{field.label}</label>
                  <input
                    type="text"
                    value={val}
                    onChange={(e) =>
                      setSectionValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    placeholder={field.defaultValue}
                    className={INPUT_CLS}
                  />
                  {field.hint && <p className="text-[11px] text-[#64728A]">{field.hint}</p>}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* SEO Metadata */}
      <div className="bg-white rounded-2xl border border-[#E2E7F2] p-5 sm:p-6 space-y-4">
        <div className="pb-3 border-b border-[#EDF1F7]">
          <h2 className="font-display font-bold text-base text-[#0E1320]">SEO Meta Tags</h2>
          <p className="text-xs text-[#64728A]">
            Controls Google Search title and description for {schema.path}.
          </p>
        </div>

        <div className="space-y-1.5">
          <label className={LABEL_CLS}>Meta Title</label>
          <input
            type="text"
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
            className={INPUT_CLS}
            maxLength={180}
          />
        </div>

        <div className="space-y-1.5">
          <label className={LABEL_CLS}>Meta Description</label>
          <textarea
            rows={2}
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
            className={INPUT_CLS + " resize-y"}
            maxLength={400}
          />
        </div>
      </div>

      {/* Bottom Sticky Save Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-[#E2E7F2] px-5 py-4">
        <p className="text-xs text-[#64728A]">
          Last updated:{" "}
          <span className="font-mono text-[#0E1320]">
            {savedPage?.updatedAt || defaultSitePage.updatedAt}
          </span>
        </p>
        <button
          type="button"
          disabled={saving}
          onClick={() => void handleSave()}
          className={BTN_PRIMARY + " !py-2.5 !px-5 text-sm"}
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {saving ? "Saving Changes..." : `Save ${schema.name}`}
        </button>
      </div>
    </div>
  );
}
