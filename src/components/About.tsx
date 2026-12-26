import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, FileText, MapPin, Globe2, Compass, Layers, BarChart3 } from "lucide-react";

// @ts-ignore
import mohanPortrait from "../assets/images/mohan_portrait_1782472920337_1782473530886.jpg";

interface AboutProps {
  onBtnClick: (sectionId: string) => void;
  onResumeClick: () => void;
}

const UPWORK_URL = "https://www.upwork.com/freelancers/~01857b4ffa572b2815?mp_source=share";

const APPROACH_PILLARS = [
  {
    icon: Compass,
    title: "Diagnosis before action",
    text: "Inspect crawlability, indexation, and Search Console query data before suggesting content or link changes.",
  },
  {
    icon: Layers,
    title: "Clean structural work",
    text: "Align titles, headings, internal links, and page copy around genuine buyer intent — without keyword stuffing.",
  },
  {
    icon: BarChart3,
    title: "Plain-English reporting",
    text: "Track clicks, impressions, CTR, and priority fixes clearly so business owners always understand progress.",
  },
];

export default function About({ onBtnClick, onResumeClick }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-24 lg:py-28 relative overflow-hidden border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Portrait & Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[var(--bg-card)] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="aspect-[5/4] overflow-hidden relative">
                <img
                  src={mohanPortrait}
                  alt="Mohan Kumar — SEO Executive based in Delhi, India"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D111A] via-transparent to-[#4F7CFF]/10"
                />
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-[var(--text-main)]">
                    Mohan Kumar
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-sub)] mt-0.5">
                    SEO Executive · Acharya Ganesh · Previously ThinkBizz Hightech
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.07] space-y-2.5 text-sm text-[var(--text-sub)]">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-[var(--accent-blue)] shrink-0" aria-hidden="true" />
                    <span>Delhi, India</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Globe2 className="w-4 h-4 text-[var(--accent-violet)] shrink-0" aria-hidden="true" />
                    <span>Working remotely with UK, USA, UAE &amp; global teams</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative & Approach */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.06, ease: "easeOut" }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="space-y-3">
              <p className="kicker-rule font-mono text-xs uppercase tracking-[0.18em] text-[#9EB8FF]">
                <span>About Me</span>
              </p>
              <h2
                id="about-heading"
                className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-[-0.02em] leading-[1.12] text-[var(--text-main)] text-balance"
              >
                Focused, hands-on SEO built on clean fundamentals.
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[var(--text-sub)] max-w-2xl">
              <p>
                I&apos;m Mohan Kumar, an SEO Executive operating under{" "}
                <span className="text-[var(--text-main)] font-medium">MohanInsights</span>. My experience comes from hands-on SEO execution rather than theory — starting as an SEO Intern at ThinkBizz Hightech and progressing to managing daily search optimization work at Acharya Ganesh (Divine Astro Vastu Science LLP).
              </p>
              <p>
                I focus on the fundamentals that compound steadily: keyword research, on-page structure, internal linking, off-page citations, technical audits, and honest monitoring inside Google Search Console and Google Analytics. I communicate clearly in straightforward English so founders and agency partners know exactly what is changing and why.
              </p>
              <p>
                I am actively expanding into international SEO and partnering with small businesses and agencies across the UK, USA, UAE, and Canada looking for dependable, detail-oriented organic search support.
              </p>
            </div>

            {/* 3-Column Approach Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-white/[0.08]">
              {APPROACH_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="pt-4 space-y-2">
                    <div className="w-9 h-9 rounded-lg bg-[var(--accent-blue-soft)] text-[var(--accent-blue)] flex items-center justify-center">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-semibold text-sm text-[var(--text-main)]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-sub)] leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onBtnClick("experience")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-sm font-display font-semibold text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Experience &amp; Education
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
        </div>
      </div>
    </section>
  );
}
