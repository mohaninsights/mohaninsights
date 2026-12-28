import { useMemo } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Info } from "lucide-react";
import { BRAND, type CaseStudyRecord } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { usePageContent, usePublicCms } from "../lib/publicCms";
import { Breadcrumbs, ProjectFrame, Reveal } from "../components/agency/AgencyUI";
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
    <div className="bg-[#05070D]">
      {/* Dark Hero */}
      <section className="relative bg-[#05070D] text-[#F5F7FF] pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-white/[0.06] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/3 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(108,78,255,0.16)_0%,transparent_70%)] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            tone="dark"
            onNavigate={onNavigate}
            items={[
              { label: "Home", href: "/" },
              { label: "Case Studies", href: "/case-studies" },
              { label: study.client },
            ]}
          />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#9BA8C4]">
                <span className="text-[#8CA8FF] font-medium">
                  {study.isIllustrative ? "Illustrative Framework" : "Documented Case Study"}
                </span>
                <span aria-hidden="true" className="opacity-40">
                  ·
                </span>
                <span>{study.industry}</span>
                {study.domain && (
                  <>
                    <span aria-hidden="true" className="opacity-40">
                      ·
                    </span>
                    <span className="font-mono text-xs text-[#C4CFE6]">{study.domain}</span>
                  </>
                )}
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-white text-balance">
                {study.title}
              </h1>

              <p className="text-base sm:text-lg text-[#B8C4DE] leading-relaxed max-w-2xl">
                {study.summary}
              </p>

              <div className="pt-2">
                <a
                  href="/case-studies"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/case-studies");
                  }}
                  className="inline-flex items-center gap-2 text-sm text-[#9BA8C4] hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  All case studies
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/[0.12] bg-[#F4F6FA] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]">
                <ProjectFrame
                  src={study.heroImage}
                  alt={study.title}
                  isScreenshot={study.isScreenshot}
                  tone="dark"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Band (Light) */}
      {study.metrics && study.metrics.length > 0 && (
        <section className="bg-white text-[#0E1320] py-16 sm:py-20 border-b border-[#E1E6F0]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#2F5BFF]">
                  Recorded Search Console Snapshot
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em]">
                  Before &amp; After Comparison
                </h2>
              </div>
              <p className="text-xs text-[#64728A] font-mono">
                Period: {study.metrics[0].period}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {study.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-[#E1E6F0] bg-[#F6F8FC] p-6 space-y-3"
                >
                  <p className="text-xs font-medium text-[#5A6780]">{metric.label}</p>
                  <div className="flex items-baseline gap-2 font-display tabular-nums">
                    <span className="text-sm text-[#64728A] line-through decoration-[#B7C2D6]">
                      {metric.previous}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#2F5BFF] shrink-0" aria-hidden="true" />
                    <span className="text-2xl sm:text-3xl font-bold text-[#0E1320]">
                      {metric.current}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {study.gscNote && (
              <p className="text-xs sm:text-sm text-[#5A6780] leading-relaxed flex items-start gap-2.5 max-w-3xl">
                <Info className="w-4 h-4 text-[#2F5BFF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{study.gscNote}</span>
              </p>
            )}
          </div>
        </section>
      )}

      {/* Body Analysis (Light off-white) */}
      <section className="bg-[#F6F8FC] text-[#0E1320] py-20 sm:py-24 border-b border-[#E1E6F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-8 space-y-12">
            <Reveal className="space-y-3">
              <p className="text-xs font-medium tracking-[0.06em] text-[#2F5BFF]">01 · Context</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em]">
                The Challenge
              </h2>
              <p className="text-base text-[#3F4C63] leading-relaxed">{study.challenge}</p>
            </Reveal>

            <Reveal className="space-y-3">
              <p className="text-xs font-medium tracking-[0.06em] text-[#2F5BFF]">02 · Approach</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em]">
                Strategy
              </h2>
              <p className="text-base text-[#3F4C63] leading-relaxed">{study.strategy}</p>
            </Reveal>

            <Reveal className="space-y-4">
              <p className="text-xs font-medium tracking-[0.06em] text-[#2F5BFF]">
                03 · Implementation
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em]">
                Execution Scope
              </h2>
              <ul className="space-y-3">
                {study.execution.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-base text-[#2D384D] leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 text-[#2F5BFF] shrink-0 mt-1.5"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="space-y-3">
              <p className="text-xs font-medium tracking-[0.06em] text-[#2F5BFF]">04 · Outcome</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em]">
                Results Summary
              </h2>
              <p className="text-base text-[#3F4C63] leading-relaxed">{study.resultsSummary}</p>
            </Reveal>

            {study.gscImage && (
              <Reveal className="space-y-4">
                <h3 className="font-display font-semibold text-lg text-[#0E1320]">
                  Google Search Console Reference Screenshot
                </h3>
                <div className="rounded-2xl overflow-hidden border border-[#DCE2EE] bg-white p-2 shadow-[0_18px_40px_-28px_rgba(14,19,32,0.2)]">
                  <img
                    src={study.gscImage}
                    alt={`${study.client} Google Search Console comparison screenshot`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto rounded-xl object-contain"
                  />
                </div>
              </Reveal>
            )}
          </div>

          {/* Sidebar Metadata */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[#E1E6F0] bg-white p-6 space-y-5">
              {study.logoImage && (
                <div className="h-12 w-full max-w-[180px] flex items-center">
                  <img
                    src={study.logoImage}
                    alt={`${study.client} logo`}
                    referrerPolicy="no-referrer"
                    className="max-h-12 max-w-full object-contain object-left rounded-md"
                  />
                </div>
              )}

              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-xs text-[#64728A] mb-0.5">Client / Project</p>
                  <p className="font-medium text-[#0E1320]">{study.client}</p>
                </div>
                <div>
                  <p className="text-xs text-[#64728A] mb-0.5">Engagement Type</p>
                  <p className="font-medium text-[#0E1320]">{study.type}</p>
                </div>
                <div>
                  <p className="text-xs text-[#64728A] mb-0.5">Industry</p>
                  <p className="font-medium text-[#0E1320]">{study.industry}</p>
                </div>
                {study.domain && (
                  <div>
                    <p className="text-xs text-[#64728A] mb-0.5">Website</p>
                    {study.externalUrl ? (
                      <a
                        href={study.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[#2F5BFF] hover:underline underline-offset-4"
                      >
                        {study.domain}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="font-mono text-xs text-[#2F5BFF]">{study.domain}</p>
                    )}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#E6EAF2]">
                <p className="text-xs text-[#64728A] mb-2">Tools Used</p>
                <p className="text-sm text-[#2D384D] leading-relaxed">
                  {study.tools.join(" · ")}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E1E6F0] bg-white p-6 space-y-3">
              <p className="font-display font-semibold text-sm text-[#0E1320]">
                Scope &amp; Transparency Note
              </p>
              <p className="text-sm text-[#4D5A72] leading-relaxed">{study.teamScopeNote}</p>
              {study.missingDataNote && (
                <p className="text-xs text-[#64728A] leading-relaxed pt-2 border-t border-[#EEF1F7]">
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
              className="block rounded-2xl border border-[#DCE2EE] bg-[#0B1020] text-[#F5F7FF] p-6 hover:border-[#2F5BFF]/60 transition-colors group"
            >
              <p className="text-xs text-[#8CA8FF] mb-1.5">Next Case Study</p>
              <p className="font-display font-semibold text-base text-white group-hover:text-[#B8CBFF] transition-colors">
                {nextStudy.client}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#9BA8C4] group-hover:text-white">
                Read overview
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
          </aside>
        </div>
      </section>

      <CtaSection
        onNavigate={onNavigate}
        title="Want Similar Structure for Your Search Strategy?"
        subtitle="We document every priority clearly so your team knows what matters and how progress is tracked."
      />
    </div>
  );
}

export default function CaseStudiesPage({ slug, onNavigate }: CaseStudiesPageProps) {
  const { caseStudies } = usePublicCms();
  const pageContent = usePageContent("case-studies");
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
    <div className="bg-[#05070D]">
      {/* Dark Header */}
      <section className="relative bg-[#05070D] text-[#F5F7FF] pt-28 pb-16 sm:pt-36 sm:pb-22 border-b border-white/[0.06] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_76%_50%,rgba(47,91,255,0.2),rgba(108,78,255,0.08)_55%,transparent_80%)] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <Breadcrumbs
                tone="dark"
                onNavigate={onNavigate}
                items={[{ label: "Home", href: "/" }, { label: "Case Studies" }]}
              />
              <p className="text-xs sm:text-sm font-medium text-[#8CA8FF] pt-1">Case Studies</p>
              <h1 className="font-display font-bold text-[2.1rem] sm:text-5xl tracking-[-0.025em] leading-[1.08] text-white">
                {heroLine1}
                <br />
                {heroLine2}
              </h1>
              <p className="font-sans text-[15px] sm:text-base text-[#B5C1DA] leading-[1.6] max-w-md">
                {pageContent.heroSubtitle ||
                  "Projects, strategies and real execution behind measurable digital progress."}
              </p>
              <div className="pt-2">
                <a
                  href="#case-studies-list"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("case-studies-list")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2F5BFF] hover:bg-[#4970FF] text-white font-sans font-semibold text-sm transition-colors"
                >
                  View All Case Studies
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <CaseStudiesBannerVisual onNavigate={onNavigate} />
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Listing (Light) */}
      <section
        id="case-studies-list"
        className="scroll-mt-20 bg-[#F6F8FC] text-[#0E1320] py-20 sm:py-28 border-b border-[#E1E6F0]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          {caseStudies.map((study, idx) => (
            <Reveal
              key={study.slug}
              delay={idx * 0.06}
              className="rounded-3xl border border-[#DCE2EE] bg-white overflow-hidden shadow-[0_20px_50px_-34px_rgba(14,19,32,0.22)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#E6EAF2] bg-[#F4F6FA]">
                  <ProjectFrame
                    src={study.heroImage}
                    alt={study.title}
                    isScreenshot={study.isScreenshot}
                  />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium">
                      <span className="text-[#2F5BFF]">
                        {study.isIllustrative ? "Illustrative Framework" : "Documented Project"}
                      </span>
                      <span aria-hidden="true" className="text-[#CBD3E1]">
                        ·
                      </span>
                      <span className="text-[#5A6780]">{study.industry}</span>
                    </div>

                    <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#0E1320]">
                      {study.title}
                    </h2>

                    <p className="text-sm sm:text-base text-[#4D5A72] leading-relaxed">
                      {study.summary}
                    </p>

                    {study.metrics && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-[#E6EAF2]">
                        {study.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="text-[11px] text-[#64728A]">{m.label}</p>
                            <p className="font-display font-bold text-lg text-[#0E1320] tabular-nums mt-0.5">
                              {m.current}
                            </p>
                            <p className="text-[11px] text-[#64728A] tabular-nums">
                              from {m.previous}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="text-xs text-[#64728A]">
                      {study.tools.slice(0, 4).join(" · ")}
                    </span>
                    <a
                      href={`/case-studies/${study.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/case-studies/${study.slug}`);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0E1320] hover:bg-[#2F5BFF] text-white font-display font-semibold text-sm transition-colors"
                    >
                      View Case Study
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaSection onNavigate={onNavigate} />
    </div>
  );
}
