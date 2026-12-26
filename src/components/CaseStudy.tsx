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
  research: string;
  strategy: string;
  actions: string[];
  tools: string[];
  websitePreview?: string;
  gscImage?: string;
  gscNote?: string;
  gscMetrics?: GscMetric[];
  outcomesNote: string;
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
    eyebrow: "Client Project · Live Search Console Snapshot",
    title: "Acharya Ganesh",
    domain: "acharyaganesh.com",
    websiteType: "Service & consultation platform",
    industry: "Astrology, Vastu & spiritual education",
    logo: acharyaGaneshLogo,
    overview:
      "End-to-end SEO execution focused on strengthening technical crawlability, structuring service pages around search intent, and tracking organic performance in Google Search Console.",
    challenges:
      "Low organic visibility and inconsistent keyword rankings were limiting how easily prospective visitors discovered core consultation and course pages through search.",
    research:
      "Audited existing indexed URLs, reviewed query impressions and CTR gaps in Google Search Console, mapped high-intent service topics, and benchmarked competing pages for content depth and structure.",
    strategy:
      "Prioritised fixing foundational technical issues first, followed by systematic on-page metadata alignment, stronger internal linking between related pages, and ongoing performance monitoring.",
    actions: [
      "Technical SEO audits covering crawlability and indexation errors",
      "Title tag, meta description, and heading hierarchy optimization",
      "Keyword mapping to relevant service and informational pages",
      "Content optimization and clearer internal linking paths",
      "XML sitemap and robots.txt maintenance",
      "Structured schema markup review and image alt optimization",
      "Core Web Vitals checks and ongoing Search Console monitoring",
    ],
    tools: [
      "Google Search Console",
      "Google Analytics 4",
      "Screaming Frog",
      "Ahrefs",
      "SEMrush",
      "WordPress",
      "Rank Math",
    ],
    websitePreview: websitePreviewImg,
    gscImage: acharyaGscImg,
    gscNote:
      "Values below are transcribed directly from the provided Google Search Console comparison screenshot (Last 6 months vs. Previous 6 months).",
    gscMetrics: [
      { label: "Total clicks", current: "180K", previous: "47.9K", period: "6 mo vs prev" },
      { label: "Total impressions", current: "11.2M", previous: "3.63M", period: "6 mo vs prev" },
      { label: "Average CTR", current: "1.3%", previous: "1.2%", period: "6 mo vs prev" },
      { label: "Average position", current: "15.3", previous: "15.4", period: "6 mo vs prev" },
    ],
    outcomesNote:
      "Search Console snapshot reflects substantial growth in organic clicks and search impressions over the compared six-month window alongside steady average ranking position.",
  },
  {
    id: "hanish",
    tabLabel: "Hanish Bagga",
    eyebrow: "Client Project · Live Search Console Snapshot",
    title: "Hanish Bagga",
    domain: "hanishbagga.com",
    websiteType: "Personal brand & advisory website",
    industry: "Astrology & Vastu consultancy",
    logo: hanishBaggaLogo,
    overview:
      "Establishing clean organic visibility for a personal brand site through structured metadata, content alignment, and ongoing Search Console tracking.",
    challenges:
      "Minimal historical search visibility and competitive search terms made it difficult for the site to capture consistent non-branded impressions and clicks.",
    research:
      "Reviewed niche keyword demand, analysed competing personal brand pages, and tracked newly indexed queries in Google Search Console to spot early impression opportunities.",
    strategy:
      "Focused on building topical clarity across key landing pages, refining metadata for higher click relevance, and tracking early-stage click and impression momentum.",
    actions: [
      "Niche keyword discovery and content mapping",
      "Competitor gap analysis across core search topics",
      "On-page metadata and heading restructuring",
      "Semantic content refinement for clearer search intent",
      "Schema markup and technical health checks",
      "Internal linking improvements and crawl monitoring",
      "Search Console reporting across clicks, impressions, and CTR",
    ],
    tools: [
      "Google Search Console",
      "Google Analytics 4",
      "SEMrush",
      "Ahrefs",
      "PageSpeed Insights",
      "WordPress",
    ],
    websitePreview: hanishBaggaWebPreviewImg,
    gscImage: hanishGscImg,
    gscNote:
      "Values below are transcribed directly from the provided Google Search Console comparison screenshot (Last 3 months vs. Same period last year).",
    gscMetrics: [
      { label: "Total clicks", current: "1.67K", previous: "0", period: "3 mo vs YoY" },
      { label: "Total impressions", current: "42.8K", previous: "0", period: "3 mo vs YoY" },
      { label: "Average CTR", current: "3.9%", previous: "0%", period: "3 mo vs YoY" },
      { label: "Average position", current: "10.1", previous: "0", period: "3 mo vs YoY" },
    ],
    outcomesNote:
      "The snapshot captures early-stage search visibility establishing a baseline from zero in the prior year period. Detailed keyword-level ranking logs can be shared privately on request.",
  },
  {
    id: "sample",
    tabLabel: "Sample Audit",
    eyebrow: "Sample Audit Demonstration · No Client Data",
    title: "Website SEO Audit Walkthrough",
    websiteType: "Illustrative audit framework for SMB & agency sites",
    industry: "Adaptable for UK, UAE, US & global businesses",
    isSample: true,
    overview:
      "Because client analytics are often private, this clearly labelled sample demonstrates the exact audit structure I deliver to new international clients during onboarding.",
    challenges:
      "Many small business websites publish service pages that fail to index properly, compete with themselves on vague titles, or lose mobile visitors to slow, cluttered layouts.",
    research:
      "I begin with a full crawl in Screaming Frog, review index coverage and query impressions in Google Search Console, verify key landing pages for intent alignment, and inspect Core Web Vitals.",
    strategy:
      "Every finding is ranked by business impact and effort — separating quick on-page wins from deeper technical fixes so teams can execute in a clear weekly sequence.",
    actions: [
      "Technical crawl check for 404s, redirect chains, and canonical conflicts",
      "Indexability review across XML sitemaps, robots.txt, and meta directives",
      "On-page evaluation of title tags, H1-H3 structure, and meta descriptions",
      "Keyword-to-URL mapping to reduce cannibalisation and missed intent",
      "Internal link audit pointing authority toward key commercial pages",
      "Local SEO check (NAP consistency & Google Business Profile alignment)",
      "Prioritised action sheet delivered in plain English with next steps",
    ],
    tools: [
      "Screaming Frog",
      "Google Search Console",
      "Google Analytics 4",
      "PageSpeed Insights",
      "Ahrefs / SEMrush",
    ],
    outcomesNote:
      "This tab is an illustrative methodology sample — no real client performance numbers are implied or fabricated.",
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
        typicalIssue: "Generic or duplicate titles that do not match what buyers search",
        priorityAction: "Rewrite titles and H1s around clear service + location intent",
      },
      {
        phase: "03 · Content",
        checkArea: "Page depth & internal links",
        typicalIssue: "Thin service pages orphaned without links from relevant blog or hub pages",
        priorityAction: "Expand helpful sections and add contextual internal links",
      },
      {
        phase: "04 · Tracking",
        checkArea: "Measurement & reporting",
        typicalIssue: "Missing Search Console verification or unclear monthly KPI tracking",
        priorityAction: "Track clicks, impressions, CTR, and target queries monthly",
      },
    ],
  },
];

const TRACKING_TEMPLATE_ROWS = [
  {
    keyword: "[Target service keyword]",
    intent: "Commercial",
    position: "Baseline -> Monthly",
    volume: "Regional demand",
    difficulty: "Tool score",
    action: "Optimize landing page & internal links",
  },
  {
    keyword: "[Service + location query]",
    intent: "Local",
    position: "Baseline -> Monthly",
    volume: "City / Country",
    difficulty: "Tool score",
    action: "Align H1, meta title & GBP category",
  },
  {
    keyword: "[Supporting how-to topic]",
    intent: "Informational",
    position: "Baseline -> Monthly",
    volume: "Global / Regional",
    difficulty: "Tool score",
    action: "Publish guide & link to service page",
  },
];

export default function CaseStudy() {
  const [activeTab, setActiveTab] = useState<"acharya" | "hanish" | "sample">("acharya");
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string; caption: string } | null>(null);

  const project = PROJECTS.find((p) => p.id === activeTab) || PROJECTS[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    if (lightboxImage) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxImage]);

  return (
    <section
      id="case-study"
      aria-labelledby="case-study-heading"
      className="py-20 sm:py-24 lg:py-28 relative overflow-hidden border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading + Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-blue)]">
              Projects &amp; Case Studies
            </p>
            <h2
              id="case-study-heading"
              className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-[-0.02em] leading-[1.12] text-[var(--text-main)]"
            >
              Selected SEO work and audit process
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-sub)] leading-relaxed">
              Verified Search Console snapshots from real projects alongside a clearly labelled sample audit walkthrough.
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

        {/* Active Project Content */}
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
            {/* Overview Summary Card */}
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

              <div className="lg:text-right border-t lg:border-t-0 lg:border-l border-white/[0.08] pt-4 lg:pt-0 lg:pl-8 shrink-0 space-y-2 text-xs">
                <div>
                  <span className="block font-mono uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Website Type
                  </span>
                  <span className="text-[var(--text-main)] font-medium mt-0.5 block">
                    {project.websiteType}
                  </span>
                </div>
                <div>
                  <span className="block font-mono uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Industry
                  </span>
                  <span className="text-[var(--text-main)] font-medium mt-0.5 block">
                    {project.industry}
                  </span>
                </div>
              </div>
            </div>

            {/* Client Evidence Row OR Sample Audit Matrix */}
            {!project.isSample ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left: Google Search Console Snapshot */}
                <div className="lg:col-span-7 surface-card p-5 sm:p-6 flex flex-col gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                    <div className="flex items-center gap-2.5">
                      <LineChart className="w-4 h-4 text-[var(--accent-blue)]" aria-hidden="true" />
                      <h4 className="font-display font-semibold text-base text-[var(--text-main)]">
                        Google Search Console Performance
                      </h4>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      Click image to inspect
                    </span>
                  </div>

                  {project.gscMetrics && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-1">
                      {project.gscMetrics.map((metric) => (
                        <div key={metric.label} className="space-y-0.5">
                          <span className="block text-[11px] text-[var(--text-muted)]">
                            {metric.label}
                          </span>
                          <span className="block font-display font-bold text-xl sm:text-2xl text-[var(--text-main)] tabular-nums">
                            {metric.current}
                          </span>
                          <span className="block font-mono text-[10px] text-[var(--text-sub)] tabular-nums">
                            Prev: {metric.previous}
                          </span>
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

                {/* Right: Live Website Preview */}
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
                      className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#0A0D13] cursor-zoom-in flex-1 flex items-center"
                    >
                      <img
                        src={project.websitePreview}
                        alt={`Live website layout preview for ${project.title}`}
                        className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.015]"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#090B10]/85 border border-white/15 text-[11px] font-medium text-white backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Expand
                      </span>
                    </button>
                  )}

                  <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                    {project.outcomesNote}
                  </p>
                </div>
              </div>
            ) : (
              /* Clearly labelled Sample Audit Table */
              <div className="surface-card p-6 sm:p-8 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
                  <div>
                    <h4 className="font-display font-semibold text-lg text-[var(--text-main)]">
                      Sample Audit Deliverable Structure
                    </h4>
                    <p className="text-xs sm:text-sm text-[var(--text-sub)] mt-1">
                      Illustrative examples of the issues checked and how fixes are prioritised. No real client metrics are shown here.
                    </p>
                  </div>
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

            {/* Detailed Case Study Breakdown: Challenge, Research, Strategy */}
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
                    Research &amp; Analysis
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-sub)]">
                  {project.research}
                </p>
              </div>

              <div className="surface-card p-6 space-y-2.5">
                <div className="inline-flex items-center gap-2 text-[var(--accent-violet)]">
                  <Wrench className="w-4 h-4" aria-hidden="true" />
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em]">
                    SEO Strategy
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-sub)]">
                  {project.strategy}
                </p>
              </div>
            </div>

            {/* Actions Performed + Tools Used */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 surface-card p-6 sm:p-7 space-y-4">
                <h4 className="font-display font-semibold text-base text-[var(--text-main)]">
                  Actions Performed
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-[var(--text-sub)]">
                  {project.actions.map((action) => (
                    <li key={action} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[var(--accent-blue)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4 surface-card p-6 sm:p-7 space-y-4">
                <h4 className="font-display font-semibold text-base text-[var(--text-main)]">
                  Tools Used
                </h4>
                <p className="text-sm leading-relaxed text-[var(--text-sub)]">
                  {project.tools.join(" · ")}
                </p>
                {project.isSample && (
                  <p className="pt-3 border-t border-white/[0.06] text-xs text-[var(--text-muted)] leading-relaxed">
                    {project.outcomesNote}
                  </p>
                )}
              </div>
            </div>

            {/* Honest Keyword Tracking Structure (Replaces Blank Spreadsheet Screenshot) */}
            {!project.isSample && (
              <div className="surface-card p-6 sm:p-7 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-white/[0.06]">
                  <div>
                    <h4 className="font-display font-semibold text-base text-[var(--text-main)]">
                      Keyword Tracking Framework (Sample Sheet Structure)
                    </h4>
                    <p className="text-xs text-[var(--text-muted)] mt-1">
                      Example reporting columns used to track keyword progress over time. Live client keyword sheets are kept confidential and available to discuss on a call.
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[620px]">
                    <thead>
                      <tr className="border-b border-white/10 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        <th className="py-2.5 pr-4 font-medium">Keyword Group</th>
                        <th className="py-2.5 px-4 font-medium">Intent</th>
                        <th className="py-2.5 px-4 font-medium">Position Track</th>
                        <th className="py-2.5 px-4 font-medium">Volume</th>
                        <th className="py-2.5 px-4 font-medium">Difficulty</th>
                        <th className="py-2.5 pl-4 font-medium">Next Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm text-[var(--text-sub)]">
                      {TRACKING_TEMPLATE_ROWS.map((row) => (
                        <tr key={row.keyword}>
                          <td className="py-3 pr-4 font-mono text-xs text-[var(--text-main)] whitespace-nowrap">
                            {row.keyword}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">{row.intent}</td>
                          <td className="py-3 px-4 whitespace-nowrap">{row.position}</td>
                          <td className="py-3 px-4 whitespace-nowrap">{row.volume}</td>
                          <td className="py-3 px-4 whitespace-nowrap">{row.difficulty}</td>
                          <td className="py-3 pl-4">{row.action}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Accessible Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxImage.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 backdrop-blur-md p-4 sm:p-8"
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
