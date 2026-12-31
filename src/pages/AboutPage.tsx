import { motion } from "motion/react";
import { ArrowRight, Globe2, MapPin } from "lucide-react";
import { BRAND, FOUNDER, WHY_PILLARS } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { usePageContent, useResolvedCmsImage } from "../lib/publicCms";
import { Breadcrumbs, Reveal } from "../components/agency/AgencyUI";
import { EditorialHeroBackdrop } from "../components/agency/EditorialHeroBackdrop";
import { AboutBannerVisual } from "../components/agency/BannerVisuals";
import CtaSection from "../components/agency/CtaSection";

interface AboutPageProps {
  onNavigate: (href: string) => void;
}

const MARKETS = [
  {
    region: "India",
    desc: "Home base in Delhi supporting growing local service businesses, educators, and digital brands.",
  },
  {
    region: "United Kingdom",
    desc: "UK-English keyword targeting, regional search phrasing, and remote agency collaboration.",
  },
  {
    region: "United Arab Emirates",
    desc: "Search-focused structure for Dubai and UAE businesses competing across English-language queries.",
  },
  {
    region: "United States",
    desc: "US-market intent research, technical audits, and clean content optimisation workflows.",
  },
];

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const pageContent = usePageContent("about");
  const customHeroImg = useResolvedCmsImage(pageContent.heroImage, "");
  const founderImageSrc = useResolvedCmsImage(
    pageContent.sections.founderImage,
    FOUNDER.portrait
  );
  const heroLine1 = pageContent.heroLines[0] || "Turning Ideas";
  const heroLine2 = pageContent.heroLines[1] || "into Impact.";

  usePageSeo({
    title: pageContent.metaTitle || "About — MohanInsights Digital Growth Agency",
    description:
      pageContent.metaDescription ||
      "Learn about MohanInsights, a Delhi-based digital growth agency focused on practical SEO, transparent communication, and sustainable visibility across India, UK, UAE, and USA.",
    path: "/about",
  });

  return (
    <div className="bg-[#F7F5F0]">
      {/* Alabaster Editorial Banner */}
      <section className="relative bg-[#F7F5F0] text-[#040A1C] pt-[72px] border-b border-[#CFCAC0] overflow-hidden">
        <EditorialHeroBackdrop watermark="AGENCY" indexLabel="05 / ABOUT" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-8 py-9 sm:py-11 lg:py-6 lg:min-h-[clamp(440px,calc(100svh-72px),610px)] flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-4"
            >
              <Breadcrumbs
                tone="light"
                onNavigate={onNavigate}
                items={[{ label: "Home", href: "/" }, { label: "About" }]}
              />
              <div className="flex items-center gap-3 pt-0.5">
                <span aria-hidden="true" className="inline-block w-2 h-3.5 bg-[#0B28F5] -skew-x-[16deg]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B28F5]">
                  About MohanInsights
                </span>
                <span aria-hidden="true" className="h-px w-10 bg-[#0B28F5]/45" />
              </div>
              <h1 className="font-editorial font-bold uppercase text-5xl sm:text-6xl leading-[0.93] text-[#040A1C]">
                {heroLine1}
                <br />
                {heroLine2}
              </h1>
              <p className="text-base text-[#2F3748] leading-relaxed max-w-md">
                {pageContent.heroSubtitle ||
                  "A Digital Growth Agency Focused on Strategy, Clarity, and Performance."}
              </p>
              <div className="pt-1">
                <a
                  href="#our-approach"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("our-approach")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] text-white font-sans font-semibold text-sm transition-all shadow-[5px_5px_0_#040A1C] hover:shadow-[2px_2px_0_#040A1C] hover:translate-x-[3px] hover:translate-y-[3px]"
                >
                  Our Journey
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              {customHeroImg ? (
                <div className="relative border-[1.5px] border-[#040A1C] bg-[#EFECE5] aspect-[16/10] overflow-hidden shadow-[6px_6px_0_#0B28F5]">
                  <img
                    src={customHeroImg}
                    alt={`${heroLine1} ${heroLine2}`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              ) : (
                <AboutBannerVisual />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Agency Philosophy */}
      <section
        id="our-approach"
        className="scroll-mt-20 bg-white text-[#040A1C] py-20 sm:py-24 border-b border-[#D5D0C6]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B28F5]">
              How We Think
            </p>
            <h2 className="font-editorial font-bold text-4xl sm:text-5xl leading-[0.98]">
              Built to Replace Guesswork with Structured Execution
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#3F4C63] leading-relaxed">
            <p>
              {pageContent.sections.storyParagraph ||
                "Instead of Dense Automated SEO Reports, We Take a Direct Approach: Inspect Crawl Health, Match Pages to Real Buyer Intent, Document Fixes Clearly, and Track Outcomes Inside Google Search Console."}
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#5A6780]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#2F5BFF]" aria-hidden="true" />
                {BRAND.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe2 className="w-4 h-4 text-[#6C4EFF]" aria-hidden="true" />
                {BRAND.markets}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why MohanInsights (Midnight) */}
      <section className="bg-[#030818] text-white py-20 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-3 mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7E98FF]">
              Principles
            </p>
            <h2 className="font-editorial font-bold text-4xl sm:text-5xl leading-[0.98] text-white">
              What Clients Can Expect From Working With Us
            </h2>
          </Reveal>

          <div className="divide-y divide-white/15 border-y border-white/15 max-w-4xl">
            {WHY_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.title}
                delay={idx * 0.04}
                className="py-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8"
              >
                <span className="font-mono text-xs text-[#6C88FF] tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <div className="space-y-1">
                  <h3 className="font-sans font-bold text-lg text-white">{pillar.title}</h3>
                  <p className="text-sm text-[#AAB6CE] leading-relaxed">{pillar.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Markets We Support */}
      <section className="bg-[#F7F5F0] text-[#040A1C] py-20 sm:py-24 border-b border-[#D5D0C6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-3 mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B28F5]">
              Global Collaboration
            </p>
            <h2 className="font-editorial font-bold text-4xl sm:text-5xl leading-[0.98]">
              Markets We Support
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MARKETS.map((market, idx) => (
              <Reveal
                key={market.region}
                delay={idx * 0.05}
                className="rounded-none border border-[#CFCAC0] bg-white p-6 space-y-2.5"
              >
                <h3 className="font-sans font-bold text-base text-[#040A1C]">{market.region}</h3>
                <p className="text-sm text-[#32394A] leading-relaxed">{market.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="bg-white text-[#040A1C] py-20 sm:py-24 border-b border-[#D5D0C6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5">
            <div className="rounded-none overflow-hidden border border-[#CFCAC0] bg-[#EFECE5] aspect-[4/5] max-w-sm mx-auto lg:mx-0">
              <img
                src={founderImageSrc}
                alt={`${FOUNDER.name}, ${FOUNDER.role}`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B28F5]">
              Leadership · {FOUNDER.role}
            </p>
            <h2 className="font-editorial font-bold text-4xl sm:text-5xl leading-[0.98]">
              Founded &amp; Led by {FOUNDER.name}
            </h2>
            <p className="text-base text-[#32394A] leading-relaxed max-w-2xl">
              {pageContent.sections.founderSummary || FOUNDER.summary}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <a
                href="/founder"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/founder");
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-none bg-[#040A1C] hover:bg-[#0B28F5] text-white font-sans font-semibold text-sm transition-colors"
              >
                Explore Founder Portfolio
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/founder/resume"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/founder/resume");
                }}
                className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[#0B28F5] hover:text-[#040A1C] transition-colors"
              >
                View Resume →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection
        onNavigate={onNavigate}
        title={pageContent.sections.ctaTitle || undefined}
      />
    </div>
  );
}
