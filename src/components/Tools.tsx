import { motion } from "motion/react";

interface ToolItem {
  name: string;
  role: string;
  group: "Analytics" | "Research" | "Technical" | "CMS";
}

const TOOLS: ToolItem[] = [
  { name: "Google Search Console", role: "Performance & index monitoring", group: "Analytics" },
  { name: "Google Analytics 4", role: "Organic traffic & landing pages", group: "Analytics" },
  { name: "Google Tag Manager", role: "Tag deployment support", group: "Analytics" },
  { name: "Ahrefs", role: "Keyword & backlink research", group: "Research" },
  { name: "SEMrush", role: "Competitor & audit analysis", group: "Research" },
  { name: "Google Keyword Planner", role: "Search demand estimates", group: "Research" },
  { name: "Google Trends", role: "Seasonal interest tracking", group: "Research" },
  { name: "Screaming Frog", role: "Technical crawling & audits", group: "Technical" },
  { name: "PageSpeed Insights", role: "Core Web Vitals checks", group: "Technical" },
  { name: "WordPress", role: "On-page SEO & content updates", group: "CMS" },
  { name: "Rank Math & Yoast SEO", role: "Metadata, sitemaps & schema", group: "CMS" },
  { name: "Google Business Profile", role: "Local search visibility", group: "CMS" },
];

export default function Tools() {
  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="py-20 sm:py-24 relative overflow-hidden border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl space-y-3 mb-10 lg:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-blue)]">
            Tools &amp; Platforms
          </p>
          <h2
            id="tools-heading"
            className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.12] text-[var(--text-main)]"
          >
            Software used across audits &amp; reporting
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-sub)] leading-relaxed">
            Industry-standard tools used in practical workflows for crawling, keyword discovery, on-page implementation, and performance tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.07] border border-white/[0.07] rounded-2xl overflow-hidden">
          {TOOLS.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: index * 0.02 }}
              className="bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] transition-colors p-5 sm:p-6 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display font-semibold text-base text-[var(--text-main)] leading-snug">
                  {tool.name}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)] shrink-0 mt-0.5">
                  {tool.group}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-sub)]">
                {tool.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
