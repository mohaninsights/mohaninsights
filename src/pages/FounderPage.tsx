import { ArrowRight, Download, Mail, MapPin, MessageCircle, Phone, Printer } from "lucide-react";
import { BRAND, CASE_STUDIES, FOUNDER } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { Breadcrumbs, ProjectFrame, Reveal } from "../components/agency/AgencyUI";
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
    eyebrow: `About ${FOUNDER.name} · ${FOUNDER.location}`,
    line1: "Driven by Curiosity.",
    line2: "Focused on Digital Growth.",
    description:
      "I'm Mohan Kumar, a digital marketing professional passionate about SEO, digital strategy and building meaningful online experiences. I believe in continuous learning, practical execution and turning ideas into action.",
  },
  experience: {
    eyebrow: "Experience",
    line1: "Every Experience.",
    line2: "A Step Forward.",
    description:
      "Explore my professional journey, the organisations I've worked with, the responsibilities I've handled and the practical knowledge I've developed across SEO and digital marketing.",
  },
  skills: {
    eyebrow: "Skills & Tools",
    line1: "Knowledge Into Action.",
    line2: "Skills That Drive My Work.",
    description:
      "Discover my skills, expertise and the tools I use across keyword research, technical SEO, content optimisation, analytics and digital marketing to understand and improve online performance.",
  },
  projects: {
    eyebrow: "Personal Projects",
    line1: "Ideas to Explore.",
    line2: "Projects to Inspire.",
    description:
      "Explore my personal projects, experiments and practical work across SEO, digital marketing and website development. Each project reflects my curiosity, creativity and commitment to continuous improvement.",
  },
  resume: {
    eyebrow: "Resume",
    line1: "My Journey.",
    line2: "My Professional Profile.",
    description:
      "Get a closer look at my education, experience, skills and professional background. Explore my resume to understand my journey and the value I bring to digital projects.",
  },
  contact: {
    eyebrow: "Founder Contact",
    line1: "Let's Connect.",
    line2: "Let's Create New Opportunities.",
    description:
      "I'm always open to meaningful conversations, professional opportunities and creative collaborations. Have something in mind? I'd be happy to hear from you.",
  },
};

export default function FounderPage({ section, onNavigate }: FounderPageProps) {
  const seo = SEO_BY_SECTION[section];
  const hero = HERO_BY_SECTION[section];
  usePageSeo({
    title: seo.title,
    description: seo.desc,
    path: seo.path,
  });

  const isResume = section === "resume";

  return (
    <div className={isResume ? "bg-[#F6F8FC]" : "bg-[#05070D]"}>
      {isResume ? (
        /* Light Resume Banner */
        <section className="relative bg-gradient-to-br from-[#F4F7FF] via-[#EEF3FF] to-[#E2EAFF] text-[#0E1320] pt-28 pb-10 sm:pt-36 sm:pb-12 border-b border-[#D5DFF5] print:hidden overflow-hidden">
          <div className="relative max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <Breadcrumbs
                  tone="light"
                  onNavigate={onNavigate}
                  items={[
                    { label: "MohanInsights Agency", href: "/" },
                    { label: "Founder Portfolio", href: "/founder" },
                    { label: "Resume" },
                  ]}
                />
                <p className="text-xs sm:text-sm font-medium text-[#2F5BFF] pt-1">{hero.eyebrow}</p>
                <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] leading-[1.07] text-[#0E1320]">
                  {hero.line1}
                  <br />
                  {hero.line2}
                </h1>
                <p className="font-sans text-base text-[#4D5A72] leading-[1.65] max-w-lg">
                  {hero.description}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={BRAND.resumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2F5BFF] hover:bg-[#1F44D6] text-white font-sans font-semibold text-sm transition-colors"
                  >
                    Download Resume
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/founder/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/founder/contact");
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#CBD5E8] bg-white hover:border-[#2F5BFF]/60 text-[#0E1320] font-sans font-semibold text-sm transition-colors"
                  >
                    Contact Me
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ResumePreviewVisual />
              </div>
            </div>

            {/* Sub-navigation Tabs */}
            <nav
              aria-label="Founder portfolio sections"
              className="mt-10 flex items-center gap-1 overflow-x-auto pb-1 border-t border-[#D5DFF5] pt-5"
            >
              {FOUNDER_TABS.map((tab) => {
                const isActive = section === tab.key;
                return (
                  <a
                    key={tab.key}
                    href={tab.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(tab.href);
                    }}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-[#2F5BFF] text-white"
                        : "text-[#42506A] hover:text-[#0E1320] hover:bg-white/70"
                    }`}
                  >
                    {tab.label}
                  </a>
                );
              })}
            </nav>
          </div>
        </section>
      ) : (
        /* Cobalt-to-Soft-Navy Founder Split Banner */
        <section className="relative bg-gradient-to-br from-[#0F2A7A] via-[#1C3FB8] to-[#0B1229] text-[#F5F7FF] pt-28 pb-10 sm:pt-36 sm:pb-12 border-b border-white/[0.1] print:hidden overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(147,174,255,0.28)_0%,transparent_70%)] pointer-events-none"
          />
          <div className="relative max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <Breadcrumbs
                  tone="dark"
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

                <p className="text-xs sm:text-sm font-medium text-[#BFD2FF] pt-1">
                  {hero.eyebrow}
                </p>
                <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] leading-[1.07] text-white">
                  {hero.line1}
                  <br />
                  {hero.line2}
                </h1>
                <p className="font-sans text-base text-[#DCE6FF] leading-[1.65] max-w-lg">
                  {hero.description}
                </p>
                <div className="pt-2">
                  <a
                    href={section === "experience" ? "/founder/projects" : "/founder/experience"}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(
                        section === "experience" ? "/founder/projects" : "/founder/experience"
                      );
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#EEF3FF] text-[#142D85] font-sans font-semibold text-sm transition-colors"
                  >
                    {section === "experience" ? "View Projects" : "View My Experience"}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex lg:justify-end">
                <div className="relative w-56 sm:w-64 aspect-[4/5] rounded-3xl overflow-hidden border border-white/25 bg-[#0C142B] shadow-[0_28px_60px_-20px_rgba(4,10,36,0.7)]">
                  <img
                    src={FOUNDER.portrait}
                    alt={FOUNDER.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Sub-navigation Tabs */}
            <nav
              aria-label="Founder portfolio sections"
              className="mt-10 flex items-center gap-1 overflow-x-auto pb-1 border-t border-white/[0.14] pt-5"
            >
              {FOUNDER_TABS.map((tab) => {
                const isActive = section === tab.key;
                return (
                  <a
                    key={tab.key}
                    href={tab.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(tab.href);
                    }}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-white text-[#142D85] font-semibold"
                        : "text-[#DCE6FF] hover:text-white hover:bg-white/[0.12]"
                    }`}
                  >
                    {tab.label}
                  </a>
                );
              })}
            </nav>
          </div>
        </section>
      )}

      {/* Main Personal Brand Surface (Light) */}
      <section className="bg-[#F6F8FC] text-[#0E1320] py-16 sm:py-24 print:bg-white print:py-0">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          {section === "about" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <Reveal className="lg:col-span-7 space-y-6">
                <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#2F5BFF]">
                  Personal Bio
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em]">
                  Practical SEO Specialist Behind {BRAND.name}
                </h2>
                <p className="text-base sm:text-lg text-[#3F4C63] leading-relaxed">
                  {FOUNDER.summary}
                </p>
                <p className="text-base text-[#4D5A72] leading-relaxed">
                  Outside of day-to-day execution, I focus on sharpening technical site audit
                  documentation, studying English-market keyword nuances across the UK, UAE, and
                  USA, and maintaining clean, verifiable reporting inside Google Search Console.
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
                    Looking for agency SEO, technical audits, or digital growth services?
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
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em]">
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
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em]">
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
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em]">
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
                          Open case study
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
                  <h2 className="font-display font-bold text-3xl tracking-[-0.025em]">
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
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em]">
                  Connect Directly With {FOUNDER.name}
                </h2>
                <p className="text-base text-[#4D5A72] leading-relaxed">
                  Open to remote SEO collaborations, freelance projects, and international agency
                  partnerships across the UK, UAE, USA, and India.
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
                  <p className="font-medium text-sm text-[#0E1320]">Start a chat</p>
                </a>

                <a
                  href={BRAND.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-[#DCE2EE] bg-white hover:border-[#2F5BFF]/50 p-6 space-y-2 transition-colors"
                >
                  <ArrowRight className="w-5 h-5 text-[#2F5BFF]" aria-hidden="true" />
                  <p className="text-xs text-[#64728A]">Upwork</p>
                  <p className="font-medium text-sm text-[#0E1320]">View freelance profile</p>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
