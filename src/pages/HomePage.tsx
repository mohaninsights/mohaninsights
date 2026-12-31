import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { collection, getDocs, limit, query, where } from "firebase/firestore/lite";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
} from "lucide-react";
import {
  AGENCY_MEDIA,
  BRAND,
  CASE_STUDIES,
  FOUNDER,
  PROCESS_STEPS,
  WHY_PILLARS,
} from "../data/agencyData";
import { publicDb } from "../lib/firebase";
import { useResolvedBlogImage } from "../lib/blogImages";
import { usePageSeo } from "../lib/seo";
import { usePageContent, usePublicCms, useResolvedCmsImage } from "../lib/publicCms";
import type { BlogPost } from "../admin/types";
import { Reveal } from "../components/agency/AgencyUI";
import CtaSection from "../components/agency/CtaSection";
import ClarityCtaBlock from "../components/agency/ClarityCtaBlock";
import GrowthPreviewLab from "../components/agency/GrowthPreviewLab";

function estimateBlogMinutes(content: string): number {
  const words = (content || "")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/[#>*_`[\]()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function cleanBlogExcerpt(post: BlogPost): string {
  const raw = post.metaDescription || post.content || "";
  return raw
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_`]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function HomeBlogThumb({
  src,
  title,
  category,
  aspectClass = "aspect-[16/10]",
  showFallbackBadge = true,
}: {
  src?: string;
  title: string;
  category: string;
  aspectClass?: string;
  showFallbackBadge?: boolean;
}) {
  const { url, loading, failed } = useResolvedBlogImage(src);
  const [imgError, setImgError] = useState(false);

  if (src && loading && !failed) {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden bg-[#EFECE5] animate-pulse`}
      />
    );
  }

  if (url && !failed && !imgError) {
    return (
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#030818]`}>
        <img
          src={url}
          alt={title}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden bg-[#030818] p-5 sm:p-6 flex flex-col justify-between text-white`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 88% 18%, rgba(11,40,245,0.55) 0%, rgba(11,40,245,0.16) 42%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-6 h-32 w-px bg-[#4F77FF]/45 rotate-[18deg]"
      />
      <div className="relative flex items-center justify-between gap-2">
        {showFallbackBadge ? (
          <span className="inline-block bg-[#0B28F5] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white">
            {category || "SEO Guide"}
          </span>
        ) : (
          <span />
        )}
        <BookOpen className="w-4 h-4 text-[#8DA9FF] shrink-0" aria-hidden="true" />
      </div>
      <p className="relative font-editorial font-bold uppercase text-xl sm:text-2xl leading-[0.98] text-white line-clamp-3">
        {title}
      </p>
    </div>
  );
}

interface HomePageProps {
  onNavigate: (href: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [insights, setInsights] = useState<BlogPost[]>([]);
  const [insightsLoaded, setInsightsLoaded] = useState(false);
  const { services: liveServices } = usePublicCms();
  const homeContent = usePageContent("home");
  const heroImageSrc = useResolvedCmsImage(homeContent.heroImage, AGENCY_MEDIA.prismHero);
  const founderImageSrc = useResolvedCmsImage(
    homeContent.sections.founderImage,
    FOUNDER.portrait
  );
  const heroLines =
    homeContent.heroLines.length > 0
      ? homeContent.heroLines
      : ["Make Your", "Brand Impossible", "To Ignore."];

  const acharyaStudy = CASE_STUDIES.find((c) => c.slug === "acharya-ganesh") ?? CASE_STUDIES[0];
  const hanishStudy = CASE_STUDIES.find((c) => c.slug === "hanish-bagga") ?? CASE_STUDIES[1];
  const thinkbizStudy = CASE_STUDIES.find((c) => c.slug === "thinkbiz-hightech");

  const acharyaClicks = acharyaStudy?.metrics?.[0]?.current ?? "180K";
  const acharyaImpressions = acharyaStudy?.metrics?.[1]?.current ?? "11.2M";
  const hanishClicks = hanishStudy?.metrics?.[0]?.current ?? "1.67K";
  const hanishImpressions = hanishStudy?.metrics?.[1]?.current ?? "42.8K";

  const proofSlides = [
    {
      slug: acharyaStudy.slug,
      client: "Acharya Ganesh",
      stat1Value: acharyaClicks,
      stat1Label: "Clicks",
      stat2Value: acharyaImpressions,
      stat2Label: "Impressions",
    },
    {
      slug: hanishStudy.slug,
      client: "Hanish Bagga",
      stat1Value: hanishClicks,
      stat1Label: "Clicks",
      stat2Value: hanishImpressions,
      stat2Label: "Impressions",
    },
    ...(thinkbizStudy
      ? [
          {
            slug: thinkbizStudy.slug,
            client: "ThinkBiz HighTech",
            stat1Value: "OFF-PAGE",
            stat1Label: "SEO & Citations",
            stat2Value: "ON-PAGE",
            stat2Label: "Keyword Support",
          },
        ]
      : []),
  ];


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
          collection(publicDb, "blogPosts"),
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
    <div className="bg-[#F7F5F0] text-[#040A1C]">
      {/* 1. EDITORIAL HERO — WARM ALABASTER + COBALT PRISM */}
      <section className="relative bg-[#F7F5F0] pt-[72px] overflow-hidden border-b border-[#CFCAC0]">
        {/* Atmospheric architectural backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 82% at 78% 48%, rgba(11,40,245,0.10) 0%, rgba(11,40,245,0.03) 42%, transparent 72%), linear-gradient(180deg, #FBF9F5 0%, #F7F5F0 70%, #EFECE5 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.42]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(4,10,28,0.048) 1px, transparent 1px), linear-gradient(to bottom, rgba(4,10,28,0.048) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
              maskImage:
                "radial-gradient(ellipse 90% 88% at 60% 45%, #000 35%, transparent 94%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 90% 88% at 60% 45%, #000 35%, transparent 94%)",
            }}
          />
          {/* Subtle oversized watermark behind bottom-left */}
          <div className="hidden lg:block absolute -bottom-10 left-4 font-editorial font-bold uppercase leading-none text-[clamp(7.5rem,14vw,13rem)] tracking-[-0.02em] text-[#040A1C]/[0.035] whitespace-nowrap">
            GROWTH
          </div>
          {/* Diagonal cobalt hairline slash */}
          <div className="hidden lg:block absolute -top-10 left-[49%] w-px h-[130%] bg-[#0B28F5]/20 -skew-x-[18deg]" />
          {/* Top-right architectural index */}
          <div className="hidden lg:flex items-center gap-3 absolute top-24 right-8 z-20 font-mono text-[11px] tracking-[0.2em] uppercase text-[#040A1C]/55">
            <span className="h-px w-8 bg-[#0B28F5]" />
            <span>00 / MohanInsights</span>
          </div>
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center py-9 sm:py-11 lg:py-6 lg:min-h-[clamp(440px,calc(100svh-148px),620px)]">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-5 lg:space-y-4 relative z-10">
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3"
              >
                <span
                  aria-hidden="true"
                  className="inline-block w-2.5 h-4 bg-[#0B28F5] -skew-x-[16deg]"
                />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B28F5]">
                  {homeContent.sections.heroEyebrow || "Digital Growth Agency · Delhi"}
                </span>
                <span aria-hidden="true" className="hidden sm:block h-px w-10 bg-[#040A1C]/25" />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="font-editorial font-bold uppercase text-[clamp(3.1rem,5.9vw,5.4rem)] leading-[0.92] tracking-[-0.015em] text-[#040A1C]"
              >
                {heroLines.map((line, i) => {
                  const isLast = i === heroLines.length - 1;
                  return (
                    <span key={`${line}-${i}`}>
                      {i > 0 && <br />}
                      {isLast ? (
                        <span className="relative inline-block">
                          {line}
                          <motion.span
                            aria-hidden="true"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            style={{ transformOrigin: "left" }}
                            className="absolute left-0 right-0 -bottom-1 h-[5px] sm:h-[6px] bg-[#0B28F5]"
                          />
                        </span>
                      ) : (
                        line
                      )}
                    </span>
                  );
                })}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="text-[15.5px] sm:text-[17px] text-[#2F3748] leading-[1.6] max-w-md pt-1"
              >
                {homeContent.heroSubtitle ||
                  "SEO, Content and Digital Experiences That Create Visibility, Drive Real Growth and Build Lasting Brand Value."}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="pt-2 flex flex-wrap items-center gap-4"
              >
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/services");
                  }}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] text-white font-sans font-semibold text-sm transition-all shadow-[5px_5px_0_#040A1C] hover:shadow-[2px_2px_0_#040A1C] hover:translate-x-[3px] hover:translate-y-[3px] whitespace-nowrap"
                >
                  {homeContent.sections.heroPrimaryCta || "Explore Services"}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </a>
                <a
                  href="/work"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/work");
                  }}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-none border border-[#040A1C] bg-[#F7F5F0]/80 hover:bg-[#040A1C] hover:text-white text-[#040A1C] font-sans font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  {homeContent.sections.heroSecondaryCta || "View Our Work"}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.32 }}
                className="pt-4 border-t border-[#CFCAC0] max-w-md flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#545D72]"
              >
                <span>SEO · Content · Web</span>
                <span>India · UK · UAE · USA</span>
              </motion.div>
            </div>

            {/* Right Cobalt Prism + Magnifier Visual with Architectural Plate */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative"
            >
              {/* Crisp cobalt architectural offset backplate */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-3 -right-3 w-[82%] h-[78%] border border-[#0B28F5] bg-[#0B28F5]/[0.08]"
              />
              {/* Obsidian hairline top-left corner bracket */}
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -top-2.5 -left-2.5 w-8 h-8 border-t-2 border-l-2 border-[#040A1C] z-20"
              />

              <div className="group relative aspect-[16/10] lg:aspect-[16/11] lg:max-h-[min(480px,calc(100svh-196px))] w-full overflow-hidden bg-[#EFECE5] border border-[#CFCAC0] shadow-[0_24px_60px_-28px_rgba(4,10,28,0.28)]">
                <motion.img
                  src={heroImageSrc}
                  alt="Cobalt glass growth prisms viewed through a brushed silver magnifying glass"
                  referrerPolicy="no-referrer"
                  whileHover={{ scale: 1.035 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover object-center select-none"
                />
                {/* Soft alabaster edge blend for editorial integration */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#F7F5F0]/80 to-transparent pointer-events-none"
                />
                {/* Diagonal cobalt glass sheen */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#0B28F5]/[0.08] via-transparent to-white/15 pointer-events-none"
                />
                {/* Crisp architectural caption plate anchored bottom-left */}
                <div className="absolute bottom-0 left-0 bg-[#030818] text-white px-4 py-2.5 flex items-center gap-3 border-t border-r border-white/15">
                  <span className="w-2 h-2 bg-[#0B28F5] shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#DCE4FF]">
                    Search Visibility · Architecture
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. MIDNIGHT PROOF STRIP — CONTINUOUS AUTO-SLIDING MARQUEE (ZERO CLICKS NEEDED) */}
      <section
        className="mi-marquee-wrap relative bg-[#030818] text-white overflow-hidden"
        aria-label="Featured client results ticker"
      >
        {/* Slanted electric cobalt bar on far left matching mockup */}
        <span
          aria-hidden="true"
          className="hidden sm:block absolute left-0 top-0 bottom-0 w-9 bg-[#0B28F5] -skew-x-[16deg] -translate-x-3 z-20"
        />
        {/* Subtle left/right edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#030818] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#030818] to-transparent z-10"
        />

        <div className="py-5 sm:py-6 overflow-hidden">
          <div className="mi-marquee-track items-center">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 ? true : undefined}
                className="flex items-center shrink-0"
              >
                {proofSlides.map((slide) => (
                  <a
                    key={`${dup}-${slide.slug}`}
                    href={`/case-studies/${slide.slug}`}
                    tabIndex={dup === 1 ? -1 : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/case-studies/${slide.slug}`);
                    }}
                    className="group flex items-center gap-7 sm:gap-9 px-8 sm:px-10 border-r border-white/20 shrink-0"
                  >
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8CA8FF]">
                        Case Study
                      </p>
                      <p className="font-sans font-bold text-base sm:text-lg text-white group-hover:text-[#7E98FF] transition-colors whitespace-nowrap mt-0.5">
                        {slide.client}
                      </p>
                    </div>

                    <div>
                      <p className="font-editorial font-bold text-2xl sm:text-[2.15rem] leading-none text-white tabular-nums whitespace-nowrap">
                        {slide.stat1Value}
                      </p>
                      <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#B8C4DE] mt-1 whitespace-nowrap">
                        {slide.stat1Label}
                      </p>
                    </div>

                    <div>
                      <p className="font-editorial font-bold text-2xl sm:text-[2.15rem] leading-none text-white tabular-nums whitespace-nowrap">
                        {slide.stat2Value}
                      </p>
                      <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#B8C4DE] mt-1 whitespace-nowrap">
                        {slide.stat2Label}
                      </p>
                    </div>

                    <ArrowUpRight
                      className="w-4 h-4 text-[#0B28F5] group-hover:text-white transition-colors shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ))}

                <div className="flex items-center gap-4 px-8 sm:px-10 border-r border-white/20 shrink-0">
                  <span
                    aria-hidden="true"
                    className="inline-block w-2 h-4 bg-[#0B28F5] -skew-x-[16deg]"
                  />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B8C4DE]">
                      Markets Served
                    </p>
                    <p className="font-sans font-bold text-sm sm:text-base text-white whitespace-nowrap mt-0.5">
                      India · UK · UAE · USA
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DIAGONAL COBALT MANIFESTO SPLIT (THEME 2 SIGNATURE) */}
      <section className="relative bg-[#F7F5F0] border-b-[1.5px] border-[#040A1C] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px] lg:min-h-[460px]">
          {/* Left Electric Cobalt Diagonal Statement */}
          <div className="relative lg:col-span-6 bg-[#0B28F5] text-white flex items-center px-6 sm:px-10 lg:px-14 py-14 sm:py-16 lg:pr-20 overflow-hidden">
            {/* Clean diagonal cut on desktop right edge */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-0 bottom-0 -right-14 w-28 bg-[#F7F5F0] -skew-x-[14deg]"
            />
            <Reveal className="relative z-10 space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-block w-8 h-[2px] bg-white/70" aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white/85">
                  Our Philosophy
                </span>
              </div>
              <h2 className="font-editorial font-bold uppercase text-[clamp(3.1rem,6vw,5.2rem)] leading-[0.92] tracking-[-0.015em] text-white">
                Visibility Is
                <br />
                Not An
                <br />
                Accident.
              </h2>
            </Reveal>
          </div>

          {/* Right Alabaster Copy + Giant Architectural Up-Right Arrow */}
          <div className="relative lg:col-span-6 bg-[#F7F5F0] flex items-center px-6 sm:px-10 lg:px-14 py-14 sm:py-16 overflow-hidden">
            {/* Giant sharp Swiss arrow rising diagonally on right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 280 280"
              fill="none"
              className="pointer-events-none select-none hidden sm:block absolute -right-6 -bottom-10 w-[230px] sm:w-[270px] lg:w-[320px] h-auto text-[#040A1C]"
            >
              <path
                d="M18 272L224 66"
                stroke="currentColor"
                strokeWidth="44"
                strokeLinecap="square"
              />
              <path
                d="M98 52H238V192"
                stroke="currentColor"
                strokeWidth="44"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>

            <Reveal delay={0.08} className="relative z-10 max-w-sm space-y-6">
              <p className="font-sans font-semibold text-lg sm:text-[21px] leading-[1.4] text-[#040A1C]">
                A Digital Growth Agency That Helps Brands Get Discovered, Build Authority and Grow Online Through SEO, Content and Web Solutions.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/contact");
                  }}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-none bg-[#0B28F5] hover:bg-[#040A1C] text-white font-sans font-semibold text-sm transition-all shadow-[5px_5px_0_#040A1C] hover:shadow-[2px_2px_0_#0B28F5] hover:translate-x-[3px] hover:translate-y-[3px]"
                >
                  Get in Touch
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. SERVICES — SWISS CHECKERBOARD COBALT MATRIX + INTERACTIVE PREVIEW */}
      <section className="bg-[#F7F5F0] border-b-[1.5px] border-[#040A1C]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left Bold Statement Column (sticky while scrolling through Services) */}
          <div className="lg:col-span-4 lg:border-r-[1.5px] border-b-[1.5px] lg:border-b-0 border-[#040A1C] bg-[#F7F5F0]">
            <Reveal className="lg:sticky lg:top-24 px-6 sm:px-10 py-14 sm:py-20 flex flex-col justify-between gap-10">
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="inline-block w-2 h-3.5 bg-[#0B28F5] -skew-x-[16deg]" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#040A1C]">
                    {homeContent.sections.servicesEyebrow || "Services"}
                  </span>
                </div>
                <h2 className="font-editorial font-bold uppercase text-5xl sm:text-[3.5rem] leading-[0.94] tracking-[-0.01em] text-[#040A1C]">
                  {homeContent.sections.servicesHeading || "Growth Solutions For Ambitious Brands."}
                </h2>
              </div>

              <div className="space-y-4">
                <p className="text-[14.5px] text-[#2F3748] leading-relaxed max-w-xs">
                  {homeContent.sections.servicesSubtext ||
                    "Explore Any Discipline to See How We Execute It — From Technical Audits to Full SEO-Ready Builds."}
                </p>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/services");
                  }}
                  className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0B28F5] hover:text-[#040A1C] transition-colors"
                >
                  All Services
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right 2x3 Alternating Electric Cobalt / Warm Alabaster Matrix + Clarity CTA */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="grid grid-cols-1 sm:grid-cols-2 flex-1">
              {liveServices.slice(0, 6).map((srv, idx) => {
                // Checkerboard cobalt pattern matching Theme 2:
                // row 0: cobalt, cream | row 1: cream, cobalt | row 2: cobalt, cream
                const row = Math.floor(idx / 2);
                const col = idx % 2;
                const isCobaltTile = (row + col) % 2 === 0;
                const displayTitle = srv.id === "seo" ? "SEO" : srv.title;

                return (
                  <a
                    key={srv.id}
                    href={`/services#${srv.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/services#${srv.id}`);
                    }}
                    className={`group relative text-left px-6 sm:px-8 py-9 sm:py-11 flex flex-col justify-between gap-6 border-b-[1.5px] border-[#040A1C] ${
                      col === 0 ? "sm:border-r-[1.5px]" : ""
                    } transition-colors cursor-pointer ${
                      isCobaltTile
                        ? "bg-[#0B28F5] text-white hover:bg-[#081EC9]"
                        : "bg-[#F7F5F0] text-[#040A1C] hover:bg-[#EFECE5]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`font-mono text-[11px] font-semibold tracking-[0.18em] ${
                          isCobaltTile ? "text-white/75" : "text-[#0B28F5]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <ArrowUpRight
                        className={`w-6 h-6 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isCobaltTile ? "text-white" : "text-[#040A1C]"
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="flex items-end justify-between gap-3">
                      <span
                        className={`font-editorial font-bold uppercase leading-[0.94] tracking-[-0.01em] ${
                          srv.id === "seo"
                            ? "text-5xl sm:text-6xl"
                            : "text-3xl sm:text-[2.45rem]"
                        }`}
                      >
                        {displayTitle}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Dual-Card Clarity Before Commitment CTA */}
            <ClarityCtaBlock onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      {/* 5. FEATURED CASE STUDIES — SLANTED ARCH CUTOUTS + ELECTRIC COBALT METRIC STRIPS */}
      <section className="bg-[#F7F5F0] py-16 sm:py-24 border-b border-[#CFCAC0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Bold Heading */}
            <Reveal className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="inline-block w-2 h-3.5 bg-[#0B28F5] -skew-x-[16deg]" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#040A1C]">
                  Case Studies
                </span>
              </div>

              <h2 className="font-editorial font-bold uppercase text-5xl sm:text-6xl leading-[0.93] tracking-[-0.015em] text-[#040A1C]">
                Real
                <br />
                Work.
                <br />
                Real
                <br />
                Growth.
              </h2>

              <span aria-hidden="true" className="block w-14 h-[6px] bg-[#0B28F5]" />

              <p className="text-[14.5px] text-[#32394A] leading-relaxed max-w-xs">
                Verified Google Search Console Snapshots Showing Organic Discovery Built Through Disciplined Technical &amp; Content SEO.
              </p>

              <a
                href="/case-studies"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/case-studies");
                }}
                className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#040A1C] hover:text-[#0B28F5] transition-colors pt-1"
              >
                View All Case Studies
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
              </a>
            </Reveal>

            {/* Right Stacked Real Desktop + Mobile Preview Case Study Cards */}
            <div className="lg:col-span-8 space-y-6">
              {[
                {
                  study: acharyaStudy,
                  image: AGENCY_MEDIA.acharyaWeb,
                  badge: "Case Study",
                  metric: `${acharyaClicks} CLICKS`,
                  subLabel: `${acharyaImpressions} Impressions · 6 months`,
                },
                {
                  study: hanishStudy,
                  image: AGENCY_MEDIA.hanishWeb,
                  badge: "Case Study",
                  metric: `${hanishClicks} CLICKS`,
                  subLabel: "From 0 → Organic Visibility",
                },
                ...(thinkbizStudy
                  ? [
                      {
                        study: thinkbizStudy,
                        image: AGENCY_MEDIA.thinkbizWeb,
                        badge: "SEO Framework",
                        metric: "WEB + SEO",
                        subLabel: thinkbizStudy.industry,
                      },
                    ]
                  : []),
              ].map((item, idx) => (
                <Reveal key={item.study.slug} delay={idx * 0.08}>
                  <a
                    href={`/case-studies/${item.study.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/case-studies/${item.study.slug}`);
                    }}
                    className="group relative grid grid-cols-1 sm:grid-cols-12 border-[1.5px] border-[#040A1C] bg-white overflow-hidden transition-all shadow-[5px_5px_0_rgba(4,10,28,0.08)] hover:shadow-[7px_7px_0_#0B28F5] hover:-translate-x-[2px] hover:-translate-y-[2px]"
                  >
                    {/* Left Uncropped Real Desktop + Mobile Preview Frame */}
                    <div className="relative sm:col-span-6 bg-[#EFECE5] border-b-[1.5px] sm:border-b-0 sm:border-r-[1.5px] border-[#040A1C] p-2.5 sm:p-3 flex items-center justify-center">
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0B28F5]"
                      />
                      <div className="aspect-[3/2] w-full flex items-center justify-center overflow-hidden bg-white border border-[#D8D3C9]">
                        <img
                          src={item.image}
                          alt={`${item.study.client} desktop and mobile website preview`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      </div>
                    </div>

                    {/* Right Details + Bold Cobalt Metric Strip */}
                    <div className="sm:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-4 bg-white">
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-4">
                          <span className="inline-block bg-[#0B28F5] text-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
                            {item.badge}
                          </span>
                          <ArrowUpRight
                            className="w-6 h-6 text-[#040A1C] group-hover:text-[#0B28F5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="font-sans font-extrabold text-2xl sm:text-[1.7rem] tracking-[-0.02em] text-[#040A1C] group-hover:text-[#0B28F5] transition-colors">
                          {item.study.client}
                        </h3>
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#545D72]">
                          {item.subLabel}
                        </p>
                      </div>

                      {/* Signature solid electric cobalt metric strip */}
                      <div className="bg-[#0B28F5] group-hover:bg-[#040A1C] transition-colors text-white px-4 py-2.5 -skew-x-[10deg] mx-1">
                        <p className="skew-x-[10deg] font-editorial font-bold uppercase text-3xl sm:text-[2.35rem] leading-none tracking-[0.01em] tabular-nums">
                          {item.metric}
                        </p>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5B. INTERACTIVE GROWTH PREVIEW LAB — SERP, INSTAGRAM 9-POST & GOOGLE ADS */}
      <GrowthPreviewLab onNavigate={onNavigate} />

      {/* 6. OUR PROCESS — MIDNIGHT EDITORIAL BAND */}
      <section className="relative bg-[#030818] text-white py-16 sm:py-22 border-t-4 border-t-[#0B28F5] overflow-hidden">
        {/* Soft architectural cobalt spotlight & subtle diagonal slash */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-24 right-[-6%] w-[520px] h-[420px] opacity-55"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(11,40,245,0.28) 0%, rgba(11,40,245,0.08) 42%, transparent 72%)",
          }}
        />
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute -top-10 left-[32%] w-px h-[135%] bg-[#0B28F5]/25 -skew-x-[16deg]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-3.5 bg-[#0B28F5] -skew-x-[16deg]"
                />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8DA9FF]">
                  Process
                </span>
                <span aria-hidden="true" className="h-px w-12 bg-white/25" />
              </div>
              <h2 className="font-editorial font-bold uppercase text-4xl sm:text-5xl leading-[0.95] text-white">
                {homeContent.sections.processHeading || "Disciplined execution from audit to growth."}
              </h2>
              <span aria-hidden="true" className="block w-14 h-[5px] bg-[#0B28F5]" />
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 pt-2 lg:pt-0">
              {PROCESS_STEPS.map((step, idx) => (
                <div
                  key={step.number}
                  className={`group relative rounded-none border border-white/18 bg-[#070E28]/90 hover:border-[#0B28F5] hover:bg-[#0B28F5]/14 p-5 space-y-3 transition-all duration-300 shadow-[4px_4px_0_rgba(11,40,245,0.45)] hover:shadow-[6px_6px_0_#0B28F5] hover:rotate-0 hover:-translate-y-1 ${
                    idx % 2 === 0 ? "lg:-rotate-[1deg]" : "lg:rotate-[1deg] lg:translate-y-2"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block bg-[#0B28F5] text-white px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums">
                      {step.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-white/15 group-hover:bg-[#4F77FF]/60 transition-colors"
                    />
                  </div>
                  <p className="font-sans font-bold text-[15.5px] text-white">{step.title}</p>
                  <p className="text-[13.5px] text-[#B6C2DA] leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. WHY MOHANINSIGHTS & FOUNDER — ALABASTER */}
      <section className="relative bg-[#F7F5F0] py-14 sm:py-18 border-b-[1.5px] border-[#040A1C] overflow-hidden">
        {/* Subtle drafting grid matching hero theme */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 opacity-[0.3]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(4,10,28,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(4,10,28,0.045) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* Why Us Heading — Top Centered */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-center text-center gap-3">
            <div className="flex items-center justify-center gap-3">
              <span aria-hidden="true" className="h-px w-8 sm:w-12 bg-[#040A1C]/35" />
              <span
                aria-hidden="true"
                className="inline-block w-2 h-3.5 bg-[#0B28F5] -skew-x-[16deg]"
              />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#040A1C]">
                Why Us
              </span>
              <span aria-hidden="true" className="h-px w-8 sm:w-12 bg-[#040A1C]/35" />
            </div>
            <h2 className="font-editorial font-bold uppercase text-4xl sm:text-5xl leading-[0.95] text-[#040A1C]">
              {homeContent.sections.whyUsHeading || "Honest work over agency hype."}
            </h2>
            <span aria-hidden="true" className="block w-14 h-[5px] bg-[#0B28F5] mt-1" />
          </Reveal>
        </div>

        {/* Full-screen seamless midnight strip — matching hero proof ticker */}
        <div
          className="mi-marquee-wrap relative z-10 w-full mt-8 sm:mt-10 bg-[#030818] text-white border-y border-white/10 overflow-hidden"
          aria-label="Why MohanInsights highlights"
        >
          {/* Slanted electric cobalt bar on far left matching hero ticker */}
          <span
            aria-hidden="true"
            className="hidden sm:block absolute left-0 top-0 bottom-0 w-9 bg-[#0B28F5] -skew-x-[16deg] -translate-x-3 z-20"
          />
          {/* Subtle left/right edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-24 bg-gradient-to-r from-[#030818] to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-24 bg-gradient-to-l from-[#030818] to-transparent z-10"
          />

          <div className="py-5 sm:py-6 overflow-hidden">
            <div className="mi-why-marquee-track items-center">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1 ? true : undefined}
                  className="flex items-center shrink-0"
                >
                  {[...WHY_PILLARS, ...WHY_PILLARS].map((pillar, i) => {
                    const num = (i % WHY_PILLARS.length) + 1;
                    return (
                      <div
                        key={`${dup}-${pillar.title}-${i}`}
                        className="flex items-center gap-4 px-8 sm:px-10 border-r border-white/20 shrink-0"
                      >
                        <span
                          aria-hidden="true"
                          className="inline-block w-2 h-4 bg-[#0B28F5] -skew-x-[16deg] shrink-0"
                        />
                        <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#8CA8FF] tabular-nums shrink-0">
                          0{num}
                        </span>
                        <p className="font-editorial font-bold uppercase text-xl sm:text-[1.6rem] leading-none tracking-[0.02em] text-white whitespace-nowrap">
                          {pillar.title}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Founder Row — matching FounderPage portrait framing & cobalt offset */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mt-12 sm:mt-14">
          <div className="pt-12 sm:pt-14 border-t-[1.5px] border-[#040A1C]/20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-4 flex justify-start lg:justify-center">
              <div className="relative w-full max-w-[300px] sm:max-w-[320px]">
                {/* Crisp solid electric cobalt offset backplate */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-3 w-[88%] h-[82%] bg-[#0B28F5]"
                />
                {/* Obsidian top-left registration bracket */}
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 -left-2.5 w-8 h-8 border-t-2 border-l-2 border-[#040A1C] z-20"
                />

                <div className="group relative aspect-[4/5] w-full overflow-hidden border-[1.5px] border-[#040A1C] bg-[#EFECE5] shadow-[0_22px_50px_-28px_rgba(4,10,28,0.34)]">
                  <img
                    src={founderImageSrc}
                    alt="Mohan Kumar — Founder of MohanInsights"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-[#030818] text-white px-4 py-3 border-t border-white/15 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-sans font-bold text-sm leading-tight truncate">
                        {FOUNDER.name}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8DA9FF] mt-0.5 truncate">
                        Founder · SEO Executive
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-4 bg-[#0B28F5] -skew-x-[16deg] shrink-0"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-3.5 bg-[#0B28F5] -skew-x-[16deg]"
                />
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B28F5]">
                  Meet the Founder
                </p>
                <span aria-hidden="true" className="h-px w-10 bg-[#0B28F5]/45" />
              </div>

              <h2 className="font-editorial font-bold uppercase text-4xl sm:text-5xl leading-[0.95] text-[#040A1C]">
                Founded by{" "}
                <span className="relative inline-block">
                  {FOUNDER.name}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[4px] bg-[#0B28F5]"
                  />
                </span>
              </h2>
              <p className="text-sm font-medium text-[#5D6475]">
                {FOUNDER.role} · {FOUNDER.location}
              </p>
              <p className="text-[15.5px] text-[#32394A] leading-[1.7] max-w-2xl">
                {homeContent.sections.founderSummary || FOUNDER.summary}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="/founder"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/founder");
                  }}
                  className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-none bg-[#0B28F5] hover:bg-[#040A1C] text-white font-sans font-semibold text-sm transition-all shadow-[5px_5px_0_#040A1C] hover:shadow-[2px_2px_0_#0B28F5] hover:translate-x-[3px] hover:translate-y-[3px]"
                >
                  View Founder Portfolio
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </a>
                <a
                  href="/founder/resume"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/founder/resume");
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-none border-[1.5px] border-[#040A1C] bg-white hover:bg-[#040A1C] hover:text-white text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#040A1C] transition-colors"
                >
                  View Resume →
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. LATEST BLOGS — EDITORIAL COBALT PRISM */}
      <section className="relative bg-white py-16 sm:py-22 border-b-[1.5px] border-[#040A1C] overflow-hidden">
        {/* Subtle drafting grid to match hero & upper sections */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(4,10,28,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(4,10,28,0.045) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-3.5 bg-[#0B28F5] -skew-x-[16deg]"
                />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#040A1C]">
                  Latest Blogs
                </span>
                <span aria-hidden="true" className="h-px w-12 bg-[#040A1C]/35" />
              </div>
              <h2 className="font-editorial font-bold uppercase text-4xl sm:text-5xl leading-[0.95] text-[#040A1C]">
                {homeContent.sections.blogsHeading || "Practical SEO guides and notes."}
              </h2>
              <span aria-hidden="true" className="block w-14 h-[5px] bg-[#0B28F5]" />
              <div className="pt-2">
                <a
                  href="/blogs"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/blogs");
                  }}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-none border-[1.5px] border-[#040A1C] bg-[#F7F5F0] hover:bg-[#040A1C] hover:text-white text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#040A1C] transition-colors"
                >
                  Browse All Blogs
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              {!insightsLoaded ? (
                <div className="border-[1.5px] border-[#040A1C]/20 bg-[#F7F5F0] h-[240px] animate-pulse" />
              ) : insights.length === 0 ? (
                <div className="border-[1.5px] border-[#040A1C] border-t-4 border-t-[#0B28F5] bg-[#F7F5F0] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[5px_5px_0_rgba(4,10,28,0.08)]">
                  <div className="flex items-center gap-3.5 text-sm text-[#32394A]">
                    <span className="inline-flex h-10 w-10 items-center justify-center bg-[#0B28F5] text-white shrink-0">
                      <BookOpen className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-medium">
                      New Published Guides Appear Here Automatically.
                    </span>
                  </div>
                </div>
              ) : insights.length === 1 ? (
                (() => {
                  const post = insights[0];
                  const mins = estimateBlogMinutes(post.content);
                  return (
                    <a
                      href={`/blogs/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blogs/${post.slug}`);
                      }}
                      className="group relative grid grid-cols-1 md:grid-cols-12 rounded-none border-[1.5px] border-[#040A1C] border-t-4 border-t-[#0B28F5] bg-[#F7F5F0] overflow-hidden shadow-[6px_6px_0_#0B28F5] hover:shadow-[8px_8px_0_#040A1C] hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <div className="md:col-span-5 relative border-b-[1.5px] md:border-b-0 md:border-r-[1.5px] border-[#040A1C] bg-[#030818]">
                        <HomeBlogThumb
                          src={post.featuredImage}
                          title={post.title}
                          category={post.category}
                          aspectClass="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[250px]"
                          showFallbackBadge={false}
                        />
                        <span className="absolute top-3 left-3 bg-[#0B28F5] text-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] z-10">
                          Latest Article
                        </span>
                      </div>
                      <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#5D6475]">
                            <span className="font-mono font-bold uppercase tracking-[0.12em] text-[#0B28F5]">
                              {post.category}
                            </span>
                            <span aria-hidden="true" className="opacity-40">
                              /
                            </span>
                            <span className="font-mono tabular-nums">{post.updatedAt}</span>
                            <span aria-hidden="true" className="opacity-40">
                              /
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono">
                              <Clock className="w-3 h-3 text-[#0B28F5]" aria-hidden="true" />
                              {mins} Min Read
                            </span>
                          </div>
                          <h3 className="font-sans font-extrabold text-xl sm:text-[1.45rem] text-[#040A1C] leading-[1.2] tracking-[-0.02em] group-hover:text-[#0B28F5] transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-[14.5px] text-[#32394A] leading-relaxed line-clamp-3">
                            {cleanBlogExcerpt(post)}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-[#040A1C]/15">
                          <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#0B28F5] group-hover:bg-[#040A1C] text-white text-xs font-sans font-semibold transition-colors">
                            Read Article
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-[#040A1C]/45 group-hover:text-[#0B28F5] transition-colors" aria-hidden="true" />
                        </div>
                      </div>
                    </a>
                  );
                })()
              ) : (
                <div
                  className={`grid grid-cols-1 gap-5 ${
                    insights.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 xl:grid-cols-3"
                  }`}
                >
                  {insights.map((post) => {
                    const mins = estimateBlogMinutes(post.content);
                    return (
                      <a
                        key={post.id}
                        href={`/blogs/${post.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/blogs/${post.slug}`);
                        }}
                        className="group flex flex-col rounded-none border-[1.5px] border-[#040A1C] border-t-4 border-t-[#0B28F5] bg-[#F7F5F0] overflow-hidden shadow-[4px_4px_0_rgba(4,10,28,0.1)] hover:shadow-[6px_6px_0_#0B28F5] hover:-translate-y-1 transition-all duration-300"
                      >
                        <div className="border-b-[1.5px] border-[#040A1C]">
                          <HomeBlogThumb
                            src={post.featuredImage}
                            title={post.title}
                            category={post.category}
                            aspectClass="aspect-[16/10]"
                          />
                        </div>
                        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] text-[#5D6475]">
                              <span className="font-mono font-bold uppercase tracking-[0.1em] text-[#0B28F5]">
                                {post.category}
                              </span>
                              <span aria-hidden="true" className="opacity-40">
                                ·
                              </span>
                              <span className="font-mono tabular-nums">{post.updatedAt}</span>
                            </div>
                            <h3 className="font-sans font-bold text-[15px] text-[#040A1C] leading-snug group-hover:text-[#0B28F5] transition-colors line-clamp-2">
                              {post.title}
                            </h3>
                            <p className="text-[13px] text-[#32394A] leading-relaxed line-clamp-2">
                              {cleanBlogExcerpt(post)}
                            </p>
                          </div>
                          <div className="pt-3 border-t border-[#040A1C]/12 flex items-center justify-between text-xs font-semibold">
                            <span className="inline-flex items-center gap-1.5 text-[#040A1C] group-hover:text-[#0B28F5] transition-colors">
                              Read Article
                              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#5D6475] font-normal">
                              <Clock className="w-3 h-3" aria-hidden="true" />
                              {mins}m
                            </span>
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. MIDNIGHT COBALT PRISM CTA */}
      <CtaSection
        onNavigate={onNavigate}
        title={homeContent.sections.ctaTitle || undefined}
        buttonLabel={homeContent.sections.ctaButton || undefined}
      />
    </div>
  );
}
