import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Maximize2,
  X,
  ClipboardList,
  LineChart,
  Search,
  Wrench,
  AlertCircle,
  FileText,
  Users,
  BookOpen,
} from "lucide-react";

// @ts-ignore
import websitePreviewImg from "../assets/images/seo_case_study_website_preview_1783138866610.jpg";
// @ts-ignore
import acharyaGscImg from "../assets/images/regenerated_image_1783338179964.png";
// @ts-ignore
import hanishGscImg from "../assets/images/regenerated_image_1783322894982.png";
// @ts-ignore
import acharyaGaneshLogo from "../assets/images/acharya_ganesh_logo_1783166489996.jpg";
// @ts-ignore
import hanishBaggaLogo from "../assets/images/regenerated_image_1783337685641.png";
// @ts-ignore
import hanishBaggaWebPreviewImg from "../assets/images/hanish_web_preview_real_1783315371253.jpg";

interface GscMetric {
  label: string;
  current: string;
  previous: string;
  period: string;
  currentRatio: number; // relative bar width 0-100
  previousRatio: number; // relative bar width 0-100
}

interface CaseStudyProject {
  id: "acharya" | "hanish" | "sample";
  tabLabel: string;
  eyebrow: string;
  title: string;
  domain?: string;
  websiteType: string;
  industry: string;
  isSample?: boolean;
  logo?: string;
  overview: string;
  challenges: string;
  myResponsibilities: string[];
  teamScopeNote: string;
  keywordAnalysis: string;
  onPageWork: string;
  technicalObservations: string;
  contentOptimisation: string;
  tools: string[];
  websitePreview?: string;
  gscImage?: string;
  gscNote?: string;
  gscMetrics?: GscMetric[];
  learningsOutcomes: string;
  missingDataNote?: string;
  sampleRows?: {
    phase: string;
    checkArea: string;
    typicalIssue: string;
    priorityAction: string;
  }[];
}

const PROJECTS: CaseStudyProject[] = [
  {
    id: "acharya",
    tabLabel: "Acharya Ganesh",
    eyebrow: "Featured Client Project · Verified Search Console Snapshot",
    title: "Acharya Ganesh",
    domain: "acharyaganesh.com",
    websiteType: "Service, consultation & course platform",
    industry: "Astrology, Vastu & spiritual education",
    logo: acharyaGaneshLogo,
    overview:
      "Ongoing SEO execution supporting technical crawl health, search-intent page alignment, internal linking, and structured performance tracking inside Google Search Console.",
    challenges:
      "Inconsistent keyword visibility and low initial click volume across key consultation and course pages limited how easily prospective visitors found the website through organic search.",
    myResponsibilities: [
      "Keyword research, search intent mapping, and competitor benchmarking",
      "On-page metadata updates (titles, meta descriptions, heading hierarchy, image alt text)",
      "Content optimisation recommendations and internal linking between related pages",
      "Technical SEO audit checks (crawl errors, broken links, XML sitemap, robots.txt)",
      "Off-page citation/backlink activities and ongoing Search Console & GA4 monitoring",
    ],
    teamScopeNote:
      "Server-level fixes, theme code changes, and final design/development deployments were handled by the development team, while copy publishing and branding were coordinated across the wider marketing team.",
    keywordAnalysis:
      "Reviewed query impressions and CTR patterns in Google Search Console, mapped core service and course topics to dedicated URLs, and benchmarked competing pages to identify topic gaps.",
    onPageWork:
      "Refined title tags, meta descriptions, H1-H3 heading structure, image alt attributes, and contextual internal links to clarify page relevance for search engines and users.",
    technicalObservations:
      "Conducted recurring technical audits reviewing crawl errors, broken links, sitemap/robots.txt configuration, structured schema checks, and Core Web Vitals signals reported in Search Console and PageSpeed Insights.",
    contentOptimisation:
      "Improved topical clarity and readability across existing landing and informational pages so visitors found clearer answers and natural internal navigation paths.",
    tools: [
      "Google Search Console",
      "Google Analytics 4",
      "Screaming Frog",
      "Ahrefs",
      "Semrush",
      "WordPress",
      "Rank Math",
      "PageSpeed Insights",
    ],
    websitePreview: websitePreviewImg,
    gscImage: acharyaGscImg,
    gscNote:
      "Numbers below are transcribed directly from the provided Google Search Console comparison screenshot (Last 6 months vs. Previous 6 months). No traffic, click, or ranking figures have been invented.",
    gscMetrics: [
      { label: "Total clicks", current: "180K", previous: "47.9K", period: "6 mo vs prev", currentRatio: 100, previousRatio: 27 },
      { label: "Total impressions", current: "11.2M", previous: "3.63M", period: "6 mo vs prev", currentRatio: 100, previousRatio: 32 },
      { label: "Average CTR", current: "1.3%", previous: "1.2%", period: "6 mo vs prev", currentRatio: 100, previousRatio: 92 },
      { label: "Average position", current: "15.3", previous: "15.4", period: "6 mo vs prev", currentRatio: 98, previousRatio: 97 },
    ],
    learningsOutcomes:
      "The compared 6-month Search Console snapshot shows organic clicks moving from 47.9K to 180K and impressions from 3.63M to 11.2M while holding average position steady near 15.3. Consistent foundational hygiene and ongoing monitoring mattered more than one-off tweaks.",
    missingDataNote:
      "Note: Query-level ranking sheets, conversion/revenue figures, and exact developer deployment dates are not included in this public portfolio. They can be discussed where permitted on a call.",
  },
  {
    id: "hanish",
    tabLabel: "Hanish Bagga",
    eyebrow: "Client Project · Verified Search Console Snapshot",
    title: "Hanish Bagga",
    domain: "hanishbagga.com",
    websiteType: "Personal brand & advisory website",
    industry: "Astrology & Vastu consultancy",
    logo: hanishBaggaLogo,
    overview:
      "Early-stage organic search visibility work for a personal brand site, focused on structured metadata, content alignment, and establishing Search Console tracking from zero prior baseline.",
    challenges:
      "Limited historical search visibility and competitive industry keywords meant the website started without an established organic footprint in the previous year period.",
    myResponsibilities: [
      "Niche keyword discovery and competitor gap analysis",
      "On-page metadata and heading structure updates",
      "Internal linking and semantic content refinement",
      "Technical audit checks and structured schema review",
      "Tracking early clicks, impressions, CTR, and position in Search Console",
    ],
    teamScopeNote:
      "Website design, hosting, and developer-level technical changes were handled outside SEO scope. My contribution focused on research, on-page/content optimisation, and Search Console tracking.",
    keywordAnalysis:
      "Researched relevant advisory search terms, reviewed competing personal brand pages, and tracked newly emerging queries appearing inside Google Search Console.",
    onPageWork:
      "Restructured page titles, meta descriptions, headings, and internal anchor text to clearly associate key pages with relevant advisory queries.",
    technicalObservations:
      "Reviewed indexation status, schema basics, crawlability, and page speed diagnostics to ensure newly targeted pages could be discovered reliably.",
    contentOptimisation:
      "Refined existing landing page copy for clearer structure and intent alignment across priority search topics.",
    tools: [
      "Google Search Console",
      "Google Analytics 4",
      "Semrush",
      "Ahrefs",
      "PageSpeed Insights",
      "WordPress",
    ],
    websitePreview: hanishBaggaWebPreviewImg,
    gscImage: hanishGscImg,
    gscNote:
      "Numbers below are transcribed directly from the provided Google Search Console comparison screenshot (Last 3 months vs. Same period last year).",
    gscMetrics: [
      { label: "Total clicks", current: "1.67K", previous: "0", period: "3 mo vs YoY", currentRatio: 100, previousRatio: 0 },
      { label: "Total impressions", current: "42.8K", previous: "0", period: "3 mo vs YoY", currentRatio: 100, previousRatio: 0 },
      { label: "Average CTR", current: "3.9%", previous: "0%", period: "3 mo vs YoY", currentRatio: 100, previousRatio: 0 },
      { label: "Average position", current: "10.1", previous: "0", period: "3 mo vs YoY", currentRatio: 100, previousRatio: 0 },
    ],
    learningsOutcomes:
      "The snapshot captures early organic traction establishing a measurable baseline (1.67K clicks, 42.8K impressions, 3.9% CTR) against zero in the prior year period.",
    missingDataNote:
      "Detailed keyword-level ranking logs and conversion data are not included here because client-level sheets remain private.",
  },
  {
    id: "sample",
    tabLabel: "Sample Audit",
    eyebrow: "Sample Audit Framework · Illustrative Only",
    title: "Website SEO Audit Walkthrough",
    websiteType: "Audit framework for SMB & agency websites",
    industry: "Adaptable for UK, USA, UAE & Canada markets",
    isSample: true,
    overview:
      "Because private client audit files cannot always be published, this clearly labelled sample demonstrates the structure I deliver during a new project onboarding audit.",
    challenges:
      "Many small business websites have unindexed service pages, vague or duplicate title tags, weak internal linking, or unclear regional targeting.",
    myResponsibilities: [
      "Full site crawl and status-code/canonical inspection",
      "Metadata, heading hierarchy, and keyword-to-URL mapping review",
      "Internal link evaluation pointing authority to commercial pages",
      "Local SEO alignment check (Google Business Profile & NAP consistency)",
      "Prioritised plain-English spreadsheet with clear next steps",
    ],
    teamScopeNote:
      "I handle the audit, recommendations, and on-page CMS updates. Code-level server or theme fixes are documented clearly for your developer.",
    keywordAnalysis:
      "Groups queries by commercial, local, and informational intent so each target page owns one clear topic without competing with similar URLs.",
    onPageWork:
      "Flags duplicate titles, missing meta descriptions, unclear H1 tags, and missing image alt attributes with drafted replacement suggestions.",
    technicalObservations:
      "Inspects 404 errors, redirect chains, canonical tags, XML sitemap hygiene, robots.txt directives, and Core Web Vitals field/lab diagnostics.",
    contentOptimisation:
      "Highlights thin or outdated pages that can be refreshed for clarity, helpful depth, and stronger internal pathways.",
    tools: [
      "Screaming Frog",
      "Google Search Console",
      "Google Analytics 4",
      "PageSpeed Insights",
      "Ahrefs / Semrush",
    ],
    learningsOutcomes:
      "This tab is strictly an illustrative methodology walkthrough — no client performance numbers are implied or fabricated.",
    sampleRows: [
      {
        phase: "01 · Crawl",
        checkArea: "Indexation & status codes",
        typicalIssue: "Important pages blocked by noindex, redirect chains, or missing from sitemap",
        priorityAction: "Fix status codes, clean sitemap URLs, and validate canonical tags",
      },
      {
        phase: "02 · On-Page",
        checkArea: "Titles, headings & intent",
        typicalIssue: "Generic or duplicate titles that do not match buyer search phrasing",
        priorityAction: "Rewrite titles and H1s around clear service and regional intent",
      },
      {
        phase: "03 · Content",
        checkArea: "Page depth & internal links",
        typicalIssue: "Service pages orphaned without links from relevant guides or hubs",
        priorityAction: "Expand helpful sections and add contextual internal links",
      },
      {
        phase: "04 · Tracking",
        checkArea: "Measurement & reporting",
        typicalIssue: "Missing Search Console verification or unclear monthly KPI tracking",
        priorityAction: "Monitor clicks, impressions, CTR, and priority queries monthly",
      },
    ],
  },
];

export default function CaseStudy() {
  const [activeTab, setActiveTab] = useState<"acharya" | "hanish" | "sample">("acharya");
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string; caption: string } | null>(null);
  const [fullStudyOpen, setFullStudyOpen] = useState(false);

  const project = PROJECTS.find((p) => p.id === activeTab) || PROJECTS[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxImage(null);
        setFullStudyOpen(false);
      }
    };
    if (lightboxImage || fullStudyOpen) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxImage, fullStudyOpen]);

  return (
    <section
      id="case-study"
      aria-labelledby="case-study-heading"
      className="py-20 sm:py-24 lg:py-28 relative overflow-hidden border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-32 w-[36rem] h-[36rem] rounded-full bg-[var(--accent-blue)]/[0.07] blur-[150px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading + Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="kicker-rule font-mono text-xs uppercase tracking-[0.18em] text-[#9EB8FF]">
              <span>Case Studies</span>
            </p>
            <h2
              id="case-study-heading"
              className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-[-0.02em] leading-[1.12] text-[var(--text-main)]"
            >
              Verified Search Console evidence &amp; transparent SEO work
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-sub)] leading-relaxed">
              Explore real Search Console snapshots, clear scope ownership, and an illustrative audit walkthrough.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Case study projects"
            className="inline-flex flex-wrap sm:flex-nowrap p-1 rounded-xl bg-[var(--bg-card)] border border-white/[0.08] self-start lg:self-auto"
          >
            {PROJECTS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${item.id}`}
                  id={`tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative px-4 py-2.5 rounded-lg text-xs sm:text-sm font-display font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCaseStudyTab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--accent-blue)]"
                    />
                  )}
                  <span className="relative z-10">{item.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Project Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            role="tabpanel"
            id={`panel-${project.id}`}
            aria-labelledby={`tab-${project.id}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="space-y-6"
          >
            {/* Header Overview Card */}
            <div className="surface-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row sm:items-start gap-5 max-w-3xl">
                {project.logo ? (
                  <div
                    className={`w-16 h-16 rounded-2xl overflow-hidden border border-white/10 shrink-0 p-1 ${
                      project.id === "hanish" ? "bg-white" : "bg-[#0d1017]"
                    }`}
                  >
                    <img
                      src={project.logo}
                      alt={`${project.title} brand logo`}
                      className="w-full h-full object-contain"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-[var(--accent-violet-soft)] text-[var(--accent-violet)] flex items-center justify-center shrink-0">
                    <ClipboardList className="w-7 h-7" aria-hidden="true" />
                  </div>
                )}

                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    {project.eyebrow}
                  </p>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-main)] tracking-tight">
                      {project.title}
                    </h3>
                    {project.domain && (
                      <a
                        href={`https://www.${project.domain}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-blue)] hover:underline"
                      >
                        {project.domain}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm sm:text-base text-[var(--text-sub)] leading-relaxed">
                    {project.overview}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4 shrink-0 border-t lg:border-t-0 lg:border-l border-white/[0.08] pt-4 lg:pt-0 lg:pl-8">
                <div className="lg:text-right text-xs space-y-1.5">
                  <div>
                    <span className="font-mono uppercase tracking-[0.12em] text-[var(--text-muted)]">Industry: </span>
                    <span className="text-[var(--text-main)] font-medium">{project.industry}</span>
                  </div>
                  <div>
                    <span className="font-mono uppercase tracking-[0.12em] text-[var(--text-muted)]">Site: </span>
                    <span className="text-[var(--text-main)] font-medium">{project.websiteType}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setFullStudyOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#3664FF] to-[#5F6BFF] hover:brightness-110 text-white font-display font-semibold text-xs sm:text-sm transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-[0_8px_28px_rgba(61,107,255,0.38)]"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  View Full Case Study
                </button>
              </div>
            </div>

            {/* Client Evidence Row OR Sample Audit Matrix */}
            {!project.isSample ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left: Large GSC Dashboard Preview + Verified Before/After Comparison Bars */}
                <div className="lg:col-span-7 relative rounded-2xl border border-[#5D8EFF]/28 bg-gradient-to-br from-[#0F1833]/90 via-[#0B1020]/95 to-[#12102C]/90 p-5 sm:p-6 flex flex-col gap-5 shadow-[0_24px_64px_rgba(0,0,0,0.5),0_0_42px_rgba(61,107,255,0.14)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                    <div className="flex items-center gap-2.5">
                      <LineChart className="w-4 h-4 text-[var(--accent-blue)]" aria-hidden="true" />
                      <h4 className="font-display font-semibold text-base text-[var(--text-main)]">
                        Google Search Console Evidence
                      </h4>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {project.gscMetrics?.[0]?.period}
                    </span>
                  </div>

                  {/* Verified Period Comparison Grid */}
                  {project.gscMetrics && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {project.gscMetrics.map((metric) => (
                        <div key={metric.label} className="space-y-1.5">
                          <span className="block text-[11px] text-[var(--text-muted)]">
                            {metric.label}
                          </span>
                          <span className="block font-display font-bold text-xl sm:text-2xl text-[var(--text-main)] tabular-nums leading-none">
                            {metric.current}
                          </span>
                          <span className="block font-mono text-[10px] text-[var(--text-sub)] tabular-nums">
                            Prev: {metric.previous}
                          </span>
                          <div className="space-y-1 pt-1" aria-hidden="true">
                            <div className="h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-violet)]"
                                style={{ width: `${metric.currentRatio}%` }}
                              />
                            </div>
                            <div className="h-1 rounded-full bg-white/[0.04] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-white/30"
                                style={{ width: `${metric.previousRatio}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {project.gscImage && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxImage({
                          src: project.gscImage!,
                          alt: `Google Search Console performance screenshot for ${project.title}`,
                          caption: `${project.title} — Provided Google Search Console snapshot`,
                        })
                      }
                      className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#0A0D13] cursor-zoom-in text-left"
                    >
                      <img
                        src={project.gscImage}
                        alt={`Google Search Console clicks and impressions chart for ${project.title}`}
                        className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.015]"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#090B10]/85 border border-white/15 text-[11px] font-medium text-white backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Expand
                      </span>
                    </button>
                  )}

                  <p className="text-xs text-[var(--text-muted)] leading-relaxed mt-auto">
                    {project.gscNote}
                  </p>
                </div>

                {/* Right: Live Website Preview + Clear Contribution Split */}
                <div className="lg:col-span-5 surface-card p-5 sm:p-6 flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                    <h4 className="font-display font-semibold text-base text-[var(--text-main)]">
                      Website Preview
                    </h4>
                    {project.domain && (
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {project.domain}
                      </span>
                    )}
                  </div>

                  {project.websitePreview && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxImage({
                          src: project.websitePreview!,
                          alt: `Live website preview of ${project.title}`,
                          caption: `${project.title} — ${project.domain ?? "Website preview"}`,
                        })
                      }
                      className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#0A0D13] cursor-zoom-in flex items-center"
                    >
                      <img
                        src={project.websitePreview}
                        alt={`Live website layout preview for ${project.title}`}
                        className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.015]"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#090B10]/85 border border-white/15 text-[11px] font-medium text-white backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Expand
                      </span>
                    </button>
                  )}

                  <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-violet)] flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" aria-hidden="true" />
                      Role &amp; Attribution
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-sub)] leading-relaxed">
                      {project.teamScopeNote}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* Sample Audit Table */
              <div className="surface-card p-6 sm:p-8 space-y-5">
                <div className="pb-4 border-b border-white/[0.06]">
                  <h4 className="font-display font-semibold text-lg text-[var(--text-main)]">
                    Sample Audit Deliverable Structure
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--text-sub)] mt-1">
                    Illustrative examples of the issues reviewed and prioritised. No real client numbers are implied here.
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="border-b border-white/10 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        <th className="py-3 pr-4 font-medium">Phase</th>
                        <th className="py-3 px-4 font-medium">Audit Area</th>
                        <th className="py-3 px-4 font-medium">Common Issue</th>
                        <th className="py-3 pl-4 font-medium">Recommended Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] text-sm">
                      {project.sampleRows?.map((row) => (
                        <tr key={row.phase}>
                          <td className="py-4 pr-4 font-mono text-xs text-[var(--accent-blue)] whitespace-nowrap">
                            {row.phase}
                          </td>
                          <td className="py-4 px-4 font-medium text-[var(--text-main)] whitespace-nowrap">
                            {row.checkArea}
                          </td>
                          <td className="py-4 px-4 text-[var(--text-sub)]">
                            {row.typicalIssue}
                          </td>
                          <td className="py-4 pl-4 text-[var(--text-main)]/90">
                            {row.priorityAction}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Quick 3-Panel Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
              <div className="surface-card p-6 space-y-2.5">
                <div className="inline-flex items-center gap-2 text-amber-400">
                  <AlertCircle className="w-4 h-4" aria-hidden="true" />
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em]">
                    Initial Challenges
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-sub)]">
                  {project.challenges}
                </p>
              </div>

              <div className="surface-card p-6 space-y-2.5">
                <div className="inline-flex items-center gap-2 text-[var(--accent-blue)]">
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em]">
                    Keyword Analysis
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-sub)]">
                  {project.keywordAnalysis}
                </p>
              </div>

              <div className="surface-card p-6 space-y-2.5">
                <div className="inline-flex items-center gap-2 text-[var(--accent-violet)]">
                  <Wrench className="w-4 h-4" aria-hidden="true" />
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em]">
                    Tools Used
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-sub)]">
                  {project.tools.join(" · ")}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full 11-Point Case Study Modal */}
      <AnimatePresence>
        {fullStudyOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="full-case-study-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
            onClick={() => setFullStudyOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-white/15 bg-[var(--bg-card)] shadow-[0_28px_90px_rgba(0,0,0,0.75)] overflow-hidden my-auto"
            >
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-white/[0.08] bg-[var(--bg-main)] flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-blue)]">
                    Full Case Study Breakdown
                  </p>
                  <h3
                    id="full-case-study-title"
                    className="font-display font-bold text-lg sm:text-xl text-[var(--text-main)]"
                  >
                    {project.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setFullStudyOpen(false)}
                  aria-label="Close full case study"
                  className="w-10 h-10 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable 11-Section Report */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-sm text-[var(--text-sub)] leading-relaxed">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-white/[0.07]">
                  <div>
                    <h4 className="font-display font-semibold text-base text-[var(--text-main)] mb-2">
                      1. Project Overview
                    </h4>
                    <p>{project.overview}</p>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-base text-[var(--text-main)] mb-2">
                      2. Website &amp; Industry
                    </h4>
                    <p>
                      <span className="text-[var(--text-main)] font-medium">{project.websiteType}</span>
                      <br />
                      Industry: {project.industry}
                      {project.domain && (
                        <>
                          <br />
                          Domain: <span className="font-mono text-xs text-[var(--accent-blue)]">{project.domain}</span>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                <div className="pb-6 border-b border-white/[0.07] space-y-2">
                  <h4 className="font-display font-semibold text-base text-[var(--text-main)]">
                    3. Initial SEO Challenges
                  </h4>
                  <p>{project.challenges}</p>
                </div>

                <div className="pb-6 border-b border-white/[0.07] space-y-3">
                  <h4 className="font-display font-semibold text-base text-[var(--text-main)]">
                    4. My Responsibilities &amp; Team Scope
                  </h4>
                  <ul className="space-y-2">
                    {project.myResponsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[var(--accent-blue)] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-[var(--text-muted)] pt-2">
                    <strong>Team distinction:</strong> {project.teamScopeNote}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-white/[0.07]">
                  <div className="space-y-2">
                    <h4 className="font-display font-semibold text-base text-[var(--text-main)]">
                      5. Keyword Research &amp; Analysis
                    </h4>
                    <p>{project.keywordAnalysis}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-display font-semibold text-base text-[var(--text-main)]">
                      6. On-Page SEO Work
                    </h4>
                    <p>{project.onPageWork}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-display font-semibold text-base text-[var(--text-main)]">
                      7. Technical SEO Observations
                    </h4>
                    <p>{project.technicalObservations}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-display font-semibold text-base text-[var(--text-main)]">
                      8. Content Optimisation
                    </h4>
                    <p>{project.contentOptimisation}</p>
                  </div>
                </div>

                <div className="pb-6 border-b border-white/[0.07] space-y-2">
                  <h4 className="font-display font-semibold text-base text-[var(--text-main)]">
                    9. Tools Used
                  </h4>
                  <p>{project.tools.join(" · ")}</p>
                </div>

                <div className="pb-6 border-b border-white/[0.07] space-y-4">
                  <h4 className="font-display font-semibold text-base text-[var(--text-main)]">
                    10. Performance Evidence
                  </h4>
                  {project.gscMetrics ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {project.gscMetrics.map((m) => (
                        <div key={m.label} className="rounded-xl border border-white/10 bg-[#0A0D13] p-4">
                          <span className="block text-[11px] text-[var(--text-muted)]">{m.label}</span>
                          <span className="block font-display font-bold text-xl text-[var(--text-main)] tabular-nums mt-1">
                            {m.current}
                          </span>
                          <span className="block font-mono text-[10px] text-[var(--text-sub)] tabular-nums mt-0.5">
                            Previous: {m.previous}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[var(--text-muted)]">
                      Illustrative sample walkthrough — no client performance numbers apply.
                    </p>
                  )}
                  {project.gscNote && <p className="text-xs text-[var(--text-muted)]">{project.gscNote}</p>}
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-semibold text-base text-[var(--text-main)] flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[var(--accent-violet)]" aria-hidden="true" />
                    11. Learnings &amp; Outcomes
                  </h4>
                  <p>{project.learningsOutcomes}</p>
                  {project.missingDataNote && (
                    <p className="text-xs text-[var(--text-muted)] pt-2">
                      {project.missingDataNote}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-6 py-4 border-t border-white/[0.08] bg-[var(--bg-main)] flex justify-end">
                <button
                  type="button"
                  onClick={() => setFullStudyOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white font-display font-semibold text-xs transition-colors cursor-pointer"
                >
                  Close Case Study
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessible Fullscreen Image Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxImage.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/92 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setLightboxImage(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image preview"
              className="fixed top-5 right-5 z-50 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-5xl w-full max-h-[88vh] flex flex-col gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="overflow-auto rounded-2xl border border-white/15 bg-[#090B10]">
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.alt}
                  className="w-full h-auto max-h-[80vh] object-contain mx-auto block"
                />
              </div>
              <p className="text-center text-xs sm:text-sm text-[var(--text-sub)]">
                {lightboxImage.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
