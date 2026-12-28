import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { collection, getDocs, limit, query, where } from "firebase/firestore";
import {
  ArrowRight,
  BookOpen,
  Code2,
  FilePenLine,
  Globe2,
  Laptop,
  MessagesSquare,
  Search,
  Sparkles,
  Target,
} from "lucide-react";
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
import { usePageContent, usePublicCms } from "../lib/publicCms";
import type { BlogPost } from "../admin/types";
import { ProjectFrame, Reveal } from "../components/agency/AgencyUI";
import {
  GlassMiniBarsVisual,
  GlassSearchLensVisual,
  HomeGrowthVisual,
} from "../components/agency/BannerVisuals";
import CtaSection from "../components/agency/CtaSection";

const INTRO_PILLARS = [
  {
    title: "Search First",
    desc: "Decisions grounded in real buyer queries.",
    icon: Search,
    href: "/services#seo",
  },
  {
    title: "Clear Scope",
    desc: "SEO fixes separated clearly from dev tasks.",
    icon: Target,
    href: "/services#technical-seo",
  },
  {
    title: "Global Reach",
    desc: "Remote delivery across India, UK, UAE & USA.",
    icon: Globe2,
    href: "/services#international-seo",
  },
];

const SERVICE_ICON_MAP: Record<string, typeof Search> = {
  seo: Search,
  "technical-seo": Code2,
  "international-seo": Globe2,
  "content-marketing": FilePenLine,
  "social-media-marketing": MessagesSquare,
  "web-design-development": Laptop,
};

interface HomePageProps {
  onNavigate: (href: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [insights, setInsights] = useState<BlogPost[]>([]);
  const [insightsLoaded, setInsightsLoaded] = useState(false);
  const { services: liveServices } = usePublicCms();
  const homeContent = usePageContent("home");
  const heroLine1 = homeContent.heroLines[0] || "Grow Your Brand.";
  const heroLine2 = homeContent.heroLines[1] || "Own Your Digital Future.";

  usePageSeo({
    title:
      homeContent.metaTitle ||
      "MohanInsights — Digital Growth Agency | SEO, Content & Web Solutions",
    description:
      homeContent.metaDescription ||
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
            <div className="lg:col-span-7 space-y-5">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm font-medium tracking-[0.04em] text-[#8CA8FF]"
              >
                Digital Growth Agency
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-bold text-[clamp(2.25rem,4.7vw,4.1rem)] leading-[1.07] tracking-[-0.025em] text-white"
              >
                {heroLine1}
                <br />
                {(() => {
                  const words = heroLine2.split(" ");
                  if (words.length <= 1) {
                    return (
                      <span className="bg-gradient-to-r from-[#8BA6FF] to-[#B494FF] bg-clip-text text-transparent">
                        {heroLine2}
                      </span>
                    );
                  }
                  const lastWord = words.pop();
                  return (
                    <>
                      {words.join(" ")}{" "}
                      <span className="bg-gradient-to-r from-[#8BA6FF] to-[#B494FF] bg-clip-text text-transparent">
                        {lastWord}
                      </span>
                    </>
                  );
                })()}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="font-sans text-[15px] sm:text-lg text-[#C1CBE0] leading-[1.6] max-w-md"
              >
                {homeContent.heroSubtitle ||
                  "Strategic SEO, content marketing and modern web solutions for growing businesses."}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="pt-3 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/services");
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2F5BFF] hover:bg-[#4970FF] text-white font-sans font-semibold text-sm sm:text-[15px] transition-colors whitespace-nowrap"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/contact");
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:border-white/40 hover:bg-white/[0.06] text-white font-sans font-semibold text-sm sm:text-[15px] transition-colors whitespace-nowrap"
                >
                  Let&apos;s Talk
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <HomeGrowthVisual />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. AGENCY INTRODUCTION — LUMINOUS GLASS LIGHT */}
      <section className="relative bg-gradient-to-br from-[#F2F5FF] via-[#F7F8FF] to-[#E6ECFF] text-[#0E1320] py-16 sm:py-22 border-b border-[#DCE3F8] overflow-hidden">
        {/* Soft corner translucent spheres matching mockup */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -top-24 -right-20 w-72 h-72 rounded-full bg-gradient-to-br from-[#9DAEFF]/45 via-[#8B6EFF]/32 to-transparent blur-[2px] border border-white/50 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-16 w-56 h-56 rounded-full bg-gradient-to-tr from-[#8A6DFF]/38 via-[#5D82FF]/28 to-transparent border border-white/40 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_18%_65%,rgba(116,138,255,0.16),transparent_72%)] pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Badge + Heading + Glass Magnifying Lens */}
            <div className="lg:col-span-5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E6ECFF] border border-[#CFD9FF] text-xs font-semibold text-[#2B4EFF]">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    About MohanInsights
                  </span>
                  <h2 className="font-display font-bold text-[1.9rem] sm:text-4xl lg:text-[2.6rem] tracking-[-0.025em] leading-[1.08] text-[#0B1020]">
                    Practical growth built on search{" "}
                    <span className="bg-gradient-to-r from-[#2F5BFF] to-[#6C4EFF] bg-clip-text text-transparent">
                      clarity.
                    </span>
                  </h2>
                  {/* Mobile-only description sits beside lens just like reference mockup */}
                  <p className="lg:hidden text-[13.5px] sm:text-sm text-[#39455D] leading-[1.6] max-w-xs">
                    Based in Delhi, India, we help growing brands and international teams improve organic visibility through honest audits, focused SEO, and clean web execution.
                  </p>
                </div>

                {/* Mobile compact glass magnifying lens */}
                <div className="lg:hidden shrink-0 -mr-3 mt-1">
                  <GlassSearchLensVisual compact />
                </div>
              </div>

              {/* Desktop glass magnifying lens beneath heading */}
              <div className="hidden lg:block mt-5 ml-4">
                <GlassSearchLensVisual />
              </div>
            </div>

            {/* Right Column: Lead copy (desktop) + 3 Glass Cards */}
            <div className="lg:col-span-7 space-y-6 lg:pt-2">
              <p className="hidden lg:block text-[17px] text-[#2B354B] leading-[1.62] max-w-xl">
                Based in Delhi, India, we help growing brands and international teams improve organic visibility through honest audits, focused SEO, and clean web execution.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
                {INTRO_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <a
                      key={pillar.title}
                      href={pillar.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(pillar.href);
                      }}
                      className="group relative overflow-hidden rounded-2xl bg-white/92 backdrop-blur-sm border border-[#DDE4FA] hover:border-[#5D7BFF]/60 p-3.5 lg:p-5 shadow-[0_14px_34px_-20px_rgba(47,91,255,0.25)] hover:shadow-[0_18px_40px_-18px_rgba(47,91,255,0.34)] transition-all duration-200 flex lg:flex-col items-center lg:items-start gap-3.5 lg:gap-4"
                    >
                      {/* Soft corner lavender highlight */}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-tl from-[#C9D5FF]/55 to-transparent pointer-events-none"
                      />

                      <div className="relative w-11 h-11 lg:w-12 lg:h-12 rounded-xl bg-[#E7EDFF] border border-[#D6E0FF] text-[#2B4EFF] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>

                      <div className="relative flex-1 min-w-0 lg:w-full flex items-center lg:items-end justify-between gap-2">
                        <div className="space-y-0.5 lg:space-y-1.5 min-w-0">
                          <p className="font-display font-bold text-[15px] text-[#0B1020] group-hover:text-[#2F5BFF] transition-colors">
                            {pillar.title}
                          </p>
                          <p className="text-[12.5px] lg:text-[13px] text-[#4C5973] leading-snug lg:leading-relaxed">
                            {pillar.desc}
                          </p>
                        </div>

                        <span className="shrink-0 w-8 h-8 rounded-full bg-[#EDF1FF] group-hover:bg-[#2F5BFF] text-[#2F5BFF] group-hover:text-white flex items-center justify-center transition-colors">
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. SERVICES — LUMINOUS PURPLE-BLUE GLASS SHOWCASE */}
      <section className="relative bg-gradient-to-br from-[#F7F8FF] via-[#F3F5FF] to-[#E5EBFF] text-[#0E1320] py-16 sm:py-24 border-b border-[#DCE3F8] overflow-hidden">
        {/* Soft corner translucent spheres */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -top-28 -right-20 w-80 h-80 rounded-full bg-gradient-to-br from-[#89A0FF]/40 via-[#7A5EFF]/30 to-transparent border border-white/50 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -bottom-24 -left-20 w-64 h-64 rounded-full bg-gradient-to-tr from-[#7A5EFF]/32 via-[#4F74FF]/24 to-transparent border border-white/40 pointer-events-none"
        />
        {/* Subtle dot-matrix texture top-left */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-8 left-8 w-28 h-20 opacity-45 bg-[radial-gradient(#99AEFF_1.5px,transparent_1.5px)] [background-size:14px_14px] pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Header Row */}
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-start justify-between gap-3 w-full sm:w-auto">
              <div className="space-y-3.5 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E6ECFF] border border-[#CFD9FF] text-xs font-semibold text-[#2B4EFF]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Capabilities designed for
                </span>
                <h2 className="font-display font-bold text-[1.95rem] sm:text-4xl lg:text-[2.85rem] tracking-[-0.025em] leading-[1.08] text-[#0B1020]">
                  Digital Solutions.
                  <br />
                  Built Around{" "}
                  <span className="bg-gradient-to-r from-[#2F5BFF] to-[#7448FF] bg-clip-text text-transparent">
                    Your Growth.
                  </span>
                </h2>
              </div>

              {/* Mobile ascending glass bars visual matching mockup */}
              <div className="sm:hidden mt-2 -mr-2">
                <GlassMiniBarsVisual />
              </div>
            </div>

            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/services");
              }}
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-sans font-semibold text-[#2F5BFF] hover:text-[#1F44CC] transition-colors shrink-0 pb-1"
            >
              View all services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </Reveal>

          {/* 3x2 Desktop / Stacked Horizontal Rows Mobile Glass Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {liveServices.map((srv, idx) => {
              const Icon = SERVICE_ICON_MAP[srv.id] ?? Search;
              return (
                <Reveal key={srv.id} delay={idx * 0.035}>
                  <a
                    href={`/services#${srv.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/services#${srv.id}`);
                    }}
                    className="group relative h-full overflow-hidden rounded-2xl bg-white/90 backdrop-blur-sm border border-[#DDE4FA] hover:border-[#5D7BFF]/65 p-3.5 sm:p-5 lg:p-6 shadow-[0_14px_34px_-22px_rgba(47,91,255,0.22)] hover:shadow-[0_20px_42px_-18px_rgba(47,91,255,0.34)] transition-all duration-200 flex items-center sm:items-start gap-3.5 sm:gap-4"
                  >
                    {/* Soft lavender bottom-right corner accent */}
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-10 -right-10 w-28 h-28 rounded-full bg-gradient-to-tl from-[#CED8FF]/55 to-transparent pointer-events-none"
                    />

                    {/* Soft blue icon square */}
                    <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#E8EEFF] border border-[#D4DFFF] text-[#264FFF] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                    </div>

                    {/* Text block */}
                    <div className="relative flex-1 min-w-0 space-y-0.5 sm:space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono text-[11px] font-semibold text-[#2F5BFF] tabular-nums block">
                            {srv.number}
                          </span>
                          <h3 className="font-display font-bold text-[15px] sm:text-[17px] text-[#0B1020] leading-snug group-hover:text-[#2F5BFF] transition-colors">
                            {srv.title}
                          </h3>
                        </div>

                        <span className="hidden sm:flex shrink-0 w-8 h-8 rounded-full bg-[#EDF1FF] group-hover:bg-[#2F5BFF] text-[#2F5BFF] group-hover:text-white items-center justify-center transition-colors">
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                        </span>
                      </div>
                      <p className="text-[12.5px] sm:text-[13.5px] text-[#4C5973] leading-snug sm:leading-relaxed">
                        {srv.shortDesc}
                      </p>
                    </div>

                    {/* Mobile circular right arrow vertically centered */}
                    <span className="sm:hidden relative shrink-0 w-8 h-8 rounded-full bg-[#EDF1FF] text-[#2F5BFF] flex items-center justify-center">
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </div>

          {/* Mobile View all services link */}
          <div className="sm:hidden pt-1">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/services");
              }}
              className="inline-flex items-center gap-1.5 text-sm font-sans font-semibold text-[#2F5BFF]"
            >
              View all services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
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
                Real client and internship SEO work with verified Search Console snapshots where available.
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
                    <div className="border-b border-white/[0.07]">
                      <ProjectFrame
                        src={cs.heroImage}
                        alt={`${cs.client} — ${cs.industry}`}
                        isScreenshot={cs.isScreenshot}
                        tone="dark"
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

      {/* 5. OUR PROCESS — LIGHT (EDITORIAL FORMAT) */}
      <section className="bg-[#F6F7FB] text-[#0E1320] py-16 sm:py-24 border-b border-[#DFE4EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-[#2F5BFF]">Our Process</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.15]">
                A disciplined four-step growth workflow.
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-base sm:text-lg text-[#2C364B] leading-[1.65]">
                Every engagement follows a clear sequence so priorities, execution, and tracking stay transparent from day one.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-5 border-t border-[#DFE4EF]">
                {PROCESS_STEPS.map((step) => (
                  <div key={step.number} className="space-y-1.5">
                    <p className="font-mono text-xs font-medium text-[#2F5BFF] tabular-nums">
                      {step.number}
                    </p>
                    <p className="font-display font-semibold text-[15px] text-[#0E1320]">
                      {step.title}
                    </p>
                    <p className="text-sm text-[#526078] leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. WHY MOHANINSIGHTS — DARK (EDITORIAL FORMAT) */}
      <section className="bg-[#070B16] text-[#F5F7FF] py-16 sm:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-[#8CA8FF]">
                Why MohanInsights
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.15] text-white">
                Honest execution over agency hype.
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-base sm:text-lg text-[#C4CFE6] leading-[1.65]">
                We focus on clean fundamentals, clear documentation, and measurable search performance — avoiding unrealistic guarantees or inflated vanity metrics.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-6 pt-5 border-t border-white/[0.12]">
                {WHY_PILLARS.map((pillar) => (
                  <div key={pillar.title} className="space-y-1">
                    <p className="font-display font-semibold text-[15px] text-white">
                      {pillar.title}
                    </p>
                    <p className="text-sm text-[#A9B6D1] leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. FOUNDER INTRODUCTION — LIGHT */}
      <section className="bg-[#F6F7FB] text-[#0E1320] py-20 sm:py-28 border-b border-[#DFE4EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div className="aspect-[4/5] max-w-sm rounded-2xl overflow-hidden border border-[#DFE4EF] bg-white">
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

      {/* 8. LATEST INSIGHTS — LIGHT (CRISP WHITE, EDITORIAL FORMAT) */}
      <section className="bg-white text-[#0E1320] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs sm:text-sm font-semibold text-[#2F5BFF]">Latest Insights</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.15]">
                Practical SEO guides and agency notes.
              </h2>
              <a
                href="/insights"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/insights");
                }}
                className="inline-flex items-center gap-1.5 pt-1 text-sm font-sans font-semibold text-[#2F5BFF] hover:text-[#1D40BD] transition-colors"
              >
                Browse all insights
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-base sm:text-lg text-[#2C364B] leading-[1.65]">
                Actionable perspectives on technical SEO, keyword research, and building sustainable organic visibility.
              </p>

              <div className="pt-5 border-t border-[#E2E7F2]">
                {!insightsLoaded ? (
                  <p className="py-4 text-sm text-[#64728A]">Loading published articles...</p>
                ) : insights.length === 0 ? (
                  <div className="py-4 flex items-center gap-3 text-sm text-[#526078]">
                    <BookOpen className="w-5 h-5 text-[#2F5BFF] shrink-0" />
                    <span>New published guides appear here automatically.</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {insights.map((post) => (
                      <a
                        key={post.id}
                        href={`/insights/${post.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/insights/${post.slug}`);
                        }}
                        className="group flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-1.5">
                          <p className="text-xs text-[#64728A]">
                            <span className="font-medium text-[#2F5BFF]">{post.category}</span>
                            <span className="mx-1.5 text-[#CBD3E3]">·</span>
                            <span className="font-mono tabular-nums">{post.updatedAt}</span>
                          </p>
                          <p className="font-display font-semibold text-[15px] text-[#0E1320] leading-snug group-hover:text-[#2F5BFF] transition-colors">
                            {post.title}
                          </p>
                          <p className="text-sm text-[#526078] leading-relaxed line-clamp-2">
                            {post.metaDescription || post.content}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-[#2F5BFF]">
                          Read more
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. FINAL CTA — DARK */}
      <CtaSection onNavigate={onNavigate} />
    </>
  );
}
