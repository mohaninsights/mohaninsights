import { Fragment, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { collection, doc, getDocs, limit, query, setDoc, where } from "firebase/firestore/lite";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  List,
  Loader2,
  Search,
  Send,
  Share2,
  Tag,
} from "lucide-react";
import { publicDb, handleFirestoreError, OperationType } from "../lib/firebase";
import { isFirestoreImageRef, useResolvedBlogImage } from "../lib/blogImages";
import type { BlogPost, Lead } from "../admin/types";
import { AGENCY_MEDIA, BRAND } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { usePageContent, usePublicCms, useResolvedCmsImage } from "../lib/publicCms";
import { Breadcrumbs, Reveal } from "../components/agency/AgencyUI";
import { EditorialHeroBackdrop } from "../components/agency/EditorialHeroBackdrop";
import { InsightsBannerVisual } from "../components/agency/BannerVisuals";
import CtaSection from "../components/agency/CtaSection";

interface InsightsPageProps {
  slug?: string | null;
  onNavigate: (href: string) => void;
}

const INSIGHT_CATEGORIES = [
  "Search Engine Optimisation",
  "Technical SEO",
  "Content Marketing",
  "Digital Marketing",
  "Social Media",
  "Web & Technology",
];

function isSafeHref(rawUrl: string): boolean {
  const url = rawUrl.trim();
  if (url.startsWith("/") && !url.startsWith("//")) return true;
  if (url.startsWith("#")) return true;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:" ||
      parsed.protocol === "mailto:"
    );
  } catch {
    return false;
  }
}

function isSafeImageUrl(rawUrl: string): boolean {
  const url = rawUrl.trim();
  if (!url) return false;
  if (url.startsWith("/") && !url.startsWith("//")) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function headingSlug(text: string): string {
  return (
    text
      .replace(/\*\*/g, "")
      .replace(/\*/g, "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-") || "section"
  );
}

function estimateReadMinutes(content: string): number {
  const words = content
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/[#>*_`[\]()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function extractTocItems(content: string): { id: string; text: string }[] {
  const items: { id: string; text: string }[] = [];
  const used = new Map<string, number>();
  content.split("\n").forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed.startsWith("## ")) return;
    const rawText = trimmed.slice(3).replace(/\*\*/g, "").replace(/\*/g, "").trim();
    if (!rawText) return;
    const base = headingSlug(rawText);
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    items.push({ id: count === 0 ? base : `${base}-${count + 1}`, text: rawText });
  });
  return items;
}

function SafeBlogImage({
  src,
  alt,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}) {
  const { url, loading, failed } = useResolvedBlogImage(src);
  const [imgError, setImgError] = useState(false);

  if (failed || imgError) return null;
  if (loading || !url) {
    return (
      <div className="my-7 aspect-[16/9] w-full rounded-2xl border border-[#DCE2EE] bg-[#F4F7FC] animate-pulse" />
    );
  }
  return (
    <figure className="my-7 space-y-2">
      <div className="overflow-hidden rounded-2xl border border-[#DCE2EE] bg-[#F4F7FC] shadow-[0_14px_34px_-24px_rgba(14,19,32,0.2)]">
        <img
          src={url}
          alt={alt || "Article visual"}
          loading="lazy"
          onError={() => setImgError(true)}
          className={`w-full h-auto object-cover ${className}`}
        />
      </div>
      {caption && (
        <figcaption className="text-center text-xs text-[#64728A] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function BlogCoverImage({
  src,
  alt,
  category,
  className = "aspect-[16/10]",
}: {
  src?: string;
  alt: string;
  category: string;
  className?: string;
}) {
  const { url, loading, failed } = useResolvedBlogImage(src);
  const [imgError, setImgError] = useState(false);

  if (src && loading && !failed) {
    return (
      <div
        className={`relative w-full ${className} overflow-hidden rounded-2xl border border-[#DCE2EE] bg-[#EEF2FF] animate-pulse`}
      />
    );
  }
  if (url && !failed && !imgError) {
    return (
      <div
        className={`relative w-full ${className} overflow-hidden rounded-2xl border border-[#DCE2EE] bg-[#EEF2FF]`}
      >
        <img
          src={url}
          alt={alt}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }
  return (
    <div
      className={`relative w-full ${className} overflow-hidden rounded-2xl border border-[#D4DFFF] bg-gradient-to-br from-[#0E1320] via-[#17254E] to-[#2F5BFF] p-6 flex flex-col justify-between text-white`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(140,168,255,0.38),transparent_55%)]"
      />
      <span className="relative text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BFD0FF]">
        {category || "SEO Guide"}
      </span>
      <div className="relative flex items-end justify-between gap-3">
        <p className="font-display font-bold text-lg sm:text-xl leading-snug line-clamp-2 text-white">
          {alt}
        </p>
        <BookOpen className="w-6 h-6 text-[#9BB4FF] shrink-0" aria-hidden="true" />
      </div>
    </div>
  );
}

function renderInlineMarkdown(text: string, onNavigate?: (href: string) => void): ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*\n]+\*|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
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
      const [, label, rawHref] = linkMatch;
      const href = rawHref.trim();
      if (isSafeHref(href)) {
        const isInternal = href.startsWith("/") && !href.startsWith("//");
        const isExternal = href.startsWith("http://") || href.startsWith("https://");
        return (
          <a
            key={idx}
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            onClick={
              isInternal && onNavigate
                ? (e) => {
                    e.preventDefault();
                    onNavigate(href);
                  }
                : undefined
            }
            className="text-[#2F5BFF] font-medium underline underline-offset-2 decoration-[#2F5BFF]/40 hover:decoration-[#2F5BFF] hover:text-[#1F44D6] transition-colors"
          >
            {label}
          </a>
        );
      }
      return <Fragment key={idx}>{label}</Fragment>;
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function renderSafeMarkdown(content: string, onNavigate: (href: string) => void): ReactNode[] {
  const lines = content.split("\n");
  const blocks: ReactNode[] = [];
  const usedIds = new Map<string, number>();

  let i = 0;
  while (i < lines.length) {
    const trimmed = lines[i].trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Standalone image: ![alt](url)
    const imgMatch = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(trimmed);
    if (imgMatch) {
      const [, alt, url] = imgMatch;
      blocks.push(
        <Fragment key={`img-${i}`}>
          <SafeBlogImage
            src={url}
            alt={alt.trim()}
            caption={alt.trim() || undefined}
          />
        </Fragment>
      );
      i += 1;
      continue;
    }

    // Heading 2 with stable TOC anchor
    if (trimmed.startsWith("## ")) {
      const rawText = trimmed.slice(3).trim();
      const plainText = rawText.replace(/\*\*/g, "").replace(/\*/g, "");
      const base = headingSlug(plainText);
      const count = usedIds.get(base) ?? 0;
      usedIds.set(base, count + 1);
      const id = count === 0 ? base : `${base}-${count + 1}`;
      blocks.push(
        <h2
          key={`h2-${i}`}
          id={id}
          className="scroll-mt-28 font-display font-bold text-2xl sm:text-[1.75rem] tracking-[-0.02em] leading-snug text-[#0E1320] pt-6 pb-2 border-b border-[#E6EAF2]"
        >
          {renderInlineMarkdown(rawText, onNavigate)}
        </h2>
      );
      i += 1;
      continue;
    }

    // Heading 3
    if (trimmed.startsWith("### ")) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="font-display font-semibold text-lg sm:text-xl text-[#1B2B4B] pt-4 pb-1"
        >
          {renderInlineMarkdown(trimmed.slice(4), onNavigate)}
        </h3>
      );
      i += 1;
      continue;
    }

    // Blockquote / callout
    if (trimmed.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <blockquote
          key={`q-${i}`}
          className="rounded-xl border-l-4 border-[#2F5BFF] bg-[#F4F7FF] px-5 py-4 text-[15px] sm:text-base text-[#1E3369] leading-relaxed my-5"
        >
          {quoteLines.map((ql, qIdx) => (
            <p key={qIdx} className={qIdx > 0 ? "mt-2" : ""}>
              {renderInlineMarkdown(ql, onNavigate)}
            </p>
          ))}
        </blockquote>
      );
      continue;
    }

    // Grouped unordered list
    if (trimmed.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="my-4 space-y-2 pl-5 list-disc marker:text-[#2F5BFF]">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="text-[15.5px] sm:text-[16.5px] text-[#364359] leading-[1.75] pl-1"
            >
              {renderInlineMarkdown(item, onNavigate)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Grouped ordered list
    if (/^\d+\.\s/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ""));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="my-4 space-y-2 pl-5 list-decimal marker:font-semibold marker:text-[#2F5BFF]">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="text-[15.5px] sm:text-[16.5px] text-[#364359] leading-[1.75] pl-1"
            >
              {renderInlineMarkdown(item, onNavigate)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph
    blocks.push(
      <p
        key={`p-${i}`}
        className="text-[15.5px] sm:text-[16.5px] text-[#364359] leading-[1.82]"
      >
        {renderInlineMarkdown(trimmed, onNavigate)}
      </p>
    );
    i += 1;
  }

  return blocks;
}

function SidebarLeadForm({ defaultService }: { defaultService: string }) {
  const { services: liveServices } = usePublicCms();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(defaultService || "Search Engine Optimisation");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const serviceOptions = useMemo(() => {
    const names = Array.from(
      new Set([
        defaultService,
        ...liveServices.map((s) => s.title),
        "General Enquiry / Audit",
      ].filter(Boolean))
    );
    return names;
  }, [defaultService, liveServices]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please enter your name, email, and a short message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setSubmitting(true);
    const nowIso = new Date().toISOString();
    const leadId = `lead-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const newLead: Lead = {
      id: leadId,
      name: trimmedName.slice(0, 140),
      company: "",
      email: trimmedEmail.slice(0, 160),
      country: "Website Blog Reader",
      service: (service || "General Enquiry / Audit").slice(0, 140),
      source: "Website Form",
      status: "New",
      followUpDate: nowIso.slice(0, 10),
      assignedTo: "Mohan Kumar",
      estimatedValue: 0,
      notes: trimmedMessage.slice(0, 3000),
      createdAt: nowIso,
    };
    try {
      await setDoc(doc(publicDb, "leads", leadId), newLead);
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Couldn't send right now. Please try the Contact page.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-none border border-[#CFCAC0] bg-[#F7F5F0] p-5 sm:p-6">
      <h2 className="font-editorial font-bold text-2xl uppercase text-[#040A1C]">Get In Touch</h2>
      <p className="text-xs text-[#545D72] mt-1 leading-relaxed">
        Want Practical SEO Help for Your Website? Send a Quick Message Directly to MohanInsights.
      </p>

      {sent ? (
        <div className="mt-4 rounded-none border border-emerald-300 bg-emerald-50 p-4 space-y-2 text-xs text-emerald-900">
          <p className="font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            Enquiry Received!
          </p>
          <p className="leading-relaxed">
            Your Message Went Straight to Our Dashboard. We&apos;ll Reply Shortly.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="text-[#0B28F5] font-semibold hover:underline cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={(e) => void handleSubmit(e)} noValidate className="mt-4 space-y-3">
          <div>
            <label htmlFor="blog-lead-name" className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#353D52] mb-1">
              Full name *
            </label>
            <input
              id="blog-lead-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-none border border-[#CFCAC0] bg-white px-3 py-2 text-xs text-[#040A1C] placeholder:text-[#787F92] focus:border-[#0B28F5] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="blog-lead-email" className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#353D52] mb-1">
              Email address *
            </label>
            <input
              id="blog-lead-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-none border border-[#CFCAC0] bg-white px-3 py-2 text-xs text-[#040A1C] placeholder:text-[#787F92] focus:border-[#0B28F5] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="blog-lead-service" className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#353D52] mb-1">
              Service
            </label>
            <select
              id="blog-lead-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-none border border-[#CFCAC0] bg-white px-2.5 py-2 text-xs text-[#040A1C] focus:border-[#0B28F5] focus:outline-none"
            >
              {serviceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="blog-lead-message" className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#353D52] mb-1">
              Message *
            </label>
            <textarea
              id="blog-lead-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your website or SEO goal..."
              className="w-full rounded-none border border-[#CFCAC0] bg-white px-3 py-2 text-xs text-[#040A1C] placeholder:text-[#787F92] focus:border-[#0B28F5] focus:outline-none resize-y"
            />
          </div>
          {error && <p className="text-[11px] font-medium text-rose-700">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] disabled:opacity-65 px-4 py-2.5 text-xs font-sans font-semibold text-white transition-colors cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                Submit Enquiry
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}

export default function InsightsPage({ slug, onNavigate }: InsightsPageProps) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [linkCopied, setLinkCopied] = useState(false);
  const pageContent = usePageContent("insights");
  const customHeroImg = useResolvedCmsImage(pageContent.heroImage, "");
  const heroLine1 = pageContent.heroLines[0] || "Practical Blogs.";
  const heroLine2 = pageContent.heroLines[1] || "Ideas That Drive Growth.";

  useEffect(() => {
    let active = true;
    async function loadPublished() {
      setLoading(true);
      setError(null);
      try {
        const q = query(
          collection(publicDb, "blogPosts"),
          where("status", "==", "Published"),
          limit(50)
        );
        const snap = await getDocs(q);
        if (!active) return;
        const rows = snap.docs.map((docSnap) => ({
          id: docSnap.id,
          ...(docSnap.data() as Omit<BlogPost, "id">),
        })) as BlogPost[];
        rows.sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
        setPosts(rows);
      } catch (err) {
        if (!active) return;
        try {
          handleFirestoreError(err, OperationType.LIST, "blogPosts");
        } catch {
          setError("Unable to load published articles right now. Please try again shortly.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadPublished();
    return () => {
      active = false;
    };
  }, []);

  const currentPost = slug ? posts.find((p) => p.slug === slug) ?? null : null;
  const relatedPosts = useMemo(
    () => (currentPost ? posts.filter((p) => p.id !== currentPost.id).slice(0, 3) : []),
    [currentPost, posts]
  );
  const tocItems = useMemo(
    () => (currentPost ? extractTocItems(currentPost.content) : []),
    [currentPost]
  );
  const readMinutes = useMemo(
    () => (currentPost ? estimateReadMinutes(currentPost.content) : 1),
    [currentPost]
  );

  const articleUrl = currentPost
    ? `${BRAND.siteUrl}/blogs/${currentPost.slug}`
    : `${BRAND.siteUrl}/blogs`;

  const jsonLd = useMemo(() => {
    if (!currentPost) return undefined;
    return {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: currentPost.title,
      description: currentPost.metaDescription || currentPost.content.slice(0, 155),
      ...(currentPost.featuredImage &&
      !isFirestoreImageRef(currentPost.featuredImage) &&
      isSafeImageUrl(currentPost.featuredImage)
        ? { image: currentPost.featuredImage.trim() }
        : {}),
      dateModified: currentPost.updatedAt,
      author: {
        "@type": "Person",
        name: BRAND.founder,
      },
      publisher: {
        "@type": "Organization",
        name: BRAND.name,
        url: BRAND.siteUrl,
      },
      mainEntityOfPage: articleUrl,
    };
  }, [articleUrl, currentPost]);

  usePageSeo({
    title: currentPost
      ? currentPost.metaTitle || `${currentPost.title} | MohanInsights`
      : pageContent.metaTitle || "Blogs — MohanInsights Digital Growth Agency",
    description: currentPost
      ? currentPost.metaDescription || currentPost.content.slice(0, 155)
      : pageContent.metaDescription ||
        "Practical articles on technical SEO, keyword research, international search, and organic growth from MohanInsights.",
    path: currentPost ? `/blogs/${currentPost.slug}` : "/blogs",
    jsonLd,
  });

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set([
          ...INSIGHT_CATEGORIES,
          ...posts.map((p) => p.category).filter(Boolean),
        ])
      ),
    ],
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const catMatch = activeCategory === "All" || post.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        (post.metaDescription || "").toLowerCase().includes(q) ||
        (post.category || "").toLowerCase().includes(q) ||
        (post.tags || "").toLowerCase().includes(q)
      );
    });
  }, [activeCategory, posts, searchQuery]);

  const handleCopyArticleUrl = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    } catch {
      setLinkCopied(false);
    }
  };

  if (slug) {
    return (
      <div className="bg-white">
        {/* Split Editorial Hero */}
        <section className="relative bg-[#F7F5F0] text-[#040A1C] pt-[72px] border-b border-[#D5D0C6]">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-8 py-9 sm:py-11 lg:py-6 lg:min-h-[clamp(420px,calc(100svh-72px),590px)] flex flex-col justify-center">
            <Breadcrumbs
              tone="light"
              onNavigate={onNavigate}
              items={[
                { label: "Home", href: "/" },
                { label: "Blogs", href: "/blogs" },
                { label: currentPost?.title ?? "Article" },
              ]}
            />

            {loading ? (
              <p className="mt-8 text-sm text-[#5D6475]">Loading Article...</p>
            ) : currentPost ? (
              <div className="mt-5 lg:mt-4 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-block border border-[#0B28F5]/35 bg-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B28F5]">
                      {currentPost.category || "SEO Guide"}
                    </span>
                    <span className="text-xs font-medium text-[#5D6475]">
                      MohanInsights Editorial Guide
                    </span>
                  </div>

                  <h1 className="font-editorial font-bold text-4xl sm:text-5xl leading-[1.0] text-[#040A1C] text-balance">
                    {currentPost.title}
                  </h1>

                  {currentPost.metaDescription && (
                    <p className="text-[15.5px] sm:text-[17px] text-[#4D5A72] leading-relaxed max-w-2xl">
                      {currentPost.metaDescription}
                    </p>
                  )}

                  {/* Author / Updated / Reading time */}
                  <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 pt-1 text-xs sm:text-sm text-[#526078]">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={AGENCY_MEDIA.mohanPortrait}
                        alt={BRAND.founder}
                        className="w-8 h-8 rounded-full border border-[#C9D8FF] object-cover object-top bg-white"
                      />
                      <span>
                        By <strong className="font-semibold text-[#0E1320]">{BRAND.founder}</strong>
                      </span>
                    </div>
                    <span aria-hidden="true" className="text-[#CBD5E8]">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-[#2F5BFF]" aria-hidden="true" />
                      Updated {currentPost.updatedAt}
                    </span>
                    <span aria-hidden="true" className="text-[#CBD5E8]">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#2F5BFF]" aria-hidden="true" />
                      {readMinutes} Min Read
                    </span>
                  </div>

                  {/* Share row */}
                  <div className="pt-4 mt-2 border-t border-[#DCE2EE] flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#526078] mr-1">
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Share:
                    </span>
                    {[
                      {
                        label: "LinkedIn",
                        href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`,
                      },
                      {
                        label: "X",
                        href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(articleUrl)}&text=${encodeURIComponent(currentPost.title)}`,
                      },
                      {
                        label: "Facebook",
                        href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`,
                      },
                      {
                        label: "WhatsApp",
                        href: `https://wa.me/?text=${encodeURIComponent(`${currentPost.title} — ${articleUrl}`)}`,
                      },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-full border border-[#DCE2EE] bg-white hover:border-[#2F5BFF] hover:text-[#2F5BFF] text-xs font-medium text-[#364359] transition-colors"
                      >
                        {s.label}
                      </a>
                    ))}
                    <button
                      type="button"
                      onClick={() => void handleCopyArticleUrl()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#DCE2EE] bg-white hover:border-[#2F5BFF] hover:text-[#2F5BFF] text-xs font-medium text-[#364359] transition-colors cursor-pointer"
                    >
                      {linkCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Link
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Featured Image Card */}
                <div className="lg:col-span-5">
                  <div className="shadow-[0_22px_50px_-28px_rgba(14,19,32,0.28)] rounded-2xl">
                    <BlogCoverImage
                      src={currentPost.featuredImage}
                      alt={currentPost.title}
                      category={currentPost.category}
                      className="aspect-[16/10]"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-10 space-y-3">
                <h1 className="font-display font-bold text-3xl text-[#0E1320]">
                  Article not found
                </h1>
                <p className="text-sm sm:text-base text-[#526078]">
                  This Article May Still Be Saved as a Draft or Its URL Slug May Have Changed.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Main 2-Column Article + Sticky Sidebar */}
        <section className="bg-white text-[#0E1320] py-12 sm:py-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
            {loading ? (
              <div className="py-12 text-center text-sm text-[#64728A]">Loading Content...</div>
            ) : error ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center space-y-3">
                <p className="font-display font-semibold text-lg text-[#0E1320]">
                  Couldn&apos;t Load Article
                </p>
                <p className="text-sm text-[#4D5A72]">{error}</p>
              </div>
            ) : currentPost ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Article Column */}
                <article className="lg:col-span-8 space-y-5 min-w-0">
                  <a
                    href="/blogs"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/blogs");
                    }}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5A6780] hover:text-[#2F5BFF] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    Back to All Blogs
                  </a>

                  {/* In-article Table of Contents */}
                  {tocItems.length >= 2 && (
                    <div className="rounded-2xl border border-[#DCE2EE] bg-[#F8FAFD] p-5 sm:p-6">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#2F5BFF] mb-3">
                        <List className="w-4 h-4" aria-hidden="true" />
                        Table of Contents
                      </div>
                      <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                        {tocItems.map((item, idx) => (
                          <li key={item.id}>
                            <a
                              href={`#${item.id}`}
                              onClick={(e) => {
                                e.preventDefault();
                                document
                                  .getElementById(item.id)
                                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
                              }}
                              className="flex items-baseline gap-2 text-[#2D384D] hover:text-[#2F5BFF] transition-colors leading-snug"
                            >
                              <span className="font-mono text-xs text-[#2F5BFF] shrink-0">
                                {String(idx + 1).padStart(2, "0")}.
                              </span>
                              <span>{item.text}</span>
                            </a>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Body Content */}
                  <div className="space-y-4 pt-1">
                    {renderSafeMarkdown(currentPost.content, onNavigate)}
                  </div>

                  {/* Tags */}
                  {currentPost.tags && (
                    <div className="pt-7 mt-8 border-t border-[#E6EAF2] flex flex-wrap items-center gap-2 text-xs text-[#526078]">
                      <Tag className="w-3.5 h-3.5 text-[#2F5BFF] shrink-0" aria-hidden="true" />
                      {currentPost.tags
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean)
                        .map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[#DCE2EE] bg-[#F8FAFD] px-2.5 py-1 font-medium text-[#364359]"
                          >
                            {tag}
                          </span>
                        ))}
                    </div>
                  )}

                  {/* Author Card */}
                  <div className="mt-10 rounded-2xl border border-[#DCE2EE] bg-[#F8FAFD] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                    <img
                      src={AGENCY_MEDIA.mohanPortrait}
                      alt={BRAND.founder}
                      className="w-16 h-16 rounded-full border-2 border-[#C9D8FF] object-cover object-top shrink-0 bg-white"
                    />
                    <div className="space-y-1.5 min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2F5BFF]">
                        Written By
                      </p>
                      <h3 className="font-display font-bold text-lg text-[#0E1320]">
                        {BRAND.founder}
                      </h3>
                      <p className="text-sm text-[#4D5A72] leading-relaxed">
                        Founder &amp; SEO Strategist at MohanInsights. Helping Brands Across{" "}
                        {BRAND.markets} Grow Organic Traffic Through Practical Technical SEO,
                        Structured Content, and Conversion-Focused Web Design.
                      </p>
                      <div className="pt-1 flex flex-wrap items-center gap-4 text-xs font-semibold">
                        <a
                          href="/founder"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate("/founder");
                          }}
                          className="text-[#2F5BFF] hover:underline"
                        >
                          View Founder Profile →
                        </a>
                        <a
                          href="/contact"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate("/contact");
                          }}
                          className="text-[#0E1320] hover:text-[#2F5BFF]"
                        >
                          Work With Mohan →
                        </a>
                      </div>
                    </div>
                  </div>
                </article>

                {/* Sticky Right Sidebar */}
                <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
                  <SidebarLeadForm defaultService={currentPost.category} />

                  {tocItems.length >= 2 && (
                    <div className="hidden lg:block rounded-2xl border border-[#DCE2EE] bg-white p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64728A] mb-3">
                        On This Page
                      </p>
                      <ul className="space-y-2 text-xs">
                        {tocItems.map((item) => (
                          <li key={item.id}>
                            <a
                              href={`#${item.id}`}
                              onClick={(e) => {
                                e.preventDefault();
                                document
                                  .getElementById(item.id)
                                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
                              }}
                              className="block text-[#353D52] hover:text-[#0B28F5] leading-snug transition-colors"
                            >
                              {item.text}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="rounded-none bg-[#030818] text-white p-6 space-y-3 border border-[#030818]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7D9BFF]">
                      MohanInsights Services
                    </p>
                    <h3 className="font-editorial font-bold text-2xl uppercase leading-tight">
                      Need help executing these SEO steps on your website?
                    </h3>
                    <p className="text-xs text-[#BAC5DC] leading-relaxed">
                      Technical Audits, On-Page Optimisation, Keyword Strategy, and Custom Web
                      Builds Tailored to Your Market.
                    </p>
                    <div className="pt-1 flex flex-wrap gap-2">
                      <a
                        href="/contact"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate("/contact");
                        }}
                        className="inline-flex items-center gap-1.5 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] px-4 py-2 text-xs font-sans font-semibold text-white transition-colors"
                      >
                        Talk to Us
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href="/services"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate("/services");
                        }}
                        className="inline-flex items-center gap-1 rounded-none border border-white/25 hover:border-white px-3.5 py-2 text-xs font-semibold text-white transition-colors"
                      >
                        All Services
                      </a>
                    </div>
                  </div>
                </aside>
              </div>
            ) : (
              <div className="text-center py-8 space-y-4">
                <BookOpen className="w-9 h-9 text-[#0B28F5] mx-auto" aria-hidden="true" />
                <a
                  href="/blogs"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/blogs");
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-[#030818] hover:bg-[#0B28F5] text-white text-sm font-sans font-semibold transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  View Published Blogs
                </a>
              </div>
            )}
          </div>
        </section>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="bg-[#F6F8FC] border-t border-[#E6EAF2] py-16 sm:py-20">
            <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2F5BFF]">
                    Keep Reading
                  </p>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#0E1320] mt-1">
                    More Practical Guides
                  </h2>
                </div>
                <a
                  href="/blogs"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/blogs");
                  }}
                  className="text-sm font-display font-semibold text-[#2F5BFF] hover:underline"
                >
                  View All Blogs →
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((post) => (
                  <a
                    key={post.id}
                    href={`/blogs/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blogs/${post.slug}`);
                    }}
                    className="group rounded-2xl border border-[#DCE2EE] bg-white hover:border-[#2F5BFF]/50 overflow-hidden flex flex-col transition-colors shadow-[0_14px_34px_-28px_rgba(14,19,32,0.2)]"
                  >
                    <div className="p-3 pb-0">
                      <BlogCoverImage
                        src={post.featuredImage}
                        alt={post.title}
                        category={post.category}
                        className="aspect-[16/10]"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-[#2F5BFF] font-medium truncate">
                            {post.category}
                          </span>
                          <span className="font-mono text-[#64728A] tabular-nums shrink-0">
                            {post.updatedAt}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-lg text-[#0E1320] leading-snug group-hover:text-[#2F5BFF] transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4D5A72] leading-relaxed line-clamp-2">
                          {post.metaDescription || post.content}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#0E1320] group-hover:text-[#2F5BFF] transition-colors">
                        Read Article
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        <CtaSection onNavigate={onNavigate} />
      </div>
    );
  }

  return (
    <div className="bg-[#F7F5F0]">
      {/* Alabaster Editorial Banner */}
      <section className="relative bg-[#F7F5F0] text-[#040A1C] pt-[72px] border-b border-[#CFCAC0] overflow-hidden">
        <EditorialHeroBackdrop watermark="JOURNAL" indexLabel="04 / BLOGS" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-8 py-9 sm:py-11 lg:py-6 lg:min-h-[clamp(440px,calc(100svh-72px),610px)] flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-4"
            >
              <Breadcrumbs
                tone="light"
                onNavigate={onNavigate}
                items={[{ label: "Home", href: "/" }, { label: "Blogs" }]}
              />
              <div className="flex items-center gap-3 pt-0.5">
                <span aria-hidden="true" className="inline-block w-2 h-3.5 bg-[#0B28F5] -skew-x-[16deg]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B28F5]">
                  Blogs &amp; SEO Guides
                </span>
                <span aria-hidden="true" className="h-px w-10 bg-[#0B28F5]/45" />
              </div>
              <h1 className="font-editorial font-bold uppercase text-5xl sm:text-6xl leading-[0.93] text-[#040A1C]">
                {heroLine1}
                <br />
                {heroLine2}
              </h1>
              <p className="font-sans text-[15px] sm:text-base text-[#2F3748] leading-[1.6] max-w-md">
                {pageContent.heroSubtitle ||
                  "Practical Guides and Perspectives on SEO, Content Strategy and Digital Growth."}
              </p>
              <div className="pt-1">
                <a
                  href="#articles-list"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("articles-list")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] text-white font-sans font-semibold text-sm transition-all shadow-[5px_5px_0_#040A1C] hover:shadow-[2px_2px_0_#040A1C] hover:translate-x-[3px] hover:translate-y-[3px]"
                >
                  {pageContent.sections.heroButton || "Explore Latest Articles"}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              {customHeroImg ? (
                <div className="relative border-[1.5px] border-[#040A1C] bg-[#EFECE5] aspect-[16/10] overflow-hidden shadow-[6px_6px_0_#0B28F5]">
                  <img
                    src={customHeroImg}
                    alt={`${heroLine1} ${heroLine2}`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              ) : (
                <InsightsBannerVisual
                  onSelectCategory={(cat) => setActiveCategory(cat)}
                  articleCount={posts.length}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Search, Filter & Articles */}
      <section
        id="articles-list"
        className="scroll-mt-20 bg-[#F7F5F0] text-[#040A1C] py-20 sm:py-24 border-b border-[#D5D0C6]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-editorial font-bold text-4xl sm:text-5xl leading-[0.98] text-[#040A1C]">
              Explore Our Latest Blogs.
            </h2>
            <p className="font-sans text-[15px] sm:text-base text-[#32394A] leading-[1.6]">
              Fresh Ideas and Actionable Strategies to Stay Ahead.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative w-full lg:max-w-sm shrink-0">
              <Search
                className="w-4 h-4 text-[#5D6475] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles, topics, or tags..."
                aria-label="Search blogs"
                className="w-full pl-11 pr-4 py-2.5 rounded-none bg-white border border-[#CFCAC0] text-sm text-[#040A1C] placeholder:text-[#7A8091] focus:outline-none focus:border-[#0B28F5]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-none text-xs font-semibold transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[#040A1C] text-white border border-[#040A1C]"
                      : "bg-white text-[#32394A] border border-[#CFCAC0] hover:border-[#0B28F5] hover:text-[#040A1C]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-72 rounded-2xl border border-[#E1E6F0] bg-white p-6 animate-pulse"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-10 text-center space-y-2">
              <h2 className="font-display font-semibold text-lg text-[#0E1320]">
                Couldn&apos;t load blogs
              </h2>
              <p className="text-sm text-[#4D5A72]">{error}</p>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CBD3E1] bg-white p-14 text-center space-y-3">
              <BookOpen className="w-9 h-9 text-[#2F5BFF] mx-auto" aria-hidden="true" />
              <h2 className="font-display font-semibold text-lg text-[#0E1320]">
                {posts.length === 0 ? "No published articles yet" : "No matching articles"}
              </h2>
              <p className="text-sm text-[#5A6780] max-w-md mx-auto">
                {posts.length === 0
                  ? "New guides and SEO insights are published here as they go live."
                  : "Try clearing your search term or selecting a different category."}
              </p>
              {posts.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("All");
                  }}
                  className="mt-2 px-4 py-2 rounded-full bg-[#0E1320] text-white text-xs font-semibold cursor-pointer"
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post, idx) => (
                <Reveal key={post.id} delay={idx * 0.04}>
                  <a
                    href={`/blogs/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blogs/${post.slug}`);
                    }}
                    className="group h-full rounded-none border border-[#CFCAC0] bg-white hover:border-[#0B28F5] overflow-hidden flex flex-col transition-colors"
                  >
                    <div className="p-0 border-b border-[#DFDAD0]">
                      <BlogCoverImage
                        src={post.featuredImage}
                        alt={post.title}
                        category={post.category}
                        className="aspect-[16/10] rounded-none border-0"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-[#0B28F5] font-semibold uppercase tracking-[0.08em] truncate">
                            {post.category}
                          </span>
                          <span className="font-mono text-[#5D6475] tabular-nums shrink-0">
                            {post.updatedAt}
                          </span>
                        </div>
                        <h2 className="font-editorial font-bold text-2xl text-[#040A1C] leading-[1.06] group-hover:text-[#0B28F5] transition-colors">
                          {post.title}
                        </h2>
                        <p className="text-sm text-[#32394A] leading-relaxed line-clamp-3">
                          {post.metaDescription || post.content}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-[#E6E2D9] text-xs">
                        <span className="inline-flex items-center gap-1.5 font-sans font-semibold uppercase tracking-[0.1em] text-[#040A1C] group-hover:text-[#0B28F5] transition-colors">
                          Read article
                          <ArrowRight
                            className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="text-[#5D6475]">
                          {estimateReadMinutes(post.content)} Min Read
                        </span>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaSection
        onNavigate={onNavigate}
        title={pageContent.sections.ctaTitle || undefined}
      />
    </div>
  );
}
