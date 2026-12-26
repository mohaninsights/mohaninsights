import { motion } from "motion/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";

// @ts-ignore
import technicalSeoImg from "../assets/images/service_technical_seo_1798270520445.jpg";
// @ts-ignore
import onPageSeoImg from "../assets/images/service_onpage_seo_1798270521156.jpg";
// @ts-ignore
import keywordResearchImg from "../assets/images/service_keyword_research_1798270521734.jpg";
// @ts-ignore
import localSeoImg from "../assets/images/service_local_seo_1798270522303.jpg";
// @ts-ignore
import contentOptimizationImg from "../assets/images/service_content_optimization_1798270523565.jpg";
// @ts-ignore
import seoAuditImg from "../assets/images/service_seo_audit_1798270524059.jpg";

interface ServicesProps {
  onEnquireClick: (id: string) => void;
}

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  benefit: string;
  image: string;
  imageAlt: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: "technical-seo",
    title: "Technical SEO",
    description:
      "Site crawlability audits, indexation checks, XML sitemaps, robots.txt hygiene, Core Web Vitals reviews, and structured schema markup.",
    benefit:
      "Helps search engines reliably crawl, understand, and index your most important pages without technical barriers.",
    image: technicalSeoImg,
    imageAlt: "3D isometric illustration of connected server architecture representing Technical SEO",
  },
  {
    id: "on-page-seo",
    title: "On-Page SEO",
    description:
      "Strategic optimization of title tags, meta descriptions, heading hierarchy, URL structures, image alt attributes, and internal linking.",
    benefit:
      "Clarifies page relevance for target queries and improves click-through clarity in search results.",
    image: onPageSeoImg,
    imageAlt: "3D isometric illustration of layered webpage layout representing On-Page SEO",
  },
  {
    id: "keyword-research",
    title: "Keyword Research",
    description:
      "Search demand analysis, competitor gap research, search intent mapping, and practical keyword clusters tied to each landing page.",
    benefit:
      "Focuses your pages on the actual terms customers use across UK, USA, UAE, Canada, and global markets.",
    image: keywordResearchImg,
    imageAlt: "3D isometric illustration of search cluster nodes and data bars representing Keyword Research",
  },
  {
    id: "local-seo",
    title: "Local SEO",
    description:
      "Google Business Profile optimization, NAP consistency checks, citation building, and location-focused landing page improvements.",
    benefit:
      "Improves local map pack and regional visibility so nearby buyers can find and contact your business faster.",
    image: localSeoImg,
    imageAlt: "3D isometric illustration of extruded map grid and location pin representing Local SEO",
  },
  {
    id: "content-optimization",
    title: "Content Optimisation",
    description:
      "Refreshing existing service pages and articles for clearer heading structure, semantic coverage, readability, and stronger internal paths.",
    benefit:
      "Builds more organic visibility and enquiry potential from pages you already have published.",
    image: contentOptimizationImg,
    imageAlt: "3D isometric illustration of layered editorial documents and semantic links representing Content Optimisation",
  },
  {
    id: "seo-audit",
    title: "SEO Audit",
    description:
      "Structured website diagnostics covering technical issues, on-page gaps, broken links, and a prioritised action sheet.",
    benefit:
      "Gives your team a plain-English roadmap showing exactly what to fix first for the strongest search foundation.",
    image: seoAuditImg,
    imageAlt: "3D isometric illustration of diagnostic tablet with rings and indicators representing SEO Audit",
  },
];

export default function Services({ onEnquireClick }: ServicesProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 sm:py-24 lg:py-28 relative overflow-hidden border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[50rem] h-[28rem] rounded-full bg-[var(--accent-blue)]/[0.05] blur-[150px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="kicker-rule font-mono text-xs uppercase tracking-[0.18em] text-[#9EB8FF]">
              <span>My Services</span>
            </p>
            <h2
              id="services-heading"
              className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-[-0.02em] leading-[1.12] text-[var(--text-main)] text-balance"
            >
              Practical SEO support built around business outcomes
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-sub)] leading-relaxed">
              Clear deliverables, transparent communication, and structured execution tailored for growing brands and digital agencies.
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

        {/* 6-Card Custom 3D Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.04, ease: "easeOut" }}
              className="group rounded-2xl overflow-hidden bg-gradient-to-b from-[#101629]/80 to-[#0A0E1A]/95 border border-[#6E91FF]/16 hover:border-[#5D8EFF]/55 transition-all duration-300 flex flex-col hover:-translate-y-1 shadow-[0_14px_40px_rgba(0,0,0,0.38)] hover:shadow-[0_22px_54px_rgba(61,107,255,0.2)]"
            >
              {/* Custom 3D Visual Stage */}
              <div className="relative aspect-[4/3] w-full bg-[#080B14] overflow-hidden border-b border-[#6E91FF]/12">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0C101D] to-transparent pointer-events-none"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display font-semibold text-xl text-[var(--text-main)] tracking-tight group-hover:text-white transition-colors">
                      {service.title}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--text-sub)]">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7DA4FF] mb-1">
                      Business Benefit
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--text-main)]/90">
                      {service.benefit}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onEnquireClick("contact")}
                    aria-label={`Enquire about ${service.title}`}
                    className="w-9 h-9 rounded-full border border-[#6E91FF]/35 bg-[#3D6BFF]/10 text-[#9EB8FF] group-hover:bg-[var(--accent-blue)] group-hover:border-[var(--accent-blue)] group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
