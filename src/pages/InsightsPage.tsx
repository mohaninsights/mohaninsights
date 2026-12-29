import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react";
import { collection, getDocs, limit, query, where } from "firebase/firestore/lite";
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Search, Tag } from "lucide-react";
import { publicDb, handleFirestoreError, OperationType } from "../lib/firebase";
import type { BlogPost } from "../admin/types";
import { BRAND } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { usePageContent } from "../lib/publicCms";
import { Breadcrumbs, Reveal } from "../components/agency/AgencyUI";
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
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" || parsed.protocol === "mailto:";
  } catch {
    return false;
  }
}

function renderInlineMarkdown(text: string): ReactNode[] {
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
      const [, label, href] = linkMatch;
      if (isSafeHref(href)) {
        const isExternal = href.startsWith("http://") || href.startsWith("https://");
        return (
          <a
            key={idx}
            href={href.trim()}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="text-[#2F5BFF] underline underline-offset-2 hover:text-[#1F44D6]"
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

function renderSafeMarkdown(content: string) {
  return content.split("\n").map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={idx} className="h-3" />;
    if (trimmed.startsWith("### ")) {
      return (
        <h3
          key={idx}
          className="font-display font-semibold text-lg sm:text-xl text-[#0E1320] mt-7 mb-2"
        >
          {renderInlineMarkdown(trimmed.slice(4))}
        </h3>
      );
    }
    if (trimmed.startsWith("## ")) {
      return (
        <h2
          key={idx}
          className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#0E1320] mt-10 mb-3"
        >
          {renderInlineMarkdown(trimmed.slice(3))}
        </h2>
      );
    }
    if (trimmed.startsWith("> ")) {
      return (
        <blockquote
          key={idx}
          className="rounded-xl border border-[#DCE2EE] bg-[#F4F7FC] px-5 py-4 text-[15px] sm:text-base italic text-[#2D384D] my-5"
        >
          {renderInlineMarkdown(trimmed.slice(2))}
        </blockquote>
      );
    }
    if (trimmed.startsWith("- ")) {
      return (
        <li
          key={idx}
          className="ml-5 list-disc text-[15px] sm:text-base text-[#364359] leading-relaxed my-1"
        >
          {renderInlineMarkdown(trimmed.slice(2))}
        </li>
      );
    }
    if (/^\d+\.\s/.test(trimmed)) {
      return (
        <p
          key={idx}
          className="text-[15px] sm:text-base text-[#364359] leading-relaxed pl-2 my-1.5"
        >
          {renderInlineMarkdown(trimmed)}
        </p>
      );
    }
    return (
      <p key={idx} className="text-[15px] sm:text-[17px] text-[#364359] leading-[1.8]">
        {renderInlineMarkdown(trimmed)}
      </p>
    );
  });
}

export default function InsightsPage({ slug, onNavigate }: InsightsPageProps) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const pageContent = usePageContent("insights");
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
        const rows = snap.docs.map((docSnap) => docSnap.data() as BlogPost);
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

  const jsonLd = useMemo(() => {
    if (!currentPost) return undefined;
    return {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: currentPost.title,
      description: currentPost.metaDescription || currentPost.content.slice(0, 155),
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
      mainEntityOfPage: `${BRAND.siteUrl}/blogs/${currentPost.slug}`,
    };
  }, [currentPost]);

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

  if (slug) {
    return (
      <div className="bg-white">
        <section className="relative bg-[#05070D] text-[#F5F7FF] pt-28 pb-14 sm:pt-36 sm:pb-20 border-b border-white/[0.06]">
          <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
            <Breadcrumbs
              tone="dark"
              onNavigate={onNavigate}
              items={[
                { label: "Home", href: "/" },
                { label: "Blogs", href: "/blogs" },
                { label: currentPost?.title ?? "Article" },
              ]}
            />
            {loading ? (
              <p className="mt-10 text-sm text-[#9BA8C4]">Loading article...</p>
            ) : currentPost ? (
              <div className="mt-7 space-y-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#9BA8C4]">
                  <span className="text-[#8CA8FF] font-medium">{currentPost.category}</span>
                  <span aria-hidden="true" className="opacity-40">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-xs">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {currentPost.updatedAt}
                  </span>
                </div>
                <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.025em] leading-[1.1] text-white text-balance">
                  {currentPost.title}
                </h1>
                {currentPost.metaDescription && (
                  <p className="text-base sm:text-lg text-[#B8C4DE] leading-relaxed">
                    {currentPost.metaDescription}
                  </p>
                )}
              </div>
            ) : (
              <div className="mt-10 space-y-3">
                <h1 className="font-display font-bold text-3xl text-white">Article not found</h1>
                <p className="text-sm sm:text-base text-[#9BA8C4]">
                  This article may still be saved as a draft or its URL slug may have changed.
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="bg-white text-[#0E1320] py-16 sm:py-24">
          <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
            {loading ? (
              <div className="py-12 text-center text-sm text-[#64728A]">Loading content...</div>
            ) : error ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center space-y-3">
                <p className="font-display font-semibold text-lg text-[#0E1320]">
                  Couldn&apos;t load article
                </p>
                <p className="text-sm text-[#4D5A72]">{error}</p>
              </div>
            ) : currentPost ? (
              <article className="space-y-4">
                <a
                  href="/blogs"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/blogs");
                  }}
                  className="inline-flex items-center gap-2 text-sm text-[#5A6780] hover:text-[#2F5BFF] mb-4 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Back to all blogs
                </a>

                <div className="space-y-3">{renderSafeMarkdown(currentPost.content)}</div>

                {currentPost.tags && (
                  <div className="pt-8 mt-10 border-t border-[#E1E6F0] flex flex-wrap items-center gap-2 text-xs text-[#5A6780]">
                    <Tag className="w-3.5 h-3.5 text-[#2F5BFF]" aria-hidden="true" />
                    <span>
                      {currentPost.tags
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </div>
                )}

                <div className="mt-12 rounded-2xl border border-[#DCE2EE] bg-[#F6F8FC] p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="space-y-1">
                    <h2 className="font-display font-bold text-lg text-[#0E1320]">
                      Want help applying this to your website?
                    </h2>
                    <p className="text-sm text-[#4D5A72]">
                      Clear technical, on-page, and international SEO execution for growing brands.
                    </p>
                  </div>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/contact");
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#2F5BFF] hover:bg-[#1F44D6] text-white font-display font-semibold text-sm shrink-0 transition-colors"
                  >
                    Talk to Us
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ) : (
              <div className="text-center py-8 space-y-4">
                <BookOpen className="w-9 h-9 text-[#2F5BFF] mx-auto" aria-hidden="true" />
                <a
                  href="/blogs"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/blogs");
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0E1320] hover:bg-[#2F5BFF] text-white text-sm font-display font-semibold transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  View Published Blogs
                </a>
              </div>
            )}
          </div>
        </section>

        <CtaSection onNavigate={onNavigate} />
      </div>
    );
  }

  return (
    <div className="bg-[#F6F8FC]">
      {/* Light Banner */}
      <section className="relative bg-gradient-to-r from-[#EEF2FF] via-[#E8EEFF] to-[#F4F7FF] text-[#0E1320] pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-[#DCE2EE] overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <Breadcrumbs
                tone="light"
                onNavigate={onNavigate}
                items={[{ label: "Home", href: "/" }, { label: "Blogs" }]}
              />
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2F5BFF] pt-1">
                BLOGS &amp; SEO GUIDES
              </p>
              <h1 className="font-display font-bold text-[2.1rem] sm:text-5xl tracking-[-0.025em] leading-[1.08] text-[#0E1320]">
                {heroLine1}
                <br />
                {heroLine2}
              </h1>
              <p className="font-sans text-[15px] sm:text-base text-[#4D5A72] leading-[1.6] max-w-md">
                {pageContent.heroSubtitle ||
                  "Practical guides and perspectives on SEO, content strategy and digital growth."}
              </p>
              <div className="pt-2">
                <a
                  href="#articles-list"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("articles-list")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2F5BFF] hover:bg-[#1F44D6] text-white font-sans font-semibold text-sm transition-colors"
                >
                  Explore Latest Articles
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <InsightsBannerVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Search, Filter & Articles (Light) */}
      <section
        id="articles-list"
        className="scroll-mt-20 bg-[#F6F8FC] text-[#0E1320] py-20 sm:py-24 border-b border-[#E1E6F0]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          {/* Featured Section Heading */}
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.15] text-[#0E1320]">
              Explore Our Latest Blogs.
            </h2>
            <p className="font-sans text-[15px] sm:text-base text-[#4D5A72] leading-[1.6]">
              Fresh ideas and actionable strategies to stay ahead.
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative w-full lg:max-w-sm shrink-0">
              <Search
                className="w-4 h-4 text-[#64728A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles, topics, or tags..."
                aria-label="Search blogs"
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-[#DCE2EE] text-sm text-[#0E1320] placeholder:text-[#7D8AA3] focus:outline-none focus:border-[#2F5BFF]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[#0E1320] text-white"
                      : "bg-white text-[#4D5A72] border border-[#DCE2EE] hover:border-[#2F5BFF]/50 hover:text-[#0E1320]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Content Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-56 rounded-2xl border border-[#E1E6F0] bg-white p-6 animate-pulse"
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
                  Clear filters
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
                    className="group h-full rounded-2xl border border-[#DCE2EE] bg-white hover:border-[#2F5BFF]/50 p-7 flex flex-col justify-between gap-6 transition-colors shadow-[0_14px_34px_-28px_rgba(14,19,32,0.2)]"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[#2F5BFF] font-medium">{post.category}</span>
                        <span className="font-mono text-[#64728A] tabular-nums">
                          {post.updatedAt}
                        </span>
                      </div>
                      <h2 className="font-display font-bold text-xl text-[#0E1320] leading-snug group-hover:text-[#2F5BFF] transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-sm text-[#4D5A72] leading-relaxed line-clamp-3">
                        {post.metaDescription || post.content}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#0E1320] group-hover:text-[#2F5BFF] transition-colors">
                      Read article
                      <ArrowRight
                        className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaSection onNavigate={onNavigate} />
    </div>
  );
}
