import { motion } from "motion/react";
import {
  Settings2,
  FileCode2,
  Search,
  ClipboardCheck,
  MapPin,
  FileEdit,
  ArrowUpRight,
} from "lucide-react";

interface ServicesProps {
  onEnquireClick: (id: string) => void;
}

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  benefit: string;
  icon: typeof Settings2;
  accent: "blue" | "violet";
  spanClass?: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: "technical-seo",
    title: "Technical SEO",
    description:
      "Site crawlability audits, indexation fixes, XML sitemaps, robots.txt tuning, Core Web Vitals checks, and structured schema markup.",
    benefit:
      "Helps search engines reliably crawl, understand, and rank your most important pages without technical bottlenecks.",
    icon: Settings2,
    accent: "blue",
    spanClass: "lg:col-span-7",
  },
  {
    id: "on-page-seo",
    title: "On-Page SEO",
    description:
      "Strategic optimization of title tags, meta descriptions, heading hierarchy, URL structures, image alt text, and internal linking.",
    benefit:
      "Clarifies page relevance for target queries and improves click-through rates from search results.",
    icon: FileCode2,
    accent: "violet",
    spanClass: "lg:col-span-5",
  },
  {
    id: "keyword-research",
    title: "Keyword Research",
    description:
      "In-depth search demand analysis, competitor gap research, search intent mapping, and practical keyword clusters by landing page.",
    benefit:
      "Focuses your content and service pages on the searches buyers actually use across UK, UAE, US, and global markets.",
    icon: Search,
    accent: "violet",
    spanClass: "lg:col-span-5",
  },
  {
    id: "website-seo-audit",
    title: "Website SEO Audit",
    description:
      "A comprehensive health review covering technical barriers, on-page issues, broken links, content gaps, and prioritized action items.",
    benefit:
      "Gives your team a clear, jargon-free roadmap showing what to fix first for the strongest organic impact.",
    icon: ClipboardCheck,
    accent: "blue",
    spanClass: "lg:col-span-7",
  },
  {
    id: "local-seo",
    title: "Local SEO",
    description:
      "Google Business Profile optimization, NAP consistency checks, local citation building, and location-focused landing page improvements.",
    benefit:
      "Increases visibility in local map packs and region-specific searches so nearby customers can find and contact you faster.",
    icon: MapPin,
    accent: "blue",
    spanClass: "lg:col-span-6",
  },
  {
    id: "content-optimization",
    title: "Content Optimization",
    description:
      "Refreshing existing service pages and blog articles for clearer structure, semantic coverage, readability, and stronger internal paths.",
    benefit:
      "Extracts more organic traffic and enquiries from pages you already have without publishing unnecessary filler.",
    icon: FileEdit,
    accent: "violet",
    spanClass: "lg:col-span-6",
  },
];

export default function Services({ onEnquireClick }: ServicesProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 sm:py-24 lg:py-28 relative overflow-hidden border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-blue)]">
              Services
            </p>
            <h2
              id="services-heading"
              className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-[-0.02em] leading-[1.12] text-[var(--text-main)]"
            >
              Practical SEO support built around business outcomes
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-sub)] leading-relaxed">
              Clear deliverables, transparent communication, and structured execution tailored for small businesses, growing brands, and agencies.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onEnquireClick("contact")}
            className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[var(--text-main)] hover:text-[var(--accent-blue)] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
          >
            Discuss a project
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Clean Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const iconColor =
              service.accent === "blue"
                ? "text-[var(--accent-blue)] bg-[var(--accent-blue-soft)]"
                : "text-[var(--accent-violet)] bg-[var(--accent-violet-soft)]";

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.04, ease: "easeOut" }}
                className={`surface-card p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-300 hover:bg-[var(--bg-card-hover)] hover:border-white/[0.14] ${
                  service.spanClass ?? "lg:col-span-6"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconColor}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-xl text-[var(--text-main)] tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-sub)]">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.06]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] mb-1">
                    Business Benefit
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-main)]/90">
                    {service.benefit}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
