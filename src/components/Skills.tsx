import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type SkillCategory = "All" | "Strategy" | "Technical" | "Platforms";

interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, "All">;
  focus: string;
}

const SKILLS: SkillItem[] = [
  {
    name: "Keyword Research",
    category: "Strategy",
    focus: "Identifying search demand, buyer intent, and practical topic clusters.",
  },
  {
    name: "Competitor Analysis",
    category: "Strategy",
    focus: "Benchmarking content gaps, search visibility, and ranking opportunities.",
  },
  {
    name: "On-Page SEO",
    category: "Strategy",
    focus: "Title tags, meta descriptions, heading structure, and URL clarity.",
  },
  {
    name: "Content Optimization",
    category: "Strategy",
    focus: "Improving readability, topic coverage, and alignment with search intent.",
  },
  {
    name: "Internal Linking",
    category: "Strategy",
    focus: "Connecting related pages to guide both visitors and search crawlers.",
  },
  {
    name: "Local SEO",
    category: "Strategy",
    focus: "Google Business Profile optimization, local citations, and regional targeting.",
  },
  {
    name: "Off-Page SEO & Link Building",
    category: "Strategy",
    focus: "Directory citations, outreach support, and relevant backlink opportunities.",
  },
  {
    name: "Technical SEO",
    category: "Technical",
    focus: "Crawl errors, canonical tags, redirect hygiene, and indexation checks.",
  },
  {
    name: "Website Audits",
    category: "Technical",
    focus: "Structured technical and on-page reviews with prioritised action lists.",
  },
  {
    name: "XML Sitemaps & Robots.txt",
    category: "Technical",
    focus: "Helping search engines discover core pages and skip unnecessary URLs.",
  },
  {
    name: "Google Search Console",
    category: "Platforms",
    focus: "Monitoring clicks, impressions, CTR, coverage reports, and queries.",
  },
  {
    name: "Google Analytics (GA4)",
    category: "Platforms",
    focus: "Reviewing organic landing page performance and traffic trends.",
  },
  {
    name: "WordPress SEO",
    category: "Platforms",
    focus: "Managing on-page SEO updates, media alt text, and plugins like Rank Math / Yoast.",
  },
];

const CATEGORIES: SkillCategory[] = ["All", "Strategy", "Technical", "Platforms"];

export default function Skills() {
  const [selected, setSelected] = useState<SkillCategory>("All");

  const filtered =
    selected === "All" ? SKILLS : SKILLS.filter((skill) => skill.category === selected);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-24 relative overflow-hidden border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-violet)]">
              Capabilities
            </p>
            <h2
              id="skills-heading"
              className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.12] text-[var(--text-main)]"
            >
              Core SEO skills &amp; focus areas
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-sub)] leading-relaxed">
              Practical day-to-day expertise without inflated percentages or vanity scores.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter SEO skills"
            className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[var(--bg-card)] border border-white/[0.08] self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-display font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-white/[0.12] text-[var(--text-main)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="surface-card p-5 sm:p-6 hover:bg-[var(--bg-card-hover)] hover:border-white/[0.14] transition-colors flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-semibold text-base text-[var(--text-main)]">
                    {skill.name}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] shrink-0 mt-1">
                    {skill.category}
                  </span>
                </div>
                <p className="text-sm text-[var(--text-sub)] leading-relaxed">
                  {skill.focus}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
