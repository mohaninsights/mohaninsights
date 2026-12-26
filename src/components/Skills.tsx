import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type SkillCategory = "All" | "Strategy" | "Technical" | "Analytics";

interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, "All">;
  focus: string;
}

const SKILLS: SkillItem[] = [
  {
    name: "Keyword Research",
    category: "Strategy",
    focus: "Identifying buyer search demand, phrasing differences, and practical topic clusters.",
  },
  {
    name: "Competitor Analysis",
    category: "Strategy",
    focus: "Comparing competing pages to spot keyword gaps, structure strengths, and opportunities.",
  },
  {
    name: "On-Page SEO",
    category: "Strategy",
    focus: "Title tags, meta descriptions, heading hierarchy, image alt text, and internal links.",
  },
  {
    name: "Content Optimisation",
    category: "Strategy",
    focus: "Improving page clarity, readability, and topical alignment around real search intent.",
  },
  {
    name: "Local SEO",
    category: "Strategy",
    focus: "Google Business Profile optimization, NAP consistency, and regional landing pages.",
  },
  {
    name: "Off-Page SEO",
    category: "Strategy",
    focus: "Directory citations, brand profile consistency, and authority-building foundations.",
  },
  {
    name: "Link Building",
    category: "Strategy",
    focus: "Contextual backlink building and relevant citation submissions to support discoverability.",
  },
  {
    name: "International SEO",
    category: "Strategy",
    focus: "Regional keyword research and developing focus on hreflang and multi-market structure.",
  },
  {
    name: "Technical SEO",
    category: "Technical",
    focus: "Crawl errors, canonical tags, redirect hygiene, XML sitemaps, and robots.txt checks.",
  },
  {
    name: "Website Auditing",
    category: "Technical",
    focus: "Structured technical and on-page site reviews delivered as prioritised action lists.",
  },
  {
    name: "Google Search Console",
    category: "Analytics",
    focus: "Tracking clicks, impressions, average CTR, position, coverage issues, and queries.",
  },
  {
    name: "Google Analytics",
    category: "Analytics",
    focus: "Reviewing organic traffic trends, landing page performance, and user engagement.",
  },
];

const CATEGORIES: SkillCategory[] = ["All", "Strategy", "Technical", "Analytics"];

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
              SEO Skills &amp; Focus Areas
            </p>
            <h2
              id="skills-heading"
              className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.12] text-[var(--text-main)]"
            >
              Core capabilities across organic search
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-sub)] leading-relaxed">
              Twelve practical focus areas grounded in hands-on work — presented honestly without arbitrary percentage bars.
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
                className="surface-card p-5 sm:p-6 hover:bg-[var(--bg-card-hover)] hover:border-[var(--accent-blue)]/30 transition-colors flex flex-col justify-between gap-3"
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
