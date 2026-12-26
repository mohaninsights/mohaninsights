import { motion } from "motion/react";
import { Globe2, Compass, Languages, Server } from "lucide-react";
import ThreeGlobe from "./ThreeGlobe";

interface CapabilityItem {
  title: string;
  description: string;
  stage: "Active capability" | "Developing focus";
  icon: typeof Globe2;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    title: "Country-Specific Keyword Research",
    description:
      "Researching regional phrasing, spelling differences (e.g. UK vs US English), and local search demand.",
    stage: "Active capability",
    icon: Compass,
  },
  {
    title: "International Competitor Analysis",
    description:
      "Comparing SERP competitors inside target markets to spot content depth, structure, and keyword gaps.",
    stage: "Active capability",
    icon: Globe2,
  },
  {
    title: "International Search Intent",
    description:
      "Adapting page messaging and calls to action so landing pages match buyer expectations in each region.",
    stage: "Active capability",
    icon: Compass,
  },
  {
    title: "Country Targeting Fundamentals",
    description:
      "Planning regional page focus, Google Search Console monitoring by country, and clean local signals.",
    stage: "Active capability",
    icon: Globe2,
  },
  {
    title: "International Website Structure",
    description:
      "Understanding subfolder, subdomain, and ccTLD trade-offs to support scalable multi-market sites.",
    stage: "Developing focus",
    icon: Server,
  },
  {
    title: "Hreflang Concepts & Implementation",
    description:
      "Working with hreflang attributes and return-tag checks to help Google serve the right regional URL.",
    stage: "Developing focus",
    icon: Languages,
  },
  {
    title: "Multilingual SEO",
    description:
      "Learning best practices for localised metadata, translated URL hygiene, and avoiding auto-translation pitfalls.",
    stage: "Developing focus",
    icon: Languages,
  },
  {
    title: "Technical SEO for Global Sites",
    description:
      "Reviewing canonical consistency, XML sitemap segmentation, and international crawl hygiene alongside developers.",
    stage: "Developing focus",
    icon: Server,
  },
];

export default function InternationalSEO() {
  return (
    <section
      id="international-seo"
      aria-labelledby="international-seo-heading"
      className="py-20 sm:py-24 lg:py-28 relative overflow-hidden border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[32rem] h-[32rem] rounded-full bg-[var(--accent-violet)]/[0.08] blur-[150px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Heading & Interactive 3D Globe */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-3">
              <p className="kicker-rule font-mono text-xs uppercase tracking-[0.18em] text-[#9EB8FF]">
                <span>International SEO</span>
              </p>
              <h2
                id="international-seo-heading"
                className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.12] text-[var(--text-main)] text-balance"
              >
                Global search capabilities &amp; active learning focus
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-sub)] leading-relaxed">
                I&apos;m transparent about where my hands-on execution is strongest today and which international SEO areas I am actively deepening for multi-market websites.
              </p>
            </div>

            <div className="surface-card p-5 sm:p-6">
              <div className="relative w-full aspect-square max-w-[320px] mx-auto">
                <ThreeGlobe />
              </div>
              <div className="mt-4 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[var(--text-main)]">
                  Target Markets
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  UK · USA · UAE · Canada · India
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: 8 Honest Capability Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CAPABILITIES.map((item, idx) => {
              const Icon = item.icon;
              const isActive = item.stage === "Active capability";
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.03 }}
                  className="surface-card p-5 space-y-3 hover:border-white/[0.15] transition-colors flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          isActive
                            ? "bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]"
                            : "bg-[var(--accent-violet-soft)] text-[var(--accent-violet)]"
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                          isActive ? "text-[var(--accent-blue)]" : "text-[var(--accent-violet)]"
                        }`}
                      >
                        {item.stage}
                      </span>
                    </div>

                    <h3 className="font-display font-semibold text-base text-[var(--text-main)] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-sub)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
