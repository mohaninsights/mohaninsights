import { useMemo } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Info } from "lucide-react";
import { BRAND, type CaseStudyRecord } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { usePageContent, usePublicCms, useResolvedCmsImage } from "../lib/publicCms";
import { Breadcrumbs, ProjectFrame, Reveal } from "../components/agency/AgencyUI";
import { EditorialHeroBackdrop } from "../components/agency/EditorialHeroBackdrop";
import { CaseStudiesBannerVisual } from "../components/agency/BannerVisuals";
import CtaSection from "../components/agency/CtaSection";

interface CaseStudiesPageProps {
  slug?: string | null;
  onNavigate: (href: string) => void;
}

function CaseStudyDetail({
  study,
  allStudies,
  onNavigate,
}: {
  study: CaseStudyRecord;
  allStudies: CaseStudyRecord[];
  onNavigate: (href: string) => void;
}) {
  const index = allStudies.findIndex((c) => c.slug === study.slug);
  const nextStudy = allStudies[(index + 1) % allStudies.length];

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: study.title,
      description: study.summary,
      author: {
        "@type": "Organization",
        name: BRAND.name,
        url: BRAND.siteUrl,
      },
      mainEntityOfPage: `${BRAND.siteUrl}/case-studies/${study.slug}`,
    }),
    [study.slug, study.summary, study.title]
  );

  usePageSeo({
    title: `${study.client} — Case Study | MohanInsights`,
    description: study.summary,
    path: `/case-studies/${study.slug}`,
    jsonLd,
  });

  return (
    <div className="bg-[#F7F5F0]">
      {/* Alabaster Editorial Hero */}
      <section className="relative bg-[#F7F5F0] text-[#040A1C] pt-[72px] border-b border-[#CFCAC0] overflow-hidden">
        <EditorialHeroBackdrop watermark="RESULTS" indexLabel="CASE STUDY" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-8 py-9 sm:py-11 lg:py-6 lg:min-h-[clamp(440px,calc(100svh-72px),610px)] flex flex-col justify-center">
          <Breadcrumbs
            tone="light"
            onNavigate={onNavigate}
            items={[
              { label: "Home", href: "/" },
              { label: "Case Studies", href: "/case-studies" },
              { label: study.client },
            ]}
          />

          <div className="mt-5 lg:mt-4 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-4"
            >
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                <span aria-hidden="true" className="inline-block w-2 h-3.5 bg-[#0B28F5] -skew-x-[16deg]" />
                <span className="font-mono text-[#0B28F5] font-semibold uppercase tracking-[0.14em]">
                  {study.isIllustrative ? "Illustrative Framework" : "Documented Case Study"}
                </span>
                <span aria-hidden="true" className="text-[#B8B2A6]">
                  /
                </span>
                <span className="text-[#5D6475]">{study.industry}</span>
                {study.domain && (
                  <>
                    <span aria-hidden="true" className="text-[#B8B2A6]">
                      /
                    </span>
                    <span className="font-mono text-xs text-[#040A1C]">{study.domain}</span>
                  </>
                )}
              </div>

              <h1 className="font-editorial font-bold uppercase text-4xl sm:text-6xl leading-[0.94] text-[#040A1C] text-balance">
                {study.title}
              </h1>

              <p className="text-base sm:text-lg text-[#2F3748] leading-relaxed max-w-2xl">
                {study.summary}
              </p>

              <div className="pt-2">
                <a
                  href="/case-studies"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/case-studies");
                  }}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#040A1C] hover:text-[#0B28F5] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  All case studies
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative"
            >
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-2.5 -right-2.5 w-full h-full border border-[#0B28F5] bg-[#0B28F5]/[0.06]"
              />
              <div className="relative rounded-none overflow-hidden border border-[#CFCAC0] bg-[#EFECE5] shadow-[0_20px_48px_-26px_rgba(4,10,28,0.28)]">
                <ProjectFrame
                  src={study.heroImage}
                  alt={study.title}
                  isScreenshot={study.isScreenshot}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Metrics Band (White) */}
      {study.metrics && study.metrics.length > 0 && (
        <section className="bg-white text-[#040A1C] py-16 sm:py-20 border-b border-[#CFCAC0]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B28F5]">
                  Recorded Search Console Snapshot
                </p>
                <h2 className="font-editorial font-bold text-3xl sm:text-4xl uppercase tracking-[-0.01em]">
                  Before &amp; After Comparison
                </h2>
              </div>
              <p className="text-xs text-[#545D72] font-mono">
                Period: {study.metrics[0].period}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {study.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-none border border-[#CFCAC0] bg-[#F7F5F0] p-6 space-y-3"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#545D72]">
                    {metric.label}
                  </p>
                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span className="text-sm text-[#787F92] line-through decoration-[#CFCAC0]">
                      {metric.previous}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0B28F5] shrink-0" aria-hidden="true" />
                    <span className="font-editorial text-3xl sm:text-4xl font-bold text-[#040A1C]">
                      {metric.current}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {study.gscNote && (
              <p className="text-xs sm:text-sm text-[#353D52] leading-relaxed flex items-start gap-2.5 max-w-3xl">
                <Info className="w-4 h-4 text-[#0B28F5] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{study.gscNote}</span>
              </p>
            )}
          </div>
        </section>
      )}

      {/* Body Analysis (Alabaster) */}
      <section className="bg-[#F7F5F0] text-[#040A1C] py-20 sm:py-24 border-b border-[#CFCAC0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-8 space-y-12">
            <Reveal className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B28F5]">01 · Context</p>
              <h2 className="font-editorial font-bold text-3xl sm:text-4xl uppercase tracking-[-0.01em]">
                The Challenge
              </h2>
              <p className="text-base text-[#353D52] leading-relaxed">{study.challenge}</p>
            </Reveal>

            <Reveal className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B28F5]">02 · Approach</p>
              <h2 className="font-editorial font-bold text-3xl sm:text-4xl uppercase tracking-[-0.01em]">
                Strategy
              </h2>
              <p className="text-base text-[#353D52] leading-relaxed">{study.strategy}</p>
            </Reveal>

            <Reveal className="space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B28F5]">
                03 · Implementation
              </p>
              <h2 className="font-editorial font-bold text-3xl sm:text-4xl uppercase tracking-[-0.01em]">
                Execution Scope
              </h2>
              <ul className="space-y-3">
                {study.execution.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-base text-[#1C2438] leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 text-[#0B28F5] shrink-0 mt-1.5"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B28F5]">04 · Outcome</p>
              <h2 className="font-editorial font-bold text-3xl sm:text-4xl uppercase tracking-[-0.01em]">
                Results Summary
              </h2>
              <p className="text-base text-[#353D52] leading-relaxed">{study.resultsSummary}</p>
            </Reveal>

            {study.gscImage && (
              <Reveal className="space-y-4">
                <h3 className="font-editorial font-bold text-2xl uppercase text-[#040A1C]">
                  Google Search Console Reference Screenshot
                </h3>
                <div className="rounded-none overflow-hidden border border-[#CFCAC0] bg-white p-2">
                  <img
                    src={study.gscImage}
                    alt={`${study.client} Google Search Console comparison screenshot`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto rounded-none object-contain"
                  />
                </div>
              </Reveal>
            )}
          </div>

          {/* Sidebar Metadata */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-none border border-[#CFCAC0] bg-white p-6 space-y-5">
              {study.logoImage && (
                <div className="h-12 w-full max-w-[180px] flex items-center">
                  <img
                    src={study.logoImage}
                    alt={`${study.client} logo`}
                    referrerPolicy="no-referrer"
                    className="max-h-12 max-w-full object-contain object-left rounded-none"
                  />
                </div>
              )}

              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#545D72] mb-0.5">Client / Project</p>
                  <p className="font-semibold text-[#040A1C]">{study.client}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#545D72] mb-0.5">Engagement Type</p>
                  <p className="font-semibold text-[#040A1C]">{study.type}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#545D72] mb-0.5">Industry</p>
                  <p className="font-semibold text-[#040A1C]">{study.industry}</p>
                </div>
                {study.domain && (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#545D72] mb-0.5">Website</p>
                    {study.externalUrl ? (
                      <a
                        href={study.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[#0B28F5] hover:underline underline-offset-4"
                      >
                        {study.domain}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="font-mono text-xs text-[#0B28F5]">{study.domain}</p>
                    )}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#DFDAD0]">
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#545D72] mb-2">Tools Used</p>
                <p className="text-sm text-[#1C2438] leading-relaxed">
                  {study.tools.join(" · ")}
                </p>
              </div>
            </div>

            <div className="rounded-none border border-[#CFCAC0] bg-white p-6 space-y-3">
              <p className="font-editorial font-bold text-lg uppercase text-[#040A1C]">
                Scope &amp; Transparency Note
              </p>
              <p className="text-sm text-[#353D52] leading-relaxed">{study.teamScopeNote}</p>
              {study.missingDataNote && (
                <p className="text-xs text-[#545D72] leading-relaxed pt-2 border-t border-[#DFDAD0]">
                  {study.missingDataNote}
                </p>
              )}
            </div>

            <a
              href={`/case-studies/${nextStudy.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/case-studies/${nextStudy.slug}`);
              }}
              className="block rounded-none border border-[#030818] bg-[#030818] hover:bg-[#0B28F5] hover:border-[#0B28F5] text-white p-6 transition-colors group"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8CA8FF] group-hover:text-white/90 mb-1.5">
                Next Case Study
              </p>
              <p className="font-editorial font-bold text-2xl uppercase text-white">
                {nextStudy.client}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6D5FF] group-hover:text-white">
                Read Overview
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
          </aside>
        </div>
      </section>

      <CtaSection
        onNavigate={onNavigate}
        title="Want Similar Structure for Your Search Strategy?"
        subtitle="We Document Every Priority Clearly so Your Team Knows What Matters and How Progress is Tracked."
      />
    </div>
  );
}

export default function CaseStudiesPage({ slug, onNavigate }: CaseStudiesPageProps) {
  const { caseStudies } = usePublicCms();
  const pageContent = usePageContent("case-studies");
  const customHeroImg = useResolvedCmsImage(pageContent.heroImage, "");
  const heroLine1 = pageContent.heroLines[0] || "Real Challenges.";
  const heroLine2 = pageContent.heroLines[1] || "Meaningful Digital Impact.";
  const matched = slug ? caseStudies.find((c) => c.slug === slug) ?? null : null;

  usePageSeo({
    title: matched
      ? `${matched.client} — Case Study | MohanInsights`
      : pageContent.metaTitle || "Case Studies — MohanInsights Digital Growth Agency",
    description: matched
      ? matched.summary
      : pageContent.metaDescription ||
        "Verified Search Console snapshots and documented SEO frameworks from MohanInsights projects.",
    path: slug ? `/case-studies/${slug}` : "/case-studies",
  });

  if (matched) {
    return <CaseStudyDetail study={matched} allStudies={caseStudies} onNavigate={onNavigate} />;
  }

  return (
    <div className="bg-[#F7F5F0]">
      {/* Alabaster Header */}
      <section className="relative bg-[#F7F5F0] text-[#040A1C] pt-[72px] border-b border-[#CFCAC0] overflow-hidden">
        <EditorialHeroBackdrop watermark="RESULTS" indexLabel="02 / CASE STUDIES" />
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
                items={[{ label: "Home", href: "/" }, { label: "Case Studies" }]}
              />
              <div className="flex items-center gap-3 pt-0.5">
                <span aria-hidden="true" className="inline-block w-2 h-3.5 bg-[#0B28F5] -skew-x-[16deg]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B28F5]">
                  Case Studies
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
                  "Projects, Strategies and Real Execution Behind Measurable Digital Progress."}
              </p>
              <div className="pt-1">
                <a
                  href="#case-studies-list"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("case-studies-list")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] text-white font-sans font-semibold text-sm transition-all shadow-[5px_5px_0_#040A1C] hover:shadow-[2px_2px_0_#040A1C] hover:translate-x-[3px] hover:translate-y-[3px]"
                >
                  {pageContent.sections.heroButton || "View All Case Studies"}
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
                <CaseStudiesBannerVisual onNavigate={onNavigate} />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Listing */}
      <section
        id="case-studies-list"
        className="scroll-mt-20 bg-[#F7F5F0] text-[#040A1C] py-20 sm:py-24 border-b border-[#D5D0C6]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          {caseStudies.map((study, idx) => (
            <Reveal
              key={study.slug}
              delay={idx * 0.06}
              className="group rounded-none border-[1.5px] border-[#040A1C] bg-white overflow-hidden transition-all shadow-[5px_5px_0_rgba(4,10,28,0.08)] hover:shadow-[7px_7px_0_#0B28F5]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#040A1C] bg-[#EFECE5] flex items-center">
                  <ProjectFrame
                    src={study.heroImage}
                    alt={study.title}
                    isScreenshot={study.isScreenshot}
                  />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium">
                        <span className="inline-block bg-[#0B28F5] text-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                          {study.isIllustrative ? "Framework" : "Case Study"}
                        </span>
                        <span className="text-[#545D72] font-mono text-[11px] uppercase tracking-[0.1em]">
                          {study.industry}
                        </span>
                      </div>
                      <ArrowUpRight className="w-6 h-6 text-[#040A1C] group-hover:text-[#0B28F5] shrink-0 transition-colors" aria-hidden="true" />
                    </div>

                    <h2 className="font-editorial font-bold uppercase text-3xl sm:text-4xl leading-[0.98] text-[#040A1C]">
                      {study.title}
                    </h2>

                    <p className="text-sm sm:text-base text-[#2F3748] leading-relaxed">
                      {study.summary}
                    </p>

                    {study.metrics && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#CFCAC0]">
                        {study.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#545D72]">
                              {m.label}
                            </p>
                            <p className="font-editorial font-bold text-2xl sm:text-3xl text-[#0B28F5] tabular-nums mt-0.5">
                              {m.current}
                            </p>
                            <p className="text-[11px] text-[#545D72] tabular-nums">
                              From {m.previous}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="text-xs text-[#545D72]">
                      {study.tools.slice(0, 4).join(" · ")}
                    </span>
                    <a
                      href={`/case-studies/${study.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/case-studies/${study.slug}`);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-none bg-[#040A1C] hover:bg-[#0B28F5] text-white font-sans font-semibold text-sm transition-colors"
                    >
                      View Case Study
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaSection
        onNavigate={onNavigate}
        title={pageContent.sections.ctaTitle || undefined}
        subtitle={pageContent.sections.ctaSubtitle || undefined}
      />
    </div>
  );
}
