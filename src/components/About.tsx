import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, GraduationCap, MapPin, Globe2, FileText } from "lucide-react";
import ThreeGlobe from "./ThreeGlobe";

interface AboutProps {
  onBtnClick: (sectionId: string) => void;
  onResumeClick: () => void;
}

const EDUCATION = [
  {
    degree: "Bachelor of Arts (BA)",
    institution: "Delhi University",
    period: "Graduated 2025",
    level: "Undergraduate",
  },
  {
    degree: "Diploma in Digital Marketing",
    institution: "Indian Institution of Computer Science",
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

const UPWORK_URL = "https://www.upwork.com/freelancers/~01857b4ffa572b2815?mp_source=share";

export default function About({ onBtnClick, onResumeClick }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-24 lg:py-28 relative overflow-hidden border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Row: Narrative + Subtle 3D International Globe */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-blue)]">
                About Me
              </p>
              <h2
                id="about-heading"
                className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-[-0.02em] leading-[1.12] text-[var(--text-main)]"
              >
                Focused, hands-on SEO built on clean fundamentals
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[var(--text-sub)] max-w-2xl">
              <p>
                I&apos;m Mohan Kumar, an SEO Executive based in Delhi, India, working under the brand{" "}
                <span className="text-[var(--text-main)] font-medium">MohanInsights</span>. My background comes from practical day-to-day SEO execution rather than theory — starting as an SEO Intern at ThinkBizz Hightech and progressing into managing full-scope website SEO at Acharya Ganesh (Divine Astro Vastu Science LLP).
              </p>
              <p>
                My work centres on the essentials that compound over time: structured keyword research, clean on-page optimization, technical health audits, internal linking, local visibility, and transparent reporting inside Google Search Console and Google Analytics. I communicate clearly in plain English so business owners always know what is being worked on and why.
              </p>
              <p>
                I am actively expanding my work with international businesses and digital marketing agencies across the UK, UAE, and USA who want a reliable, detail-oriented SEO specialist for ongoing execution or targeted audits.
              </p>
            </div>

            {/* Quiet Fact Line */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-sub)]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[var(--accent-blue)] shrink-0" aria-hidden="true" />
                Delhi, India
              </span>
              <span className="inline-flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-[var(--accent-violet)] shrink-0" aria-hidden="true" />
                Serving UK, UAE, US &amp; global teams remotely
              </span>
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onBtnClick("experience")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-sm font-display font-semibold text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Experience
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onResumeClick}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/10 hover:border-white/25 text-sm font-display font-semibold text-[var(--text-sub)] hover:text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[var(--accent-blue)]" />
                Open Resume
              </button>

              <a
                href={UPWORK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-sub)] hover:text-[var(--text-main)] transition-colors px-2 whitespace-nowrap shrink-0"
              >
                Upwork Profile
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Subtle Interactive 3D Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="surface-card p-5 sm:p-6">
              <div className="relative w-full aspect-square max-w-[340px] mx-auto">
                <ThreeGlobe />
              </div>
              <div className="mt-4 pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
                <span className="font-medium text-[var(--text-main)]">
                  International Collaboration
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  Delhi · Dubai · London · New York
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Dedicated Education Subsection — Always Visible */}
        <div
          id="education"
          className="mt-16 lg:mt-20 pt-12 border-t border-white/[0.06] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
        >
          <div className="lg:col-span-4 space-y-2">
            <div className="inline-flex items-center gap-2 text-[var(--accent-violet)]">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.18em]">
                Education
              </span>
            </div>
            <h3 className="font-display font-semibold text-2xl text-[var(--text-main)] tracking-tight">
              Academic Foundation
            </h3>
            <p className="text-sm text-[var(--text-sub)] leading-relaxed">
              Formal study in digital marketing alongside an undergraduate degree from Delhi University.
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
