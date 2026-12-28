import { useMemo } from "react";
import { ArrowRight, Check } from "lucide-react";
import { BRAND, PROCESS_STEPS } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { usePageContent, usePublicCms } from "../lib/publicCms";
import { Breadcrumbs, Reveal } from "../components/agency/AgencyUI";
import { ServicesTilesVisual } from "../components/agency/BannerVisuals";
import CtaSection from "../components/agency/CtaSection";

interface ServicesPageProps {
  onNavigate: (href: string) => void;
}

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const { services } = usePublicCms();
  const pageContent = usePageContent("services");
  const heroLine1 = pageContent.heroLines[0] || "Smart Strategies.";
  const heroLine2 = pageContent.heroLines[1] || "Powerful Digital Solutions.";

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Digital Growth & SEO Services",
      provider: {
        "@type": "Organization",
        name: BRAND.name,
        url: BRAND.siteUrl,
      },
      areaServed: ["India", "United Kingdom", "United Arab Emirates", "United States"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "MohanInsights Services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.shortDesc,
          },
        })),
      },
    }),
    [services]
  );

  usePageSeo({
    title: pageContent.metaTitle || "Services — MohanInsights Digital Growth Agency",
    description:
      pageContent.metaDescription ||
      "Search engine optimisation, technical SEO, international SEO, content marketing, social media marketing, and SEO-ready web design for growing brands.",
    path: "/services",
    jsonLd,
  });

  return (
    <div className="bg-[#05070D]">
      {/* Dark Header Band */}
      <section className="relative bg-[#05070D] text-[#F5F7FF] pt-28 pb-16 sm:pt-36 sm:pb-22 border-b border-white/[0.06] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_76%_50%,rgba(47,91,255,0.22),rgba(108,78,255,0.08)_55%,transparent_80%)] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <Breadcrumbs
                tone="dark"
                onNavigate={onNavigate}
                items={[{ label: "Home", href: "/" }, { label: "Services" }]}
              />
              <p className="text-xs sm:text-sm font-medium text-[#8CA8FF] pt-1">Our Services</p>
              <h1 className="font-display font-bold text-[2.1rem] sm:text-5xl tracking-[-0.025em] leading-[1.08] text-white">
                {heroLine1}
                <br />
                {heroLine2}
              </h1>
              <p className="font-sans text-[15px] sm:text-base text-[#B5C1DA] leading-[1.6] max-w-md">
                {pageContent.heroSubtitle ||
                  "SEO, content, social media and web development built to move your business forward."}
              </p>
              <div className="pt-2">
                <a
                  href="#seo"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("seo")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2F5BFF] hover:bg-[#4970FF] text-white font-sans font-semibold text-sm transition-colors"
                >
                  Explore All Services
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ServicesTilesVisual onNavigate={onNavigate} />
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Light & Dark Service Bands */}
      {services.map((service, index) => {
        const isLight = index % 2 === 0;
        const isReversed = index % 2 === 1;

        return (
          <section
            key={service.id}
            id={service.id}
            className={`scroll-mt-20 py-16 sm:py-22 border-b ${
              isLight
                ? "bg-[#F6F8FC] text-[#0E1320] border-[#E1E6F0]"
                : "bg-[#090D18] text-[#F5F7FF] border-white/[0.06]"
            }`}
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                  isReversed ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Copy Column */}
                <Reveal className="lg:col-span-7 space-y-5">
                  <div className="flex items-center gap-2.5 text-xs font-medium">
                    <span
                      className={`font-mono tabular-nums ${
                        isLight ? "text-[#2F5BFF]" : "text-[#8CA8FF]"
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={isLight ? "text-[#CBD3E1]" : "text-white/20"}
                    >
                      ·
                    </span>
                    <span className={isLight ? "text-[#5A6780]" : "text-[#9BA8C4]"}>
                      Capability
                    </span>
                  </div>

                  <h2
                    className={`font-display font-bold text-2xl sm:text-4xl tracking-[-0.025em] leading-[1.12] ${
                      isLight ? "text-[#0E1320]" : "text-white"
                    }`}
                  >
                    {service.title}
                  </h2>

                  <p
                    className={`text-base leading-relaxed max-w-xl ${
                      isLight ? "text-[#3F4C63]" : "text-[#B8C4DE]"
                    }`}
                  >
                    {service.fullDesc}
                  </p>

                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t ${
                      isLight ? "border-[#DDE3EE]" : "border-white/[0.1]"
                    }`}
                  >
                    <div>
                      <h3
                        className={`font-display font-semibold text-xs uppercase tracking-[0.06em] mb-3 ${
                          isLight ? "text-[#5A6780]" : "text-[#8CA8FF]"
                        }`}
                      >
                        Outcomes
                      </h3>
                      <ul className="space-y-2">
                        {service.benefits.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2 text-sm leading-snug ${
                              isLight ? "text-[#2D384D]" : "text-[#C4CFE6]"
                            }`}
                          >
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isLight ? "text-[#2F5BFF]" : "text-[#6E94FF]"
                              }`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3
                        className={`font-display font-semibold text-xs uppercase tracking-[0.06em] mb-3 ${
                          isLight ? "text-[#5A6780]" : "text-[#8CA8FF]"
                        }`}
                      >
                        Deliverables
                      </h3>
                      <ul className="space-y-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2 text-sm leading-snug ${
                              isLight ? "text-[#2D384D]" : "text-[#C4CFE6]"
                            }`}
                          >
                            <ArrowRight
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isLight ? "text-[#6C4EFF]" : "text-[#9B87FF]"
                              }`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-1">
                    <a
                      href="/contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("/contact");
                      }}
                      className={`inline-flex items-center gap-2 text-sm font-display font-semibold transition-colors ${
                        isLight
                          ? "text-[#2F5BFF] hover:text-[#1F44D6]"
                          : "text-[#8CA8FF] hover:text-white"
                      }`}
                    >
                      Discuss this service
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>

                {/* Visual Column (Exact 4:3 Editorial Photo) */}
                <Reveal delay={0.08} className="lg:col-span-5">
                  <div
                    className={`rounded-2xl overflow-hidden border aspect-[4/3] ${
                      isLight
                        ? "bg-[#EDF1F7] border-[#DCE2EE] shadow-[0_18px_40px_-28px_rgba(14,19,32,0.2)]"
                        : "bg-[#05070D] border-white/[0.09] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]"
                    }`}
                  >
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      {/* Process Strip (Light) */}
      <section className="bg-white text-[#0E1320] py-20 sm:py-28 border-b border-[#E1E6F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#2F5BFF]">
              Delivery Workflow
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em]">
              How Every Engagement Moves Forward
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal
                key={step.number}
                delay={i * 0.05}
                className="rounded-2xl border border-[#E1E6F0] bg-[#F8FAFD] p-6 space-y-3"
              >
                <span className="font-mono text-xs text-[#2F5BFF] tabular-nums block">
                  {step.number}
                </span>
                <h3 className="font-display font-semibold text-lg text-[#0E1320]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4D5A72] leading-relaxed">{step.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        onNavigate={onNavigate}
        title="Not Sure Which Service Fits First?"
        subtitle="Share your website URL and goals. We'll outline a clear, prioritised starting scope with no pressure or inflated promises."
        buttonLabel="Request a Scope Review"
      />
    </div>
  );
}
