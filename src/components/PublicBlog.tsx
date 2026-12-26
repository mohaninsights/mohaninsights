import { useEffect, useState } from "react";
import { collection, getDocs, limit, query, where } from "firebase/firestore";
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Tag } from "lucide-react";
import { db, handleFirestoreError, OperationType, testConnection } from "../lib/firebase";
import type { BlogPost } from "../admin/types";

function renderSafeContent(content: string) {
  return content.split("\n").map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={idx} className="h-3" />;
    if (trimmed.startsWith("## ")) {
      return (
        <h2
          key={idx}
          className="font-display font-semibold text-xl sm:text-2xl text-[#F5F7FF] mt-8 mb-3"
        >
          {trimmed.slice(3)}
        </h2>
      );
    }
    if (trimmed.startsWith("> ")) {
      return (
        <blockquote
          key={idx}
          className="border-l-2 border-[#3D6BFF] pl-4 py-1.5 italic text-[#C4CFE6] my-4 bg-white/[0.02] rounded-r-lg"
        >
          {trimmed.slice(2)}
        </blockquote>
      );
    }
    if (trimmed.startsWith("- ")) {
      return (
        <li key={idx} className="ml-5 list-disc text-[15px] text-[#C8D3E8] leading-relaxed my-1">
          {trimmed.slice(2)}
        </li>
      );
    }
    if (/^\d+\.\s/.test(trimmed)) {
      return (
        <p key={idx} className="text-[15px] text-[#C8D3E8] leading-relaxed pl-2 my-1">
          {trimmed}
        </p>
      );
    }
    return (
      <p key={idx} className="text-[15px] sm:text-base text-[#C8D3E8] leading-[1.8]">
        {trimmed}
      </p>
    );
  });
}

function getSlugFromPath(pathname: string): string | null {
  const cleaned = pathname.replace(/^\/blog\/?/, "").replace(/\/+$/, "");
  return cleaned ? cleaned : null;
}

export default function PublicBlog() {
  const [slug, setSlug] = useState<string | null>(() => getSlugFromPath(window.location.pathname));
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void testConnection();
  }, []);

  useEffect(() => {
    const onPop = () => setSlug(getSlugFromPath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    let active = true;
    async function fetchPublished() {
      setLoading(true);
      setError(null);
      try {
        const q = query(
          collection(db, "blogPosts"),
          where("status", "==", "Published"),
          limit(50)
        );
        const snap = await getDocs(q);
        if (!active) return;
        const rows: BlogPost[] = snap.docs.map((d) => d.data() as BlogPost);
        rows.sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
        setPosts(rows);
      } catch (err) {
        if (!active) return;
        try {
          handleFirestoreError(err, OperationType.LIST, "blogPosts");
        } catch (wrapped) {
          setError(wrapped instanceof Error ? "Unable to load published articles right now." : "Load error.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void fetchPublished();
    return () => {
      active = false;
    };
  }, []);

  const currentPost = slug ? posts.find((p) => p.slug === slug) ?? null : null;

  useEffect(() => {
    if (currentPost) {
      document.title = currentPost.metaTitle || `${currentPost.title} | MohanInsights Blog`;
      const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (metaDesc && currentPost.metaDescription) {
        metaDesc.setAttribute("content", currentPost.metaDescription);
      }
    } else {
      document.title = "SEO Blog & Guides | MohanInsights";
    }
  }, [currentPost]);

  const navigateBlog = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    setSlug(getSlugFromPath(path));
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean)))];
  const filteredPosts =
    activeCategory === "All" ? posts : posts.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#05070D] text-[#F5F7FF] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 h-16 bg-[#070A13]/90 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto h-full px-5 sm:px-6 flex items-center justify-between gap-4">
          <a
            href="/"
            className="inline-flex items-center gap-2.5 font-display font-bold text-base text-[#F5F7FF] hover:opacity-90"
          >
            <span className="w-7 h-7 rounded-md bg-gradient-to-br from-[#3D6BFF] to-[#7258FF] flex items-center justify-center text-xs font-extrabold">
              M
            </span>
            MohanInsights
          </a>
          <div className="flex items-center gap-4 text-xs sm:text-sm">
            <button
              type="button"
              onClick={() => navigateBlog("/blog")}
              className="text-[#C8D3E8] hover:text-white cursor-pointer"
            >
              Blog
            </button>
            <a
              href="/#contact"
              className="px-3.5 py-1.5 rounded-full bg-[#3D6BFF] hover:bg-[#527BFF] text-white font-display font-semibold text-xs sm:text-sm transition-colors"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-6 py-12 sm:py-16">
        {loading ? (
          <div className="py-24 text-center text-sm text-[#8C98B5]">Loading articles...</div>
        ) : error ? (
          <div className="max-w-lg mx-auto rounded-2xl border border-rose-500/25 bg-rose-500/[0.06] p-8 text-center space-y-3">
            <h1 className="font-display font-semibold text-lg text-[#F5F7FF]">
              Couldn&apos;t load articles
            </h1>
            <p className="text-sm text-[#C8D3E8]">{error}</p>
            <a
              href="/"
              className="inline-flex items-center gap-2 text-sm text-[#7AA2FF] hover:text-white pt-2"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Portfolio
            </a>
          </div>
        ) : slug ? (
          currentPost ? (
            <article className="max-w-3xl mx-auto space-y-6">
              <button
                type="button"
                onClick={() => navigateBlog("/blog")}
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#8FA2C7] hover:text-white cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Back to all articles
              </button>

              <div className="space-y-4 pt-2">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#8FA2C7]">
                  <span className="text-[#7AA2FF] font-medium">{currentPost.category}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                    <Calendar className="w-3.5 h-3.5" />
                    {currentPost.updatedAt}
                  </span>
                </div>
                <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-tight text-[#F5F7FF]">
                  {currentPost.title}
                </h1>
                {currentPost.metaDescription && (
                  <p className="text-base sm:text-lg text-[#9AA8C4] leading-relaxed">
                    {currentPost.metaDescription}
                  </p>
                )}
              </div>

              <div className="border-t border-white/[0.08] pt-8 space-y-3">
                {renderSafeContent(currentPost.content)}
              </div>

              {currentPost.tags && (
                <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-2 text-xs text-[#8FA2C7]">
                  <Tag className="w-3.5 h-3.5 text-[#6B95FF]" />
                  {currentPost.tags
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean)
                    .map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md border border-white/[0.08] bg-[#0B1020] text-[#B8C4DE]"
                      >
                        {tag}
                      </span>
                    ))}
                </div>
              )}

              <div className="mt-12 rounded-2xl border border-[#3D6BFF]/25 bg-[#0A1022] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-display font-semibold text-lg text-[#F5F7FF]">
                    Need help implementing this on your website?
                  </h3>
                  <p className="text-sm text-[#9AA8C4]">
                    Practical technical, on-page, and international SEO support from Delhi, India.
                  </p>
                </div>
                <a
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#3D6BFF] hover:bg-[#527BFF] text-white font-display font-semibold text-sm shrink-0"
                >
                  Discuss Your Project <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ) : (
            <div className="max-w-lg mx-auto py-16 text-center space-y-4">
              <BookOpen className="w-10 h-10 text-[#6B95FF] mx-auto" />
              <h1 className="font-display font-bold text-2xl text-[#F5F7FF]">Article not found</h1>
              <p className="text-sm text-[#929DB8]">
                This article may still be saved as a draft or its URL slug may have changed.
              </p>
              <button
                type="button"
                onClick={() => navigateBlog("/blog")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3D6BFF] text-white text-sm font-display font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> View Published Articles
              </button>
            </div>
          )
        ) : (
          <div className="space-y-10">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.14em] text-[#7AA2FF] font-semibold">
                MohanInsights Blog
              </p>
              <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#F5F7FF]">
                Practical SEO Guides & Notes
              </h1>
              <p className="text-sm sm:text-base text-[#9AA8C4] leading-relaxed">
                Actionable checklists and insights covering technical SEO, keyword research, and international search growth.
              </p>
            </div>

            {categories.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      activeCategory === cat
                        ? "bg-[#3D6BFF]/20 text-[#DCE6FF] border border-[#3D6BFF]/40"
                        : "text-[#929DB8] border border-white/[0.08] hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            {filteredPosts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 bg-[#0A0F1D]/60 p-12 text-center space-y-3">
                <BookOpen className="w-9 h-9 text-[#6B95FF] mx-auto" />
                <h2 className="font-display font-semibold text-lg text-[#F5F7FF]">
                  No published articles yet
                </h2>
                <p className="text-sm text-[#8C98B5] max-w-md mx-auto">
                  Articles published inside the admin Blog Manager will appear here automatically.
                </p>
                <a
                  href="/"
                  className="inline-flex items-center gap-2 text-sm text-[#7AA2FF] hover:text-white pt-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Portfolio
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredPosts.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => navigateBlog(`/blog/${post.slug}`)}
                    className="text-left rounded-2xl border border-white/[0.08] bg-[#0A0F1D] hover:border-[#3D6BFF]/40 p-6 flex flex-col justify-between gap-5 transition-colors cursor-pointer group"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[#7AA2FF] font-medium">{post.category}</span>
                        <span className="font-mono text-[#7D8AA8] tabular-nums">
                          {post.updatedAt}
                        </span>
                      </div>
                      <h2 className="font-display font-semibold text-lg text-[#F5F7FF] leading-snug group-hover:text-[#9BB8FF] transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-sm text-[#929DB8] leading-relaxed line-clamp-3">
                        {post.metaDescription || post.content}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7AA2FF]">
                      Read article <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-white/[0.07] py-6 px-5 sm:px-6 text-center text-xs text-[#7D8AA8]">
        © {new Date().getFullYear()} MohanInsights ·{" "}
        <a href="/" className="hover:text-white underline-offset-4 hover:underline">
          Portfolio Home
        </a>
      </footer>
    </div>
  );
}
