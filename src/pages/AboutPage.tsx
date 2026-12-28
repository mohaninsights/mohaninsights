import { ArrowRight, Globe2, MapPin } from "lucide-react";
import { BRAND, FOUNDER, WHY_PILLARS } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { usePageContent } from "../lib/publicCms";
import { Breadcrumbs, Reveal } from "../components/agency/AgencyUI";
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
    <div className="bg-white">
      {/* Light Banner */}
      <section className="relative bg-gradient-to-br from-[#E2EAFF] via-[#EDF2FF] to-[#F7F9FF] text-[#0E1320] pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-[#D5DFF5] overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <Breadcrumbs
                tone="light"
                onNavigate={onNavigate}
                items={[{ label: "Home", href: "/" }, { label: "About" }]}
              />
              <p className="text-xs sm:text-sm font-medium text-[#2F5BFF] pt-1">
                About MohanInsights
              </p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] leading-[1.06] text-[#0E1320]">
                {heroLine1}
                <br />
                {heroLine2}
              </h1>
              <p className="text-base text-[#4D5A72] leading-relaxed max-w-md">
                {pageContent.heroSubtitle ||
                  "A digital growth agency focused on strategy, clarity, and performance."}
              </p>
              <div className="pt-2">
                <a
                  href="#our-approach"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("our-approach")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2F5BFF] hover:bg-[#1F44D6] text-white font-display font-semibold text-sm transition-colors"
                >
                  Our Journey
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <AboutBannerVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Agency Philosophy (Light) */}
      <section
        id="our-approach"
        className="scroll-mt-20 bg-white text-[#0E1320] py-20 sm:py-28 border-b border-[#E1E6F0]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5 space-y-4">
            <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#2F5BFF]">
              How We Think
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.12]">
              Built to Replace Guesswork with Structured Execution
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#3F4C63] leading-relaxed">
            <p>
              Instead of dense automated SEO reports, we take a direct approach: inspect crawl
              health, match pages to real buyer intent, document fixes clearly, and track outcomes
              inside Google Search Console.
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

      {/* Why MohanInsights (Dark) */}
      <section className="bg-[#090D18] text-[#F5F7FF] py-20 sm:py-28 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#8CA8FF]">
              Principles
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] text-white">
              What Clients Can Expect From Working With Us
            </h2>
          </Reveal>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] max-w-4xl">
            {WHY_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.title}
                delay={idx * 0.04}
                className="py-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8"
              >
                <span className="font-mono text-xs text-[#6E94FF] tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <div className="space-y-1">
                  <h3 className="font-display font-semibold text-lg text-white">{pillar.title}</h3>
                  <p className="text-sm text-[#A6B3CF] leading-relaxed">{pillar.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Markets We Support (Light Off-White) */}
      <section className="bg-[#F6F8FC] text-[#0E1320] py-20 sm:py-28 border-b border-[#E1E6F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#2F5BFF]">
              Global Collaboration
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em]">
              Markets We Support
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MARKETS.map((market, idx) => (
              <Reveal
                key={market.region}
                delay={idx * 0.05}
                className="rounded-2xl border border-[#DCE2EE] bg-white p-6 space-y-2.5"
              >
                <h3 className="font-display font-bold text-lg text-[#0E1320]">{market.region}</h3>
                <p className="text-sm text-[#4D5A72] leading-relaxed">{market.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Spotlight (White) */}
      <section className="bg-white text-[#0E1320] py-20 sm:py-28 border-b border-[#E1E6F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#DCE2EE] bg-[#F6F8FC] aspect-[4/5] max-w-sm mx-auto lg:mx-0">
              <img
                src={FOUNDER.portrait}
                alt={`${FOUNDER.name}, ${FOUNDER.role}`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#2F5BFF]">
              Leadership · {FOUNDER.role}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em]">
              Founded &amp; Led by {FOUNDER.name}
            </h2>
            <p className="text-base sm:text-lg text-[#3F4C63] leading-relaxed max-w-2xl">
              {FOUNDER.summary}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="/founder"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/founder");
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E1320] hover:bg-[#2F5BFF] text-white font-display font-semibold text-sm transition-colors"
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
                className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#2F5BFF] hover:text-[#1F44D6] transition-colors"
              >
                View Resume
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection onNavigate={onNavigate} />
    </div>
  );
}
