import { motion } from "motion/react";
import { Calendar, Check, GraduationCap, Briefcase } from "lucide-react";

// @ts-ignore
import acharyaGaneshLogo from "../assets/images/acharya_ganesh_logo_1783166489996.jpg";

interface ExperienceItem {
  company: string;
  brandNote?: string;
  role: string;
  period: string;
  logoType: "divine" | "thinkbizz";
  responsibilities: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Divine Astro Vastu Science LLP",
    brandNote: "Acharya Ganesh",
    role: "SEO Executive",
    period: "August 2025 – August 2026",
    logoType: "divine",
    responsibilities: [
      "Managed day-to-day website SEO operations across on-page, off-page, and technical workstreams.",
      "Conducted keyword research and competitor benchmarking to guide service and informational pages.",
      "Performed technical SEO audits to identify crawl errors, broken links, and speed bottlenecks.",
      "Optimized landing page metadata, headings, and internal linking structure.",
      "Tracked organic clicks, impressions, CTR, and average position in Google Search Console and GA4.",
    ],
  },
  {
    company: "ThinkBizz Hightech",
    role: "SEO Intern",
    period: "December 2024 – June 2025",
    logoType: "thinkbizz",
    responsibilities: [
      "Executed off-page SEO activities including directory listings and business citation submissions.",
      "Built contextual backlink opportunities to support domain authority and indexation.",
      "Assisted the marketing team with keyword discovery and content optimization for landing pages.",
    ],
  },
];

const EDUCATION = [
  {
    degree: "BA Programme",
    institution: "School of Open Learning, University of Delhi",
    period: "Graduated 2025",
    level: "Undergraduate Degree",
  },
  {
    degree: "Diploma in Digital Marketing",
    institution: "IICS Institute, Nirman Vihar",
    period: "Completed 2024",
    level: "1-Year Diploma",
  },
  {
    degree: "Senior Secondary High School",
    institution: "Central Board of Secondary Education (CBSE)",
    period: "Completed 2022",
    level: "High School",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 sm:py-24 lg:py-28 relative overflow-hidden border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-20">
        {/* Work Experience Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          <div className="lg:col-span-4 space-y-3 lg:self-start lg:sticky lg:top-28">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-blue)] inline-flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
              Experience
            </p>
            <h2
              id="experience-heading"
              className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.12] text-[var(--text-main)]"
            >
              Professional timeline
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-sub)] leading-relaxed">
              Practical progression from SEO internship work into day-to-day organic search execution.
            </p>
          </div>

          <div className="lg:col-span-8 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[15px] top-4 bottom-4 w-px bg-white/[0.1]"
            />

            <div className="space-y-8">
              {EXPERIENCES.map((exp, idx) => (
                <motion.article
                  key={exp.company}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: "easeOut" }}
                  className="relative sm:pl-12"
                >
                  <span
                    aria-hidden="true"
                    className={`hidden sm:block absolute left-[10px] top-8 w-[11px] h-[11px] rounded-full border-2 border-[var(--bg-main)] ${
                      idx === 0 ? "bg-[var(--accent-blue)]" : "bg-[var(--accent-violet)]"
                    }`}
                  />

                  <div className="surface-card p-6 sm:p-7 space-y-5 hover:border-white/[0.14] transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-white/[0.06]">
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
                          {exp.logoType === "divine" ? (
                            <img
                              src={acharyaGaneshLogo}
                              alt="Acharya Ganesh — Divine Astro Vastu Science LLP logo"
                              className="w-full h-full object-cover rounded-lg"
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="flex flex-col items-center justify-center text-center leading-none">
                              <span className="font-sans font-extrabold text-[11px] text-slate-900 tracking-tight">
                                Think<span className="text-violet-700">Bizz</span>
                              </span>
                              <span className="text-[6px] font-mono font-bold text-slate-500 uppercase tracking-widest mt-1">
                                Hightech
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="space-y-1">
                          <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text-main)] leading-snug">
                            {exp.company}
                            {exp.brandNote && (
                              <span className="text-[var(--text-muted)] font-normal text-base">
                                {" "}
                                ({exp.brandNote})
                              </span>
                            )}
                          </h3>
                          <p className="text-sm font-medium text-[var(--accent-blue)]">
                            {exp.role}
                          </p>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] tabular-nums whitespace-nowrap shrink-0">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        {exp.period}
                      </div>
                    </div>

                    <ul className="space-y-2.5 text-sm text-[var(--text-sub)] leading-relaxed">
                      {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[var(--accent-blue)] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        {/* Education Timeline */}
        <div
          id="education"
          className="pt-16 border-t border-white/[0.06] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14"
        >
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-violet)] inline-flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              Education
            </p>
            <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[var(--text-main)]">
              Academic background
            </h3>
            <p className="text-sm text-[var(--text-sub)] leading-relaxed">
              Verified qualifications supporting systematic research and digital marketing foundations.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {EDUCATION.map((item) => (
              <div
                key={item.degree}
                className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6"
              >
                <div className="space-y-1">
                  <h4 className="font-display font-semibold text-base sm:text-lg text-[var(--text-main)]">
                    {item.degree}
                  </h4>
                  <p className="text-sm text-[var(--text-sub)]">
                    {item.institution}
                    <span className="mx-2 text-white/20">·</span>
                    <span className="text-[var(--text-muted)]">{item.level}</span>
                  </p>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums whitespace-nowrap shrink-0">
                  {item.period}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
