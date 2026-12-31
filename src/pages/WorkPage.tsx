import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { WorkItem } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { usePageContent, usePublicCms, useResolvedCmsImage } from "../lib/publicCms";
import { Breadcrumbs, ProjectFrame, Reveal } from "../components/agency/AgencyUI";
import { EditorialHeroBackdrop } from "../components/agency/EditorialHeroBackdrop";
import { WorkCollageVisual } from "../components/agency/BannerVisuals";
import CtaSection from "../components/agency/CtaSection";

interface WorkPageProps {
  onNavigate: (href: string) => void;
}

export default function WorkPage({ onNavigate }: WorkPageProps) {
  const [activeFilter, setActiveFilter] = useState<"All" | WorkItem["category"]>("All");
  const { workItems } = usePublicCms();
  const pageContent = usePageContent("work");
  const customHeroImg = useResolvedCmsImage(pageContent.heroImage, "");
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
    <div className="bg-[#F7F5F0]">
      {/* Alabaster Editorial Banner */}
      <section className="relative bg-[#F7F5F0] text-[#040A1C] pt-[72px] border-b border-[#CFCAC0] overflow-hidden">
        <EditorialHeroBackdrop watermark="ARCHIVE" indexLabel="03 / OUR WORK" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-8 py-9 sm:py-11 lg:py-6 lg:min-h-[clamp(440px,calc(100svh-72px),610px)] flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-4"
            >
              <Breadcrumbs
                tone="light"
                onNavigate={onNavigate}
                items={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
              />
              <div className="flex items-center gap-3 pt-0.5">
                <span aria-hidden="true" className="inline-block w-2 h-3.5 bg-[#0B28F5] -skew-x-[16deg]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B28F5]">
                  Our Work
                </span>
                <span aria-hidden="true" className="h-px w-10 bg-[#0B28F5]/45" />
              </div>
              <h1 className="font-editorial font-bold uppercase text-5xl sm:text-6xl leading-[0.93] text-[#040A1C]">
                {heroLine1}
                <br />
                {heroLine2}
              </h1>
              <p className="font-sans text-[15px] sm:text-base text-[#2F3748] leading-[1.6] max-w-md">
                {pageContent.heroSubtitle ||
                  "A Curated Collection of Digital Projects, Websites and Creative Solutions."}
              </p>
              <div className="pt-1">
                <a
                  href="#work-grid"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("work-grid")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] text-white font-sans font-semibold text-sm transition-all shadow-[5px_5px_0_#040A1C] hover:shadow-[2px_2px_0_#040A1C] hover:translate-x-[3px] hover:translate-y-[3px]"
                >
                  {pageContent.sections.heroButton || "View Portfolio"}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-7">
              {customHeroImg ? (
                <div className="relative border-[1.5px] border-[#040A1C] bg-[#EFECE5] aspect-[16/10] overflow-hidden shadow-[6px_6px_0_#0B28F5]">
                  <img
                    src={customHeroImg}
                    alt={`${heroLine1} ${heroLine2}`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              ) : (
                <WorkCollageVisual onNavigate={onNavigate} />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Work Grid */}
      <section
        id="work-grid"
        className="scroll-mt-20 bg-[#F7F5F0] text-[#040A1C] py-20 sm:py-24 border-b border-[#D5D0C6]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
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
                    className={`px-4 py-2 rounded-none text-xs uppercase tracking-[0.12em] font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#040A1C] text-white border border-[#040A1C]"
                        : "bg-white text-[#32394A] border border-[#CFCAC0] hover:border-[#0B28F5] hover:text-[#040A1C]"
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
                  className="group flex flex-col h-full rounded-none overflow-hidden border border-[#CFCAC0] bg-white hover:border-[#0B28F5] transition-colors"
                >
                  <div className="border-b border-[#DFDAD0]">
                    <ProjectFrame
                      src={item.image}
                      alt={item.title}
                      isScreenshot={item.isScreenshot}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-[#5D6475]">
                        <span className="text-[#0B28F5] font-semibold">{item.category}</span>
                        <span aria-hidden="true" className="opacity-40">
                          ·
                        </span>
                        <span>{item.client}</span>
                      </div>
                      <h2 className="font-editorial font-bold text-2xl text-[#040A1C] group-hover:text-[#0B28F5] transition-colors">
                        {item.title}
                      </h2>
                      <p className="text-sm text-[#32394A] leading-relaxed">{item.summary}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-[0.12em] text-[#040A1C] group-hover:text-[#0B28F5] transition-colors">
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
        title={pageContent.sections.ctaTitle || "Planning a Search or Website Project?"}
        subtitle={
          pageContent.sections.ctaSubtitle ||
          "Tell Us Where Your Digital Presence Stands Today and We'll Map a Practical Path Forward."
        }
      />
    </div>
  );
}
