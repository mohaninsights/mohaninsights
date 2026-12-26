import { ArrowRight, Globe2, MapPin } from "lucide-react";
import { BRAND, FOUNDER, WHY_PILLARS } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { Breadcrumbs, Reveal } from "../components/agency/AgencyUI";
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
  usePageSeo({
    title: "About — MohanInsights Digital Growth Agency",
    description:
      "Learn about MohanInsights, a Delhi-based digital growth agency focused on practical SEO, transparent communication, and sustainable visibility across India, UK, UAE, and USA.",
    path: "/about",
  });

  return (
    <div className="bg-[#05070D]">
      {/* Dark Header */}
      <section className="relative bg-[#05070D] text-[#F5F7FF] pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-white/[0.06] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-20 right-1/4 w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(47,91,255,0.16)_0%,transparent_70%)] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            tone="dark"
            onNavigate={onNavigate}
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
          />
          <div className="mt-6 max-w-3xl space-y-5">
            <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#8CA8FF]">
              About MohanInsights
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.06] text-white text-balance">
              Search Strategy Grounded in Clarity &amp; Real Work
            </h1>
            <p className="text-base sm:text-lg text-[#B5C1DA] leading-relaxed max-w-2xl">
              MohanInsights is a focused digital growth agency founded in Delhi, India — helping
              small and medium businesses, startups, and international partners improve organic
              visibility without inflated promises.
            </p>
          </div>
        </div>
      </section>

      {/* Agency Philosophy (Light) */}
      <section className="bg-white text-[#0E1320] py-20 sm:py-28 border-b border-[#E1E6F0]">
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
              Many businesses receive dense automated SEO reports full of scores that rarely
              explain what actually matters. MohanInsights takes a more direct path: inspect how
              search engines crawl your site, align priority pages with real buyer intent, document
              fixes cleanly, and monitor outcomes inside Google Search Console.
            </p>
            <p>
              Whether you need an independent audit, steady monthly on-page and technical SEO
              support, regional keyword alignment across English-speaking markets, or a clean
              SEO-ready website foundation, our goal stays the same — practical work you can verify.
            </p>
            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#5A6780]">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.title}
                delay={idx * 0.05}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-7 space-y-3"
              >
                <span className="font-mono text-xs text-[#6E94FF] tabular-nums block">
                  0{idx + 1}
                </span>
                <h3 className="font-display font-semibold text-lg text-white">{pillar.title}</h3>
                <p className="text-sm text-[#A6B3CF] leading-relaxed">{pillar.desc}</p>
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
            <div className="rounded-3xl overflow-hidden border border-[#DCE2EE] bg-[#F6F8FC] aspect-[4/4.3] max-w-md mx-auto lg:mx-0">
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
