import { useState, useRef } from "react";
import { Upload, FileText, Image as ImageIcon, Trash2, Copy, Eye, Search } from "lucide-react";
import { useAdmin } from "../AdminContext";
import type { MediaAsset } from "../types";
import {
  PageHeader,
  AdminModal,
  EmptyState,
  INPUT_CLS,
  BTN_PRIMARY,
  BTN_SECONDARY,
} from "./AdminUI";

const CATEGORIES: Array<"All" | MediaAsset["category"]> = [
  "All",
  "Portfolio",
  "Services",
  "Blog",
  "Case Studies",
  "Documents",
];

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function MediaLibrary() {
  const { media, setMedia, logActivity, notify, requestConfirm } = useAdmin();
  const [category, setCategory] = useState<"All" | MediaAsset["category"]>("All");
  const [search, setSearch] = useState("");
  const [uploadCategory, setUploadCategory] = useState<MediaAsset["category"]>("Services");
  const [preview, setPreview] = useState<MediaAsset | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filtered = media.filter((asset) => {
    const matchesCat = category === "All" || asset.category === category;
    const matchesSearch = asset.name.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const accepted: MediaAsset[] = [];
    Array.from(files).forEach((file) => {
      const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
      const isImage = file.type.startsWith("image/");
      if (!isPdf && !isImage) {
        notify(`Skipped unsupported file: ${file.name}`, "warning");
        return;
      }
      accepted.push({
        id: `med-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        type: isPdf ? "PDF" : "Image",
        category: isPdf ? "Documents" : uploadCategory,
        size: formatFileSize(file.size),
        url: URL.createObjectURL(file),
        uploadedAt: new Date().toISOString().slice(0, 10),
      });
    });

    if (accepted.length > 0) {
      setMedia((prev) => [...accepted, ...prev]);
      logActivity(`Uploaded ${accepted.length} session file(s)`, "Media Library");
      notify(`Added ${accepted.length} file(s) for this session preview`);
    }
  };

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      notify("Copied asset reference", "info");
    } catch {
      notify("Unable to copy in this browser context", "warning");
    }
  };

  const handleDelete = (asset: MediaAsset) => {
    requestConfirm({
      title: "Delete Asset",
      description: `Remove "${asset.name}" from this session's media library?`,
      onConfirm: () => {
        if (asset.url.startsWith("blob:")) {
          URL.revokeObjectURL(asset.url);
        }
        setMedia((prev) => prev.filter((item) => item.id !== asset.id));
        if (preview?.id === asset.id) setPreview(null);
        logActivity(`Deleted media asset "${asset.name}"`, "Media Library");
        notify("Asset removed", "warning");
      },
    });
  };

  return (
    <>
      <PageHeader
        title="Media Library"
        subtitle="Preview and organize images and PDF documents. Uploads stay in memory for this session only."
        action={
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={BTN_PRIMARY}
          >
            <Upload className="w-4 h-4" /> Upload Files
          </button>
        }
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,application/pdf"
        multiple
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = "";
        }}
        className="hidden"
      />

      {/* Drop Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`mb-6 rounded-xl border border-dashed p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
          dragActive
            ? "border-[#3D6BFF] bg-[#3D6BFF]/[0.08]"
            : "border-white/[0.15] bg-[#0A0F1D]/80"
        }`}
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-[#3D6BFF]/15 text-[#7AA2FF] flex items-center justify-center shrink-0">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-[#F5F7FF]">
              Drag and drop Images or PDFs here
            </p>
            <p className="text-xs text-[#8C98B5]">
              Session preview via browser Object URL — connect cloud storage to persist files.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <select
            aria-label="Upload category"
            value={uploadCategory}
            onChange={(e) => setUploadCategory(e.target.value as MediaAsset["category"])}
            className="rounded-lg bg-[#080C17] border border-white/12 px-3 py-2 text-xs text-[#E2E8F0] focus:border-[#3D6BFF] focus:outline-none"
          >
            <option value="Services">Services</option>
            <option value="Portfolio">Portfolio</option>
            <option value="Blog">Blog</option>
            <option value="Case Studies">Case Studies</option>
            <option value="Documents">Documents</option>
          </select>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={BTN_SECONDARY + " text-xs"}
          >
            Browse
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                category === cat
                  ? "bg-[#3D6BFF]/20 text-[#DCE6FF] border border-[#3D6BFF]/40"
                  : "text-[#929DB8] border border-white/[0.06] hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-[#6B7A99] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter assets..."
            className={INPUT_CLS + " pl-9 py-2 text-xs"}
          />
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No media assets found"
          description="Upload an image or PDF above, or switch categories to inspect existing sample references."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((asset) => {
            const canRenderImg = asset.type === "Image" && (asset.url.startsWith("blob:") || asset.url.startsWith("/") || asset.url.startsWith("http"));
            return (
              <div
                key={asset.id}
                className="rounded-xl border border-white/[0.08] bg-[#0A0F1D] overflow-hidden flex flex-col group"
              >
                <button
                  type="button"
                  onClick={() => setPreview(asset)}
                  className="relative h-36 bg-[#070B14] flex items-center justify-center overflow-hidden cursor-pointer border-b border-white/[0.06]"
                >
                  {canRenderImg ? (
                    <img
                      src={asset.url}
                      alt={asset.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : asset.type === "PDF" ? (
                    <div className="flex flex-col items-center gap-2 text-[#8E9EBD]">
                      <FileText className="w-9 h-9 text-rose-400/90" />
                      <span className="text-[11px] font-mono">PDF Document</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-[#8E9EBD]">
                      <ImageIcon className="w-9 h-9 text-[#6B95FF]" />
                      <span className="text-[11px] font-mono">Asset Placeholder</span>
                    </div>
                  )}
                </button>
                <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-[#F5F7FF] truncate" title={asset.name}>
                      {asset.name}
                    </p>
                    <p className="text-[11px] text-[#7D8AA8] mt-0.5 tabular-nums">
                      {asset.category} · {asset.size}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
                    <span className="text-[11px] font-mono text-[#7180A1] tabular-nums">
                      {asset.uploadedAt}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label={`Preview ${asset.name}`}
                        onClick={() => setPreview(asset)}
                        className="p-1.5 rounded text-[#929DB8] hover:text-white hover:bg-white/[0.06] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Copy ${asset.name}`}
                        onClick={() => handleCopy(asset.name)}
                        className="p-1.5 rounded text-[#929DB8] hover:text-[#7AA2FF] hover:bg-white/[0.06] cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${asset.name}`}
                        onClick={() => handleDelete(asset)}
                        className="p-1.5 rounded text-[#929DB8] hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <AdminModal
        isOpen={Boolean(preview)}
        title={preview?.name ?? "Asset Preview"}
        subtitle={preview ? `${preview.category} · ${preview.type} · ${preview.size}` : undefined}
        onClose={() => setPreview(null)}
        maxWidth="max-w-3xl"
      >
        {preview && (
          <div className="space-y-4">
            <div className="rounded-xl border border-white/[0.08] bg-[#070B14] min-h-[260px] flex items-center justify-center overflow-hidden p-4">
              {preview.type === "Image" &&
              (preview.url.startsWith("blob:") ||
                preview.url.startsWith("/") ||
                preview.url.startsWith("http")) ? (
                <img
                  src={preview.url}
                  alt={preview.name}
                  className="max-h-[420px] w-auto object-contain rounded-lg"
                />
              ) : preview.type === "PDF" && preview.url.startsWith("blob:") ? (
                <iframe
                  title={preview.name}
                  src={preview.url}
                  className="w-full h-[420px] rounded-lg border-0 bg-white"
                />
              ) : (
                <div className="text-center space-y-2 text-[#8C98B5]">
                  {preview.type === "PDF" ? (
                    <FileText className="w-12 h-12 text-rose-400/80 mx-auto" />
                  ) : (
                    <ImageIcon className="w-12 h-12 text-[#6B95FF] mx-auto" />
                  )}
                  <p className="text-sm">Sample metadata entry — upload a real file to preview it here.</p>
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-mono text-[#7D8AA8]">
                Uploaded: {preview.uploadedAt}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(preview.name)}
                  className={BTN_SECONDARY + " text-xs"}
                >
                  <Copy className="w-3.5 h-3.5" /> Copy Name
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(preview)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-xs font-medium cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            </div>
          </div>
        )}
      </AdminModal>
    </>
  );
}
