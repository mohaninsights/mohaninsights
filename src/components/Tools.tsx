import { ReactNode } from "react";
import { motion } from "motion/react";

interface ToolItem {
  name: string;
  role: string;
  group: string;
  mark: ReactNode;
}

const TOOLS: ToolItem[] = [
  {
    name: "Google Search Console",
    role: "Clicks, impressions & index monitoring",
    group: "Analytics",
    mark: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <rect x="3" y="13" width="4" height="8" rx="1" fill="#4285F4" />
        <rect x="10" y="9" width="4" height="12" rx="1" fill="#34A853" />
        <rect x="17" y="4" width="4" height="17" rx="1" fill="#FBBC05" />
      </svg>
    ),
  },
  {
    name: "Google Analytics 4",
    role: "Organic traffic & landing pages",
    group: "Analytics",
    mark: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <rect x="4" y="14" width="4" height="6" rx="2" fill="#F9AB00" />
        <rect x="10" y="9" width="4" height="11" rx="2" fill="#E37400" />
        <rect x="16" y="4" width="4" height="16" rx="2" fill="#F9AB00" />
      </svg>
    ),
  },
  {
    name: "Ahrefs",
    role: "Keyword & backlink research",
    group: "Research",
    mark: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#1D4ED8" />
        <path d="M12 6.5l4.8 11h-2.5l-.9-2.2h-2.8l-.9 2.2H7.2l4.8-11zm0 3.7l-.9 2.4h1.8L12 10.2z" fill="#fff" />
      </svg>
    ),
  },
  {
    name: "Semrush",
    role: "Competitor & audit analysis",
    group: "Research",
    mark: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#FF642D" />
        <path d="M7.5 14.5c2.2 1.2 4.8 1.2 7.2-.2 1.2-.7 2-1.8 2.3-3-1.4.8-3.1 1-4.8.4 1.1-.4 2.1-1.2 2.7-2.2-1.8.3-3.5.1-5-.7-.6 1.5-1.4 3.5-2.4 5.7z" fill="#fff" />
      </svg>
    ),
  },
  {
    name: "Screaming Frog",
    role: "Technical crawling & site audits",
    group: "Technical",
    mark: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#2E7D32" />
        <circle cx="9" cy="10" r="2.2" fill="#fff" />
        <circle cx="15" cy="10" r="2.2" fill="#fff" />
        <circle cx="9" cy="10" r="0.9" fill="#1B5E20" />
        <circle cx="15" cy="10" r="0.9" fill="#1B5E20" />
        <path d="M7.5 15c1.5 1.8 7.5 1.8 9 0" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "WordPress",
    role: "On-page SEO & content updates",
    group: "CMS",
    mark: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="#7CC4FA" strokeWidth="1.8" />
        <path d="M6.5 9.2l3.1 8.5 2.4-6.4 2.4 6.4 3.1-8.5" fill="none" stroke="#E2E8F0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Google Keyword Planner",
    role: "Regional search demand checks",
    group: "Research",
    mark: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <circle cx="11" cy="11" r="6" fill="none" stroke="#60A5FA" strokeWidth="2.1" />
        <path d="M15.8 15.8L20 20" stroke="#8B6CFF" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "PageSpeed Insights",
    role: "Core Web Vitals diagnostics",
    group: "Technical",
    mark: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <path d="M5 17a8 8 0 1114 0" fill="none" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 13l4-4" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="14" r="1.5" fill="#fff" />
      </svg>
    ),
  },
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
          <p className="kicker-rule font-mono text-xs uppercase tracking-[0.18em] text-[#9EB8FF]">
            <span>Tools &amp; Expertise</span>
          </p>
          <h2
            id="tools-heading"
            className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.12] text-[var(--text-main)]"
          >
            Tools I use across research, audits &amp; reporting
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-sub)] leading-relaxed">
            Core industry software supporting day-to-day SEO execution, site diagnostics, and Search Console tracking. Also comfortable working with Rank Math, Yoast SEO, Google Business Profile, Google Trends, and Google Tag Manager.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {TOOLS.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: index * 0.03 }}
              className="surface-card p-6 hover:bg-[#10172B] hover:border-[#5D8EFF]/45 hover:shadow-[0_12px_36px_rgba(61,107,255,0.16)] transition-all duration-200 flex flex-col items-center text-center gap-3.5"
            >
              <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-[#6E91FF]/20 flex items-center justify-center shrink-0">
                {tool.mark}
              </div>

              <div className="space-y-1">
                <h3 className="font-display font-semibold text-sm sm:text-base text-[var(--text-main)] leading-snug">
                  {tool.name}
                </h3>
                <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                  {tool.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
