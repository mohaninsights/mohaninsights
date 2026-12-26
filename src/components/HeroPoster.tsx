import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  Mail,
  Search,
  TrendingUp,
  Globe2,
} from "lucide-react";

// @ts-ignore
import mohanPortrait from "../assets/images/mohan_portrait_1782472920337_1782473530886.jpg";

interface HeroPosterProps {
  onBtnClick: (id: string) => void;
  onResumeClick: () => void;
}

const UPWORK_URL = "https://www.upwork.com/freelancers/~01857b4ffa572b2815?mp_source=share";
const EMAIL_URL = "mailto:mohankaka172004@gmail.com?subject=SEO%20Enquiry%20-%20MohanInsights";

export default function HeroPoster({ onBtnClick, onResumeClick }: HeroPosterProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-[calc(100svh-4rem)] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 flex items-center overflow-hidden"
    >
      {/* Subtle architectural grid & cinematic atmospheric light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,#000_25%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-[2%] w-[42rem] h-[42rem] rounded-full bg-[#3D6BFF]/[0.16] blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[32rem] h-[32rem] rounded-full bg-[#7258FF]/[0.12] blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Positioning & CTAs */}
          <div className="lg:col-span-7 space-y-7 text-left">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="kicker-rule font-mono text-xs uppercase tracking-[0.18em] text-[#9EB8FF]"
            >
              <span>SEO Executive · Digital Marketer</span>
            </motion.p>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-[2.3rem] sm:text-5xl lg:text-[3.6rem] xl:text-[4rem] leading-[1.06] tracking-[-0.025em] text-[var(--text-main)] text-balance"
            >
              Helping Businesses Grow Through Smarter{" "}
              <span className="bg-gradient-to-r from-[#5B8EFF] via-[#7A8BFF] to-[#9878FF] bg-clip-text text-transparent">
                SEO Strategies.
              </span>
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
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#3664FF] to-[#5F6BFF] hover:brightness-110 text-white font-display font-semibold text-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_10px_34px_rgba(61,107,255,0.42)]"
              >
                View SEO Case Studies
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onBtnClick("contact")}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#6E91FF]/35 bg-[#0C101D]/60 hover:bg-[#131A30] hover:border-[#6E91FF]/60 text-[var(--text-main)] font-display font-semibold text-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Discuss Your SEO Project
              </button>
            </motion.div>

            {/* Verified Profiles & Utility Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-x-6 gap-y-3 max-w-xl text-sm font-medium text-[var(--text-sub)]"
            >
              <a
                href={UPWORK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0"
              >
                Upwork Profile
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-blue)]" />
              </a>
              <a
                href={EMAIL_URL}
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-3.5 h-3.5 text-[var(--accent-violet)]" />
                Email Directly
              </a>
              <button
                type="button"
                onClick={onResumeClick}
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[var(--accent-blue)]" />
                View Resume
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
            >
              Remote Collaboration <span className="mx-2 text-white/20">/</span> UK · USA · UAE · Canada · Worldwide
            </motion.p>
          </div>

          {/* Right Column: Cinematic Portrait Composition with Floating Real Analytics */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[420px]">
              {/* Back-lighting gradient rim */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-[#3D6BFF]/28 via-[#5D7BFF]/10 to-[#7258FF]/28 blur-3xl -z-10"
              />
              {/* Sweeping orbital light arc matching moodboard feel */}
              <svg
                aria-hidden="true"
                viewBox="0 0 500 560"
                className="pointer-events-none hidden sm:block absolute -inset-x-14 -bottom-8 w-[calc(100%+7rem)] h-auto -z-0 opacity-90"
              >
                <defs>
                  <linearGradient id="heroOrbitArc" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3D6BFF" stopOpacity="0" />
                    <stop offset="35%" stopColor="#5D8EFF" stopOpacity="0.9" />
                    <stop offset="70%" stopColor="#7258FF" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#7258FF" stopOpacity="0" />
                  </linearGradient>
                  <filter id="heroArcGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <ellipse
                  cx="250"
                  cy="380"
                  rx="235"
                  ry="74"
                  transform="rotate(-14 250 380)"
                  fill="none"
                  stroke="url(#heroOrbitArc)"
                  strokeWidth="2.4"
                  filter="url(#heroArcGlow)"
                />
              </svg>

              {/* Real Portrait Card */}
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-[#6E91FF]/25 bg-[var(--bg-card)] shadow-[0_28px_80px_rgba(0,0,0,0.7),0_0_45px_rgba(61,107,255,0.14)] z-10">
                <img
                  src={mohanPortrait}
                  alt="Portrait of Mohan Kumar, SEO Executive and freelancer based in Delhi, India"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                {/* Soft electric rim + bottom legibility scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#090B10]/30 via-transparent to-[#4F7CFF]/12 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#090B10] via-[#090B10]/70 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display font-semibold text-base text-[var(--text-main)] leading-tight">
                      Mohan Kumar
                    </p>
                    <p className="text-xs text-[var(--text-sub)] mt-0.5">
                      Delhi, India · Available for SEO projects
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-white/[0.08] backdrop-blur-md border border-white/15 flex items-center justify-center text-[var(--accent-blue)] shrink-0">
                    <Search className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Floating Verified Search Console Snapshot Card (Desktop) */}
              <motion.div
                initial={{ opacity: 0, x: -14, y: 8 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.65, delay: 0.35, ease: "easeOut" }}
                className="hidden sm:block absolute -left-8 lg:-left-12 top-8 w-[196px] rounded-2xl border border-[#6E91FF]/30 bg-[#0B1020]/90 backdrop-blur-xl p-3.5 shadow-[0_18px_40px_rgba(0,0,0,0.6),0_0_24px_rgba(61,107,255,0.16)] z-20"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    GSC Snapshot · 6m
                  </span>
                  <TrendingUp className="w-3.5 h-3.5 text-[var(--accent-blue)]" aria-hidden="true" />
                </div>
                <p className="font-display font-bold text-xl text-[var(--text-main)] tabular-nums leading-none">
                  180K
                </p>
                <p className="text-[11px] text-[var(--text-sub)] mt-1 tabular-nums">
                  Organic clicks · 11.2M imp.
                </p>
                {/* Clean geometric sparkline reflecting upward trajectory */}
                <svg
                  viewBox="0 0 140 28"
                  className="w-full h-6 mt-2.5 overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="heroSpark" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#3D6BFF" />
                      <stop offset="100%" stopColor="#7258FF" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M2 24 C 24 22, 42 18, 62 15 C 86 11, 108 8, 138 3"
                    fill="none"
                    stroke="url(#heroSpark)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="138" cy="3" r="3" fill="#7258FF" />
                </svg>
              </motion.div>

              {/* Floating Markets Element (Desktop) */}
              <motion.div
                initial={{ opacity: 0, x: 14, y: -6 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.65, delay: 0.42, ease: "easeOut" }}
                className="hidden sm:flex items-center gap-2.5 absolute -right-5 lg:-right-8 bottom-24 rounded-2xl border border-[#6E91FF]/30 bg-[#0B1020]/90 backdrop-blur-xl px-4 py-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.6),0_0_24px_rgba(114,88,255,0.16)] z-20"
              >
                <div className="w-8 h-8 rounded-lg bg-[var(--accent-violet-soft)] text-[var(--accent-violet)] flex items-center justify-center shrink-0">
                  <Globe2 className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="leading-tight">
                  <p className="font-display font-semibold text-xs text-[var(--text-main)]">
                    Acharya Ganesh
                  </p>
                  <p className="text-[10px] text-[var(--text-muted)]">
                    Verified client project
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
