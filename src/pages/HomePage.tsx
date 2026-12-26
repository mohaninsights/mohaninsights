import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { collection, getDocs, limit, query, where } from "firebase/firestore";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import {
  AGENCY_MEDIA,
  BRAND,
  CASE_STUDIES,
  FOUNDER,
  PROCESS_STEPS,
  SERVICES,
  WHY_PILLARS,
} from "../data/agencyData";
import { db } from "../lib/firebase";
import { usePageSeo } from "../lib/seo";
import type { BlogPost } from "../admin/types";
import { HeroTiltVisual, Reveal } from "../components/agency/AgencyUI";
import CtaSection from "../components/agency/CtaSection";

interface HomePageProps {
  onNavigate: (href: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [insights, setInsights] = useState<BlogPost[]>([]);
  const [insightsLoaded, setInsightsLoaded] = useState(false);

  usePageSeo({
    title: "MohanInsights — Digital Growth Agency | SEO, Content & Web Solutions",
    description:
      "MohanInsights is a digital growth agency combining strategic thinking, SEO execution, content marketing, and clean web solutions for businesses in India, UK, UAE, and USA.",
    path: "/",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: BRAND.name,
      url: BRAND.siteUrl,
      email: BRAND.email,
      telephone: BRAND.phone,
      founder: {
        "@type": "Person",
        name: BRAND.founder,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Delhi",
        addressCountry: "IN",
      },
    },
  });

  useEffect(() => {
    let active = true;
    async function loadLatest() {
      try {
        const q = query(
          collection(db, "blogPosts"),
          where("status", "==", "Published"),
          limit(6)
        );
        const snap = await getDocs(q);
        if (!active) return;
        const rows = snap.docs.map((d) => d.data() as BlogPost);
        rows.sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
        setInsights(rows.slice(0, 3));
      } catch {
        if (active) setInsights([]);
      } finally {
        if (active) setInsightsLoaded(true);
      }
    }
    void loadLatest();
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      {/* 1. HERO — DARK */}
      <section className="relative bg-[#05070D] text-[#F5F7FF] pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_74%_42%,rgba(47,91,255,0.18),rgba(108,78,255,0.08)_48%,transparent_78%)] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-40 -left-32 w-[480px] h-[480px] rounded-full bg-[#2F5BFF]/[0.07] blur-3xl pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm font-medium tracking-[0.04em] text-[#8CA8FF]"
              >
                MohanInsights · Digital Growth Agency
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-bold text-[clamp(2.35rem,5vw,4.15rem)] leading-[1.06] tracking-[-0.03em] text-white"
              >
                Digital Growth, Designed to Move Businesses Forward.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg text-[#C1CBE0] leading-[1.68] max-w-xl"
              >
                We combine strategic thinking, creative execution and digital expertise to help businesses build stronger online visibility and sustainable growth.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="pt-2 flex flex-wrap items-center gap-4"
              >
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/services");
                  }}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2F5BFF] hover:bg-[#4970FF] text-white font-display font-semibold text-sm sm:text-[15px] transition-colors whitespace-nowrap"
                >
                  Explore Our Services
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/contact");
                  }}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 hover:border-white/40 hover:bg-white/[0.06] text-white font-display font-semibold text-sm sm:text-[15px] transition-colors whitespace-nowrap"
                >
                  Let&apos;s Talk
                </a>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="pt-4 text-xs sm:text-sm text-[#8B98B5]"
              >
                Serving growing brands across India, the UK, UAE, and USA
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <HeroTiltVisual
                src={AGENCY_MEDIA.hero3d}
                alt="Abstract sculpted dark glass rings illuminated with electric blue and soft violet light"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. AGENCY INTRODUCTION — LIGHT */}
      <section className="bg-[#F6F7FB] text-[#0E1320] py-20 sm:py-28 border-b border-[#DFE4EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-[#2F5BFF]">About MohanInsights</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.15]">
                Practical digital growth built on search clarity.
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-lg sm:text-xl text-[#2C364B] leading-[1.65] font-normal">
                MohanInsights is an independent digital growth agency based in Delhi, India. We partner with small businesses, startups, and international teams to strengthen search visibility, sharpen website structure, and turn organic discovery into real conversations.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#DFE4EF]">
                <div>
                  <p className="font-display font-semibold text-base text-[#0E1320]">Search First</p>
                  <p className="text-sm text-[#526078] mt-1 leading-relaxed">
                    Every content and web decision aligns with real buyer queries and crawl health.
                  </p>
                </div>
                <div>
                  <p className="font-display font-semibold text-base text-[#0E1320]">Clear Scope</p>
                  <p className="text-sm text-[#526078] mt-1 leading-relaxed">
                    Honest recommendations separating on-page SEO, content work, and developer tasks.
                  </p>
                </div>
                <div>
                  <p className="font-display font-semibold text-base text-[#0E1320]">Global Reach</p>
                  <p className="text-sm text-[#526078] mt-1 leading-relaxed">
                    Structured remote collaboration tailored to India, UK, UAE, and USA markets.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. SERVICES — LIGHT (CRISP WHITE) */}
      <section className="bg-white text-[#0E1320] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-14">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#2F5BFF]">Our Services</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-[-0.03em] leading-[1.1]">
                Capabilities designed for steady online visibility
              </h2>
            </div>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/services");
              }}
              className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[#2F5BFF] hover:text-[#1F44CC] transition-colors shrink-0"
            >
              View all services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((srv, idx) => (
              <Reveal key={srv.id} delay={idx * 0.05}>
                <a
                  href={`/services#${srv.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services#${srv.id}`);
                  }}
                  className="group h-full flex flex-col justify-between p-7 rounded-2xl bg-[#F8F9FD] border border-[#E2E7F2] hover:border-[#2F5BFF]/50 hover:bg-white transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium text-[#64728A] tabular-nums">
                        {srv.number}
                      </span>
                      <span className="w-9 h-9 rounded-full border border-[#D4DCEE] group-hover:border-[#2F5BFF] group-hover:bg-[#2F5BFF] text-[#2F5BFF] group-hover:text-white flex items-center justify-center transition-colors">
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#0E1320] leading-snug">
                      {srv.title}
                    </h3>
                    <p className="text-sm text-[#526078] leading-relaxed">{srv.shortDesc}</p>
                  </div>
                  <span className="mt-6 pt-4 border-t border-[#E6EAF3] text-xs font-display font-semibold text-[#2F5BFF] inline-flex items-center gap-1.5">
                    Explore capability
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED CASE STUDIES — DARK */}
      <section className="bg-[#070B16] text-[#F5F7FF] py-20 sm:py-28 border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-14">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#8CA8FF]">
                Featured Case Studies
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-[-0.03em] leading-[1.1] text-white">
                Documented SEO work and verified snapshots
              </h2>
              <p className="text-sm sm:text-base text-[#A9B6D1] leading-relaxed">
                Real Google Search Console comparisons alongside our clearly labelled onboarding audit framework. No fabricated metrics or logos.
              </p>
            </div>
            <a
              href="/case-studies"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/case-studies");
              }}
              className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[#8CA8FF] hover:text-white transition-colors shrink-0"
            >
              All case studies
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CASE_STUDIES.map((cs, idx) => (
              <Reveal key={cs.slug} delay={idx * 0.06}>
                <article className="h-full rounded-2xl border border-white/[0.09] bg-[#0C1222] overflow-hidden flex flex-col justify-between group hover:border-[#4F77FF]/45 transition-colors">
                  <div>
                    <div className="aspect-[16/10] bg-[#060913] overflow-hidden border-b border-white/[0.07]">
                      <img
                        src={cs.heroImage}
                        alt={`${cs.client} — ${cs.industry}`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 space-y-4">
                      <p className="text-xs text-[#8CA8FF]">
                        {cs.isIllustrative ? "Illustrative Framework" : cs.industry}
                        <span className="mx-2 text-white/20">·</span>
                        <span className="text-[#8B98B5]">{cs.client}</span>
                      </p>
                      <h3 className="font-display font-bold text-xl text-white leading-snug">
                        {cs.title}
                      </h3>
                      <p className="text-sm text-[#A9B6D1] leading-relaxed">{cs.summary}</p>

                      {cs.metrics && (
                        <div className="pt-4 border-t border-white/[0.07] grid grid-cols-2 gap-4">
                          {cs.metrics.slice(0, 2).map((m) => (
                            <div key={m.label}>
                              <p className="font-mono font-semibold text-lg text-white tabular-nums">
                                {m.current}
                              </p>
                              <p className="text-[11px] text-[#8B98B5]">
                                {m.label} (from {m.previous})
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <a
                      href={`/case-studies/${cs.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/case-studies/${cs.slug}`);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#8CA8FF] hover:text-white transition-colors"
                    >
                      Read case study
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR PROCESS — LIGHT */}
      <section className="bg-[#F6F7FB] text-[#0E1320] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-14">
          <Reveal className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[#2F5BFF]">Our Process</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-[-0.03em] leading-[1.1]">
              A disciplined four-step growth workflow
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-8 right-8 h-px bg-[#D5DCEB]"
            />
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.08} className="relative space-y-4">
                <div className="w-12 h-12 rounded-full bg-white border border-[#CED7EB] text-[#2F5BFF] font-mono text-sm font-semibold flex items-center justify-center tabular-nums relative z-10 shadow-xs">
                  {step.number}
                </div>
                <h3 className="font-display font-bold text-xl text-[#0E1320]">{step.title}</h3>
                <p className="text-sm text-[#526078] leading-relaxed">{step.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY MOHANINSIGHTS — DARK */}
      <section className="bg-[#070B16] text-[#F5F7FF] py-20 sm:py-28 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 space-y-4 lg:sticky lg:top-28">
              <p className="text-xs sm:text-sm font-semibold text-[#8CA8FF]">
                Why MohanInsights
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.12] text-white">
                Honest execution over agency hype.
              </h2>
              <p className="text-sm sm:text-base text-[#A9B6D1] leading-relaxed">
                We focus on clean fundamentals, clear documentation, and measurable search performance — avoiding unrealistic ranking guarantees or inflated vanity dashboards.
              </p>
            </Reveal>

            <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {WHY_PILLARS.map((pillar, idx) => (
                <Reveal
                  key={pillar.title}
                  delay={idx * 0.05}
                  className="py-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8"
                >
                  <span className="font-mono text-xs text-[#8CA8FF] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display font-semibold text-lg text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#A9B6D1] leading-relaxed">{pillar.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FOUNDER INTRODUCTION — LIGHT */}
      <section className="bg-[#F6F7FB] text-[#0E1320] py-20 sm:py-28 border-b border-[#DFE4EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div className="aspect-[4/4] max-w-md rounded-2xl overflow-hidden border border-[#DFE4EF] bg-white">
                <img
                  src={FOUNDER.portrait}
                  alt="Mohan Kumar — Founder of MohanInsights"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-7 space-y-5">
              <p className="text-xs sm:text-sm font-semibold text-[#2F5BFF]">Meet the Founder</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.12]">
                Founded by {FOUNDER.name}
              </h2>
              <p className="text-sm font-medium text-[#526078]">
                {FOUNDER.role} · {FOUNDER.location}
              </p>
              <p className="text-base text-[#364155] leading-[1.7] max-w-2xl">
                {FOUNDER.summary}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="/founder"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/founder");
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E1320] hover:bg-[#1E2942] text-white font-display font-semibold text-sm transition-colors"
                >
                  View Founder Portfolio
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/founder/resume"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/founder/resume");
                  }}
                  className="text-sm font-display font-semibold text-[#2F5BFF] hover:text-[#1D40BD] transition-colors"
                >
                  View Resume
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. LATEST INSIGHTS — LIGHT (CRISP WHITE) */}
      <section className="bg-white text-[#0E1320] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#2F5BFF]">Latest Insights</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.1]">
                Practical SEO guides and agency notes
              </h2>
            </div>
            <a
              href="/insights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/insights");
              }}
              className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[#2F5BFF] hover:text-[#1D40BD] transition-colors shrink-0"
            >
              Browse all insights
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </Reveal>

          {!insightsLoaded ? (
            <div className="py-12 text-sm text-[#64728A]">Loading published articles...</div>
          ) : insights.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CFD7E8] bg-[#F8F9FD] p-10 text-center space-y-2.5">
              <BookOpen className="w-8 h-8 text-[#2F5BFF] mx-auto" />
              <p className="font-display font-semibold text-base text-[#0E1320]">
                New insights coming soon
              </p>
              <p className="text-sm text-[#64728A] max-w-md mx-auto">
                Published articles from our editorial workflow appear here automatically.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {insights.map((post, idx) => (
                <Reveal key={post.id} delay={idx * 0.05}>
                  <a
                    href={`/insights/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/insights/${post.slug}`);
                    }}
                    className="group h-full flex flex-col justify-between p-6 rounded-2xl border border-[#E2E7F2] bg-[#F9FAFD] hover:border-[#2F5BFF]/45 hover:bg-white transition-all"
                  >
                    <div className="space-y-3">
                      <p className="text-xs text-[#64728A]">
                        <span className="font-medium text-[#2F5BFF]">{post.category}</span>
                        <span className="mx-2 text-[#CBD3E3]">·</span>
                        <span className="font-mono tabular-nums">{post.updatedAt}</span>
                      </p>
                      <h3 className="font-display font-bold text-lg text-[#0E1320] leading-snug group-hover:text-[#2F5BFF] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-[#526078] leading-relaxed line-clamp-3">
                        {post.metaDescription || post.content}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#2F5BFF]">
                      Read more
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 9. FINAL CTA — DARK */}
      <CtaSection onNavigate={onNavigate} />
    </>
  );
}
