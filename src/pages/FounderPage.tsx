import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Download, Mail, MessageCircle, Phone, Printer } from "lucide-react";
import { BRAND, CASE_STUDIES, FOUNDER } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { usePageContent, useResolvedCmsImage } from "../lib/publicCms";
import { Breadcrumbs, ProjectFrame, Reveal } from "../components/agency/AgencyUI";
import { EditorialHeroBackdrop } from "../components/agency/EditorialHeroBackdrop";
import { ResumePreviewVisual } from "../components/agency/BannerVisuals";

export type FounderSection =
  | "about"
  | "experience"
  | "skills"
  | "projects"
  | "resume"
  | "contact";

interface FounderPageProps {
  section: FounderSection;
  onNavigate: (href: string) => void;
}

const FOUNDER_TABS: Array<{ key: FounderSection; label: string; href: string }> = [
  { key: "about", label: "About", href: "/founder" },
  { key: "experience", label: "Experience", href: "/founder/experience" },
  { key: "skills", label: "Skills", href: "/founder/skills" },
  { key: "projects", label: "Projects", href: "/founder/projects" },
  { key: "resume", label: "Resume", href: "/founder/resume" },
  { key: "contact", label: "Contact", href: "/founder/contact" },
];

const SEO_BY_SECTION: Record<FounderSection, { title: string; desc: string; path: string }> = {
  about: {
    title: "Mohan Kumar — Founder & SEO Executive | MohanInsights",
    desc: "Personal portfolio of Mohan Kumar, Founder of MohanInsights and SEO Executive based in Delhi, India.",
    path: "/founder",
  },
  experience: {
    title: "Experience — Mohan Kumar | MohanInsights",
    desc: "SEO work history of Mohan Kumar across Divine Astro Vastu Science LLP (Acharya Ganesh) and ThinkBizz Hightech.",
    path: "/founder/experience",
  },
  skills: {
    title: "Skills & Tools — Mohan Kumar | MohanInsights",
    desc: "Technical SEO, on-page optimisation, keyword research, and analytics tools used by Mohan Kumar.",
    path: "/founder/skills",
  },
  projects: {
    title: "Projects — Mohan Kumar | MohanInsights",
    desc: "Selected SEO projects and Search Console snapshots contributed to by Mohan Kumar.",
    path: "/founder/projects",
  },
  resume: {
    title: "Resume — Mohan Kumar | MohanInsights",
    desc: "Printable resume and PDF download for Mohan Kumar, SEO Executive based in Delhi, India.",
    path: "/founder/resume",
  },
  contact: {
    title: "Contact Mohan Kumar — Founder | MohanInsights",
    desc: "Direct contact details for Mohan Kumar, Founder of MohanInsights.",
    path: "/founder/contact",
  },
};

const HERO_BY_SECTION: Record<
  FounderSection,
  { eyebrow: string; line1: string; line2: string; description: string }
> = {
  about: {
    eyebrow: `${FOUNDER.name} · ${FOUNDER.location}`,
    line1: "Driven by Curiosity.",
    line2: "Focused on Digital Growth.",
    description: "SEO, Digital Strategy and Practical Execution for Growing Brands.",
  },
  experience: {
    eyebrow: "Experience",
    line1: "Every Experience.",
    line2: "A Step Forward.",
    description: "Roles, Responsibilities and Hands-On SEO Experience.",
  },
  skills: {
    eyebrow: "Skills & Tools",
    line1: "Knowledge Into Action.",
    line2: "Skills That Drive My Work.",
    description: "Technical SEO, Content, Keyword Research and Analytics Tools.",
  },
  projects: {
    eyebrow: "Personal Projects",
    line1: "Ideas to Explore.",
    line2: "Projects to Inspire.",
    description: "Experiments and Practical Work Across SEO and Web Development.",
  },
  resume: {
    eyebrow: "Resume",
    line1: "My Journey.",
    line2: "My Professional Profile.",
    description: "Education, Experience and Skills — Ready to View or Download.",
  },
  contact: {
    eyebrow: "Founder Contact",
    line1: "Let's Connect.",
    line2: "Let's Create New Opportunities.",
    description: "Open to Conversations, Opportunities and Creative Collaborations.",
  },
};

export default function FounderPage({ section, onNavigate }: FounderPageProps) {
  const founderCms = usePageContent("founder");
  const founderPortrait = useResolvedCmsImage(founderCms.heroImage, FOUNDER.portrait);
  const founderRole = founderCms.sections.role || FOUNDER.role;
  const founderLocation = founderCms.sections.location || FOUNDER.location;
  const founderBio = founderCms.sections.bioSummary || FOUNDER.summary;
  const seo = SEO_BY_SECTION[section];
  const baseHero = HERO_BY_SECTION[section];
  const hero =
    section === "about"
      ? {
          eyebrow: `${FOUNDER.name} · ${founderLocation}`,
          line1: founderCms.heroLines[0] || baseHero.line1,
          line2: founderCms.heroLines[1] || baseHero.line2,
          description: founderCms.heroSubtitle || baseHero.description,
        }
      : baseHero;
  usePageSeo({
    title: section === "about" ? founderCms.metaTitle || seo.title : seo.title,
    description: section === "about" ? founderCms.metaDescription || seo.desc : seo.desc,
    path: seo.path,
  });

  const isResume = section === "resume";
  const [cueIndex, setCueIndex] = useState<number>(0);
  const [tabsPaused, setTabsPaused] = useState<boolean>(false);

  useEffect(() => {
    if (tabsPaused) return;
    const timer = window.setInterval(() => {
      setCueIndex((prev) => (prev + 1) % FOUNDER_TABS.length);
    }, 1850);
    return () => window.clearInterval(timer);
  }, [tabsPaused]);

  const primaryCta = isResume
    ? { label: "Download Resume", href: BRAND.resumePdfUrl, external: true }
    : section === "experience"
    ? { label: "View Projects", href: "/founder/projects", external: false }
    : { label: "View My Experience", href: "/founder/experience", external: false };

  return (
    <div className="bg-[#F7F5F0] text-[#040A1C]">
      {/* Sharp Obsidian Sub-Navigation Bar — all 6 tabs visible immediately (3x2 grid on mobile, single row on desktop) with subtle one-by-one glow cue */}
      <nav
        aria-label="Founder portfolio sections"
        onMouseEnter={() => setTabsPaused(true)}
        onMouseLeave={() => setTabsPaused(false)}
        onTouchStart={() => setTabsPaused(true)}
        className="mt-[72px] sticky top-[72px] z-30 bg-[#030818] border-b border-white/15 print:hidden"
      >
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 sm:flex sm:items-center sm:gap-1 border-t border-white/10 sm:border-t-0">
            {FOUNDER_TABS.map((tab, idx) => {
              const isActive = section === tab.key;
              const isCued = !isActive && !tabsPaused && cueIndex === idx;
              return (
                <a
                  key={tab.key}
                  href={tab.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setTabsPaused(true);
                    onNavigate(tab.href);
                  }}
                  className={`relative px-2 py-2.5 sm:px-5 sm:py-2.5 text-center sm:text-left text-[10.5px] sm:text-[13px] font-mono uppercase tracking-[0.09em] sm:tracking-[0.12em] whitespace-nowrap transition-all duration-300 border-b border-r border-white/10 sm:border-0 last:border-r-0 ${
                    idx % 3 === 2 ? "border-r-0" : ""
                  } ${idx >= 3 ? "border-b-0" : ""} ${
                    isActive
                      ? "text-white font-semibold bg-[#0B28F5]/22"
                      : isCued
                      ? "mi-tab-cue font-medium"
                      : "text-[#A7B5D1] hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[#0B28F5]"
                    />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Editorial Cobalt Prism Founder Hero — unified across all founder sections */}
      <section className="relative bg-[#F7F5F0] text-[#040A1C] pt-8 pb-10 sm:pt-10 sm:pb-12 lg:pt-5 lg:pb-6 border-b border-[#CFCAC0] print:hidden overflow-hidden">
        <EditorialHeroBackdrop watermark={isResume ? "RESUME" : "FOUNDER"} />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <Breadcrumbs
              tone="light"
              onNavigate={onNavigate}
              items={[
                { label: "MohanInsights Agency", href: "/" },
                {
                  label: "Founder Portfolio",
                  href: section === "about" ? undefined : "/founder",
                },
                ...(section !== "about"
                  ? [{ label: FOUNDER_TABS.find((t) => t.key === section)?.label ?? "" }]
                  : []),
              ]}
            />
            <div className="hidden lg:flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-[#040A1C]/45 shrink-0">
              <span className="h-px w-8 bg-[#0B28F5]/60" />
              <span>{isResume ? "06 / Curriculum Vitae" : "06 / Founder Profile"}</span>
            </div>
          </div>

          <div className="mt-6 lg:mt-3 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-8 space-y-5 sm:space-y-6 lg:space-y-3.5">
              {/* Mobile-only prominent identity strip with larger sharp framed portrait */}
              {!isResume && (
                <div className="flex lg:hidden items-center gap-5 pb-1">
                  <div className="relative shrink-0">
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1.5 -right-1.5 w-full h-full bg-[#0B28F5]"
                    />
                    <div className="relative w-28 h-[142px] sm:w-32 sm:h-[160px] overflow-hidden border-[1.5px] border-[#040A1C] bg-[#EFECE5] shadow-[0_14px_30px_-18px_rgba(4,10,28,0.45)]">
                      <img
                        src={founderPortrait}
                        alt={FOUNDER.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <span
                      aria-hidden="true"
                      className="inline-block w-7 h-[3px] bg-[#0B28F5]"
                    />
                    <p className="font-sans font-extrabold text-xl text-[#040A1C] leading-tight">
                      {FOUNDER.name}
                    </p>
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#0B28F5]">
                      {founderRole}
                    </p>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#545D72]">
                      {founderLocation}
                    </p>
                  </div>
                </div>
              )}

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`${isResume ? "flex" : "hidden lg:flex"} items-center gap-3`}
              >
                <span
                  aria-hidden="true"
                  className="inline-block w-2.5 h-4 bg-[#0B28F5] -skew-x-[16deg] shrink-0"
                />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B28F5]">
                  {hero.eyebrow}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden sm:block h-px w-10 bg-[#040A1C]/25"
                />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="font-editorial font-bold uppercase text-[clamp(2.55rem,5.4vw,4.6rem)] leading-[0.91] tracking-[-0.015em] text-[#040A1C]"
              >
                {hero.line1}
                <br />
                <span className="relative inline-block">
                  {hero.line2}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: "left" }}
                    className="absolute left-0 right-0 -bottom-1 h-[4px] sm:h-[5px] bg-[#0B28F5]"
                  />
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-[15px] sm:text-[16.5px] text-[#2F3748] leading-[1.6] max-w-xl pt-0.5"
              >
                {hero.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="pt-1 lg:pt-0.5 flex flex-wrap items-center gap-3.5"
              >
                {primaryCta.external ? (
                  <a
                    href={primaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] text-white font-sans font-semibold text-sm transition-all shadow-[4px_4px_0_#040A1C] hover:shadow-[2px_2px_0_#040A1C] hover:translate-x-[2px] hover:translate-y-[2px] whitespace-nowrap"
                  >
                    {primaryCta.label}
                    <Download className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={primaryCta.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(primaryCta.href);
                    }}
                    className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] text-white font-sans font-semibold text-sm transition-all shadow-[4px_4px_0_#040A1C] hover:shadow-[2px_2px_0_#040A1C] hover:translate-x-[2px] hover:translate-y-[2px] whitespace-nowrap"
                  >
                    {primaryCta.label}
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </a>
                )}

                <a
                  href="/founder/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/founder/contact");
                  }}
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-none border-[1.5px] border-[#040A1C] bg-[#F7F5F0]/90 hover:bg-[#040A1C] hover:text-white text-[#040A1C] font-sans font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  Connect Directly
                  <ArrowUpRight
                    className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </a>
              </motion.div>

              <div className="pt-4 lg:pt-3 border-t border-[#CFCAC0] max-w-lg flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.15em] text-[#545D72]">
                <span>SEO · Technical · Content</span>
                <span>{founderLocation}</span>
              </div>
            </div>

            {/* Right Desktop Visual Column */}
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={
                isResume
                  ? "hidden md:block lg:col-span-4 lg:justify-self-end w-full max-w-[320px]"
                  : "hidden lg:flex lg:col-span-4 justify-end"
              }
            >
              {isResume ? (
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-3 -right-3 w-[88%] h-[88%] border border-[#0B28F5] bg-[#0B28F5]/[0.08]"
                  />
                  <div className="relative border-[1.5px] border-[#040A1C] bg-white p-2 shadow-[0_22px_50px_-28px_rgba(4,10,28,0.3)]">
                    <ResumePreviewVisual />
                  </div>
                </div>
              ) : (
                <div className="relative w-full max-w-[275px] xl:max-w-[300px]">
                  {/* Crisp electric cobalt offset plate */}
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-3 -right-3 w-[88%] h-[82%] bg-[#0B28F5]"
                  />
                  {/* Obsidian top-left registration bracket */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-2.5 -left-2.5 w-8 h-8 border-t-2 border-l-2 border-[#040A1C] z-20"
                  />

                  <div className="relative aspect-[4/5] w-full overflow-hidden border-[1.5px] border-[#040A1C] bg-[#EFECE5] shadow-[0_22px_50px_-28px_rgba(4,10,28,0.32)]">
                    <img
                      src={founderPortrait}
                      alt={FOUNDER.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-[#030818] text-white px-4 py-3 border-t border-white/15 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-sans font-bold text-sm leading-tight truncate">
                          {FOUNDER.name}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8DA9FF] mt-0.5 truncate">
                          {founderRole}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-4 bg-[#0B28F5] -skew-x-[16deg] shrink-0"
                      />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Personal Brand Surface (Warm Alabaster) */}
      <section className="bg-[#F7F5F0] text-[#040A1C] py-14 sm:py-20 print:bg-white print:py-0">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          {section === "about" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <Reveal className="lg:col-span-7 space-y-6">
                <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#2F5BFF]">
                  Personal Bio
                </p>
                <h2 className="font-sans font-extrabold text-2xl sm:text-[1.95rem] leading-[1.15] tracking-[-0.025em] text-[#040A1C]">
                  Practical SEO Specialist Behind {BRAND.name}
                </h2>
                <p className="text-base sm:text-lg text-[#3F4C63] leading-relaxed">
                  {founderBio}
                </p>
                <p className="text-base text-[#4D5A72] leading-relaxed">
                  Outside of Day-to-Day Execution, I Focus on Sharpening Technical Site Audit
                  Documentation, Studying English-Market Keyword Nuances Across the UK, UAE, and
                  USA, and Maintaining Clean, Verifiable Reporting Inside Google Search Console.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href="/founder/experience"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/founder/experience");
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0E1320] hover:bg-[#2F5BFF] text-white font-display font-semibold text-sm transition-colors"
                  >
                    View Experience
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={BRAND.resumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#DCE2EE] bg-white hover:border-[#2F5BFF]/50 text-[#0E1320] font-display font-semibold text-sm transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    Download Resume PDF
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-5 space-y-5">
                <div className="rounded-2xl border border-[#DCE2EE] bg-white p-6 space-y-4">
                  <h3 className="font-display font-bold text-base text-[#0E1320]">Education</h3>
                  <ul className="space-y-4">
                    {FOUNDER.education.map((edu) => (
                      <li key={edu.degree} className="space-y-0.5 text-sm">
                        <p className="font-semibold text-[#0E1320]">{edu.degree}</p>
                        <p className="text-[#4D5A72]">{edu.institution}</p>
                        <p className="text-xs text-[#64728A] font-mono tabular-nums">
                          {edu.level} · {edu.period}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#DCE2EE] bg-white p-6 space-y-2.5">
                  <h3 className="font-display font-bold text-base text-[#0E1320]">
                    Agency Work
                  </h3>
                  <p className="text-sm text-[#4D5A72] leading-relaxed">
                    Looking for Agency SEO, Technical Audits, or Digital Growth Services?
                  </p>
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/");
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#2F5BFF] hover:text-[#1F44D6]"
                  >
                    Return to MohanInsights Agency
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>
          )}

          {section === "experience" && (
            <div className="space-y-8 max-w-4xl">
              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#2F5BFF]">
                  Career History
                </p>
                <h2 className="font-sans font-extrabold text-2xl sm:text-[1.95rem] leading-[1.15] tracking-[-0.025em] text-[#040A1C]">
                  Practical SEO Experience
                </h2>
              </div>

              <div className="space-y-6">
                {FOUNDER.experiences.map((exp, idx) => (
                  <Reveal
                    key={exp.company}
                    delay={idx * 0.06}
                    className="rounded-2xl border border-[#DCE2EE] bg-white p-7 sm:p-8 space-y-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-4">
                        {exp.logo && (
                          <div className="w-12 h-12 rounded-xl overflow-hidden border border-[#E1E6F0] shrink-0 bg-white">
                            <img
                              src={exp.logo}
                              alt={exp.company}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div>
                          <h3 className="font-display font-bold text-xl text-[#0E1320]">
                            {exp.role}
                          </h3>
                          <p className="text-sm text-[#4D5A72]">
                            {exp.company}
                            {exp.brandNote ? ` · ${exp.brandNote}` : ""}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[#2F5BFF] tabular-nums">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-2.5 list-disc ml-5 text-sm sm:text-base text-[#3F4C63] leading-relaxed">
                      {exp.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {section === "skills" && (
            <div className="space-y-12">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#2F5BFF]">
                  Capabilities &amp; Stack
                </p>
                <h2 className="font-sans font-extrabold text-2xl sm:text-[1.95rem] leading-[1.15] tracking-[-0.025em] text-[#040A1C]">
                  Core SEO Skills &amp; Tools
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {FOUNDER.skills.map((group, idx) => (
                  <Reveal
                    key={group.group}
                    delay={idx * 0.05}
                    className="rounded-2xl border border-[#DCE2EE] bg-white p-7 space-y-4"
                  >
                    <h3 className="font-display font-bold text-lg text-[#0E1320]">{group.group}</h3>
                    <ul className="space-y-2.5 text-sm text-[#3F4C63]">
                      {group.items.map((item) => (
                        <li key={item} className="pb-2 border-b border-[#EEF1F7] last:border-0 last:pb-0">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>

              <div className="space-y-5">
                <h3 className="font-display font-bold text-2xl text-[#0E1320]">
                  Tools Used Daily
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {FOUNDER.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="rounded-2xl border border-[#DCE2EE] bg-white p-5 space-y-1.5"
                    >
                      <p className="font-display font-semibold text-sm text-[#0E1320]">
                        {tool.name}
                      </p>
                      <p className="text-xs text-[#5A6780] leading-relaxed">{tool.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {section === "projects" && (
            <div className="space-y-8">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#2F5BFF]">
                  Selected Work
                </p>
                <h2 className="font-sans font-extrabold text-2xl sm:text-[1.95rem] leading-[1.15] tracking-[-0.025em] text-[#040A1C]">
                  Projects &amp; Case Studies
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {CASE_STUDIES.map((study, idx) => (
                  <Reveal key={study.slug} delay={idx * 0.05}>
                    <a
                      href={`/case-studies/${study.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/case-studies/${study.slug}`);
                      }}
                      className="group h-full flex flex-col rounded-2xl overflow-hidden border border-[#DCE2EE] bg-white hover:border-[#2F5BFF]/50 transition-colors"
                    >
                      <div className="border-b border-[#E6EAF2]">
                        <ProjectFrame
                          src={study.heroImage}
                          alt={study.title}
                          isScreenshot={study.isScreenshot}
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <p className="text-xs font-medium text-[#2F5BFF]">
                            {study.isIllustrative ? "Illustrative Framework" : study.client}
                          </p>
                          <h3 className="font-display font-bold text-lg text-[#0E1320] group-hover:text-[#2F5BFF] transition-colors">
                            {study.title}
                          </h3>
                          <p className="text-sm text-[#4D5A72] leading-relaxed line-clamp-3">
                            {study.summary}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#0E1320] group-hover:text-[#2F5BFF]">
                          Open Case Study
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {section === "resume" && (
            <div className="max-w-4xl space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
                <div>
                  <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#2F5BFF]">
                    Curriculum Vitae
                  </p>
                  <h2 className="font-sans font-extrabold text-2xl sm:text-[1.95rem] leading-[1.15] tracking-[-0.025em] text-[#040A1C]">
                    Mohan Kumar — Resume
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#DCE2EE] bg-white hover:border-[#2F5BFF]/50 text-sm font-display font-semibold text-[#0E1320] cursor-pointer"
                  >
                    <Printer className="w-4 h-4" aria-hidden="true" />
                    Print
                  </button>
                  <a
                    href={BRAND.resumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2F5BFF] hover:bg-[#1F44D6] text-white text-sm font-display font-semibold transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    Download PDF
                  </a>
                </div>
              </div>

              {/* Printable Sheet */}
              <div className="rounded-3xl border border-[#DCE2EE] bg-white p-8 sm:p-12 space-y-8 print:border-0 print:rounded-none print:p-0">
                <header className="border-b border-[#E1E6F0] pb-6 space-y-2">
                  <h3 className="font-display font-bold text-3xl text-[#0E1320]">{FOUNDER.name}</h3>
                  <p className="text-sm font-medium text-[#2F5BFF]">{FOUNDER.role}</p>
                  <p className="text-xs sm:text-sm text-[#4D5A72] flex flex-wrap gap-x-3 gap-y-1">
                    <span>{BRAND.location}</span>
                    <span>·</span>
                    <span>{BRAND.email}</span>
                    <span>·</span>
                    <span>{BRAND.phone}</span>
                  </p>
                </header>

                <section className="space-y-2">
                  <h4 className="font-display font-bold text-sm uppercase tracking-[0.06em] text-[#0E1320]">
                    Summary
                  </h4>
                  <p className="text-sm text-[#3F4C63] leading-relaxed">{FOUNDER.summary}</p>
                </section>

                <section className="space-y-5">
                  <h4 className="font-display font-bold text-sm uppercase tracking-[0.06em] text-[#0E1320]">
                    Experience
                  </h4>
                  {FOUNDER.experiences.map((exp) => (
                    <div key={exp.company} className="space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-display font-bold text-base text-[#0E1320]">
                          {exp.role} — {exp.company}
                        </p>
                        <span className="font-mono text-xs text-[#64728A] tabular-nums">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="list-disc ml-5 space-y-1 text-sm text-[#3F4C63]">
                        {exp.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>

                <section className="space-y-3">
                  <h4 className="font-display font-bold text-sm uppercase tracking-[0.06em] text-[#0E1320]">
                    Skills &amp; Tools
                  </h4>
                  <p className="text-sm text-[#3F4C63] leading-relaxed">
                    {FOUNDER.skills.flatMap((s) => s.items).join(" · ")}
                  </p>
                  <p className="text-xs text-[#5A6780]">
                    Tools: {FOUNDER.tools.map((t) => t.name).join(" · ")}
                  </p>
                </section>

                <section className="space-y-3">
                  <h4 className="font-display font-bold text-sm uppercase tracking-[0.06em] text-[#0E1320]">
                    Education
                  </h4>
                  <ul className="space-y-2 text-sm text-[#3F4C63]">
                    {FOUNDER.education.map((edu) => (
                      <li key={edu.degree} className="flex flex-wrap justify-between gap-2">
                        <span>
                          <strong className="text-[#0E1320]">{edu.degree}</strong> —{" "}
                          {edu.institution}
                        </span>
                        <span className="font-mono text-xs text-[#64728A] tabular-nums">
                          {edu.period}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          )}

          {section === "contact" && (
            <div className="max-w-3xl space-y-8">
              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#2F5BFF]">
                  Direct Contact
                </p>
                <h2 className="font-sans font-extrabold text-2xl sm:text-[1.95rem] leading-[1.15] tracking-[-0.025em] text-[#040A1C]">
                  Connect Directly With {FOUNDER.name}
                </h2>
                <p className="text-base text-[#4D5A72] leading-relaxed">
                  Open to Remote SEO Collaborations, Freelance Projects, and International Agency
                  Partnerships Across the UK, UAE, USA, and India.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="rounded-2xl border border-[#DCE2EE] bg-white hover:border-[#2F5BFF]/50 p-6 space-y-2 transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#2F5BFF]" aria-hidden="true" />
                  <p className="text-xs text-[#64728A]">Email</p>
                  <p className="font-medium text-sm text-[#0E1320] break-all">{BRAND.email}</p>
                </a>

                <a
                  href={BRAND.phoneHref}
                  className="rounded-2xl border border-[#DCE2EE] bg-white hover:border-[#2F5BFF]/50 p-6 space-y-2 transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#2F5BFF]" aria-hidden="true" />
                  <p className="text-xs text-[#64728A]">Phone</p>
                  <p className="font-medium text-sm text-[#0E1320] tabular-nums">{BRAND.phone}</p>
                </a>

                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-[#DCE2EE] bg-white hover:border-[#2F5BFF]/50 p-6 space-y-2 transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-[#2F5BFF]" aria-hidden="true" />
                  <p className="text-xs text-[#64728A]">WhatsApp</p>
                  <p className="font-medium text-sm text-[#0E1320]">Start a Chat</p>
                </a>

                <a
                  href={BRAND.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-[#DCE2EE] bg-white hover:border-[#2F5BFF]/50 p-6 space-y-2 transition-colors"
                >
                  <ArrowRight className="w-5 h-5 text-[#2F5BFF]" aria-hidden="true" />
                  <p className="text-xs text-[#64728A]">Upwork</p>
                  <p className="font-medium text-sm text-[#0E1320]">View Freelance Profile</p>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
