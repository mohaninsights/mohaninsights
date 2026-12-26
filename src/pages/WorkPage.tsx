import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { WORK_ITEMS, type WorkItem } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { Breadcrumbs, Reveal } from "../components/agency/AgencyUI";
import CtaSection from "../components/agency/CtaSection";

interface WorkPageProps {
  onNavigate: (href: string) => void;
}

const FILTERS: Array<"All" | WorkItem["category"]> = [
  "All",
  "Case Study",
  "SEO",
  "Audit Framework",
  "Web",
];

export default function WorkPage({ onNavigate }: WorkPageProps) {
  const [activeFilter, setActiveFilter] = useState<"All" | WorkItem["category"]>("All");

  usePageSeo({
    title: "Our Work — MohanInsights Digital Growth Agency",
    description:
      "Selected SEO projects, Search Console case studies, audit methodologies, and search-ready web systems delivered by MohanInsights.",
    path: "/work",
  });

  const filtered =
    activeFilter === "All"
      ? WORK_ITEMS
      : WORK_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div className="bg-[#05070D]">
      {/* Dark Intro */}
      <section className="relative bg-[#05070D] text-[#F5F7FF] pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-white/[0.06] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute top-0 right-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(108,78,255,0.16)_0%,transparent_70%)] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            tone="dark"
            onNavigate={onNavigate}
            items={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
          />
          <div className="mt-6 max-w-3xl space-y-5">
            <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#8CA8FF]">
              Portfolio · Selected Systems
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.06] text-white text-balance">
              Work Focused on Clarity, Structure &amp; Search Visibility
            </h1>
            <p className="text-base sm:text-lg text-[#B5C1DA] leading-relaxed max-w-2xl">
              Explore documented SEO projects, reusable audit frameworks, and search-ready web
              architecture built to serve growing brands.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Work Grid (Light) */}
      <section className="bg-[#F6F8FC] text-[#0E1320] py-20 sm:py-28 border-b border-[#E1E6F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 mb-12" role="tablist" aria-label="Filter work by category">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#0E1320] text-white"
                      : "bg-white text-[#4D5A72] border border-[#DCE2EE] hover:border-[#2F5BFF]/50 hover:text-[#0E1320]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.href);
                  }}
                  className="group flex flex-col h-full rounded-2xl overflow-hidden border border-[#DCE2EE] bg-white hover:border-[#2F5BFF]/50 transition-colors shadow-[0_14px_38px_-28px_rgba(14,19,32,0.2)]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#0A0F1D]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-[#5A6780]">
                        <span className="text-[#2F5BFF] font-medium">{item.category}</span>
                        <span aria-hidden="true" className="opacity-40">
                          ·
                        </span>
                        <span>{item.client}</span>
                      </div>
                      <h2 className="font-display font-bold text-xl text-[#0E1320] group-hover:text-[#2F5BFF] transition-colors">
                        {item.title}
                      </h2>
                      <p className="text-sm text-[#4D5A72] leading-relaxed">{item.summary}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#0E1320] group-hover:text-[#2F5BFF] transition-colors">
                      Explore details
                      <ArrowUpRight
                        className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        onNavigate={onNavigate}
        title="Planning a Search or Website Project?"
        subtitle="Tell us where your digital presence stands today and we'll map a practical path forward."
      />
    </div>
  );
}
