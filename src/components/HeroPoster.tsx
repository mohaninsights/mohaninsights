import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";

// @ts-ignore
import mohanPortrait from "../assets/images/mohan_portrait_1782472920337_1782473530886.jpg";

interface HeroPosterProps {
  onBtnClick: (id: string) => void;
  onResumeClick: () => void;
}

const UPWORK_URL = "https://www.upwork.com/freelancers/~01857b4ffa572b2815?mp_source=share";

export default function HeroPoster({ onBtnClick, onResumeClick }: HeroPosterProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-[calc(100svh-4rem)] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 flex items-center overflow-hidden"
    >
      {/* Restrained ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[34rem] h-[34rem] rounded-full bg-[var(--accent-blue)]/[0.06] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[28rem] h-[28rem] rounded-full bg-[var(--accent-violet)]/[0.05] blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Positioning & Conversion */}
          <div className="lg:col-span-7 space-y-7 text-left">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]"
            >
              Mohan Kumar <span className="mx-2 text-white/25">·</span> SEO Executive &amp; Freelancer
            </motion.p>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-[2.35rem] sm:text-5xl lg:text-[3.5rem] xl:text-[3.85rem] leading-[1.08] tracking-[-0.025em] text-[var(--text-main)] text-balance"
            >
              Helping Businesses Grow Through Smarter SEO Strategies.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
              className="text-base sm:text-lg leading-relaxed text-[var(--text-sub)] max-w-xl"
            >
              I help businesses improve organic visibility, strengthen search performance, and build sustainable growth through data-driven SEO.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <button
                type="button"
                onClick={() => onBtnClick("case-study")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--accent-blue)] hover:bg-[#6189ff] text-white font-display font-semibold text-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                View My Work
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onBtnClick("contact")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/25 text-[var(--text-main)] font-display font-semibold text-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Let&apos;s Work Together
              </button>
            </motion.div>

            {/* Quiet utility links & remote market line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 max-w-xl"
            >
              <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[var(--text-sub)]">
                <a
                  href={UPWORK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0"
                >
                  Upwork
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                </a>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0"
                >
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                </a>
                <button
                  type="button"
                  onClick={onResumeClick}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[var(--accent-blue)]" />
                  View Resume
                </button>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
            >
              Remote Worldwide <span className="mx-2 text-white/20">/</span> UK · UAE · USA · International SMBs
            </motion.p>
          </div>

          {/* Right Column — Natural Editorial Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px]">
              {/* Subtle geometric depth frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] border border-white/[0.06] bg-gradient-to-br from-[var(--accent-blue)]/[0.06] via-transparent to-[var(--accent-violet)]/[0.06] -z-10"
              />

              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 bg-[var(--bg-card)] shadow-[0_24px_64px_rgba(0,0,0,0.55)]">
                <img
                  src={mohanPortrait}
                  alt="Portrait of Mohan Kumar, SEO Executive and freelancer based in Delhi, India"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                />
                {/* Soft bottom scrim for crisp caption legibility */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#090B10] via-[#090B10]/65 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display font-semibold text-base text-[var(--text-main)] leading-tight">
                      Mohan Kumar
                    </p>
                    <p className="text-xs text-[var(--text-sub)] mt-0.5">
                      Delhi, India · Available for freelance SEO
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
