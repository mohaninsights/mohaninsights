import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { WorkItem } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { usePageContent, usePublicCms } from "../lib/publicCms";
import { Breadcrumbs, ProjectFrame, Reveal } from "../components/agency/AgencyUI";
import { WorkCollageVisual } from "../components/agency/BannerVisuals";
import CtaSection from "../components/agency/CtaSection";

interface WorkPageProps {
  onNavigate: (href: string) => void;
}

export default function WorkPage({ onNavigate }: WorkPageProps) {
  const [activeFilter, setActiveFilter] = useState<"All" | WorkItem["category"]>("All");
  const { workItems } = usePublicCms();
  const pageContent = usePageContent("work");
  const heroLine1 = pageContent.heroLines[0] || "Creative Thinking.";
  const heroLine2 = pageContent.heroLines[1] || "Digital Experiences That Matter.";

  const availableCategories = useMemo(
    () => Array.from(new Set(workItems.map((item) => item.category))),
    [workItems]
  );
  const filters: Array<"All" | WorkItem["category"]> = ["All", ...availableCategories];

  usePageSeo({
    title: pageContent.metaTitle || "Our Work — MohanInsights Digital Growth Agency",
    description:
      pageContent.metaDescription ||
      "Selected SEO projects, Search Console case studies, audit methodologies, and search-ready web systems delivered by MohanInsights.",
    path: "/work",
  });

  const filtered =
    activeFilter === "All"
      ? workItems
      : workItems.filter((item) => item.category === activeFilter);

  return (
    <div className="bg-[#F6F8FC]">
      {/* Light Banner */}
      <section className="relative bg-gradient-to-br from-[#F4F6FC] via-[#EEF2FF] to-[#F8FAFF] text-[#0E1320] pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-[#DCE2EE] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-12 right-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(47,91,255,0.14)_0%,transparent_70%)] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <Breadcrumbs
                tone="light"
                onNavigate={onNavigate}
                items={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
              />
              <p className="text-xs sm:text-sm font-medium text-[#2F5BFF] pt-1">Our Work</p>
              <h1 className="font-display font-bold text-[2.1rem] sm:text-5xl tracking-[-0.025em] leading-[1.08] text-[#0E1320]">
                {heroLine1}
                <br />
                {heroLine2}
              </h1>
              <p className="font-sans text-[15px] sm:text-base text-[#4D5A72] leading-[1.6] max-w-md">
                {pageContent.heroSubtitle ||
                  "A curated collection of digital projects, websites and creative solutions."}
              </p>
              <div className="pt-2">
                <a
                  href="#work-grid"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("work-grid")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2F5BFF] hover:bg-[#1F44D6] text-white font-sans font-semibold text-sm transition-colors"
                >
                  View Portfolio
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <WorkCollageVisual onNavigate={onNavigate} />
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Work Grid (Light) */}
      <section
        id="work-grid"
        className="scroll-mt-20 bg-[#F6F8FC] text-[#0E1320] py-20 sm:py-24 border-b border-[#E1E6F0]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* Interactive Filter Controls — shown automatically once multiple categories exist */}
          {availableCategories.length > 1 && (
            <div className="flex flex-wrap items-center gap-2 mb-12" role="tablist" aria-label="Filter work by category">
              {filters.map((filter) => {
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
          )}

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
                  <div className="border-b border-[#E6EAF2]">
                    <ProjectFrame
                      src={item.image}
                      alt={item.title}
                      isScreenshot={item.isScreenshot}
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
