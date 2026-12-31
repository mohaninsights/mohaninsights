import { useMemo } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { BRAND, PROCESS_STEPS } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { usePageContent, usePublicCms, useResolvedCmsImage } from "../lib/publicCms";
import { Breadcrumbs, Reveal } from "../components/agency/AgencyUI";
import { EditorialHeroBackdrop } from "../components/agency/EditorialHeroBackdrop";
import { ServicesTilesVisual } from "../components/agency/BannerVisuals";
import CtaSection from "../components/agency/CtaSection";

interface ServicesPageProps {
  onNavigate: (href: string) => void;
}

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const { services } = usePublicCms();
  const pageContent = usePageContent("services");
  const customHeroImg = useResolvedCmsImage(pageContent.heroImage, "");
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
    <div className="bg-[#F7F5F0]">
      {/* Alabaster Editorial Header Band */}
      <section className="relative bg-[#F7F5F0] text-[#040A1C] pt-[72px] border-b border-[#CFCAC0] overflow-hidden">
        <EditorialHeroBackdrop watermark="SERVICES" indexLabel="01 / SERVICES" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-8 py-9 sm:py-11 lg:py-6 lg:min-h-[clamp(440px,calc(100svh-72px),610px)] flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-4 lg:space-y-4"
            >
              <Breadcrumbs
                tone="light"
                onNavigate={onNavigate}
                items={[{ label: "Home", href: "/" }, { label: "Services" }]}
              />
              <div className="flex items-center gap-3 pt-0.5">
                <span aria-hidden="true" className="inline-block w-2 h-3.5 bg-[#0B28F5] -skew-x-[16deg]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B28F5]">
                  Our Services
                </span>
                <span aria-hidden="true" className="h-px w-10 bg-[#0B28F5]/45" />
              </div>
              <h1 className="font-editorial font-bold uppercase text-5xl sm:text-6xl leading-[0.93] text-[#040A1C]">
                {heroLine1}
                <br />
                {heroLine2}
              </h1>
              <p className="font-sans text-[15px] sm:text-base text-[#2F3748] leading-[1.6] max-w-md">
                {pageContent.heroSubtitle ||
                  "SEO, Content, Social Media and Web Development Built to Move Your Business Forward."}
              </p>
              <div className="pt-1">
                <a
                  href="#seo"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("seo")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] text-white font-sans font-semibold text-sm transition-all shadow-[5px_5px_0_#040A1C] hover:shadow-[2px_2px_0_#040A1C] hover:translate-x-[3px] hover:translate-y-[3px]"
                >
                  {pageContent.sections.heroButton || "Explore All Services"}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-7">
              {customHeroImg ? (
                <div className="relative border-[1.5px] border-[#040A1C] bg-[#EFECE5] aspect-[16/10] overflow-hidden shadow-[6px_6px_0_#0B28F5]">
                  <img
                    src={customHeroImg}
                    alt={`${heroLine1} ${heroLine2}`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              ) : (
                <ServicesTilesVisual onNavigate={onNavigate} />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Alabaster & Midnight Service Bands */}
      {services.map((service, index) => {
        const isLight = index % 2 === 0;
        const isReversed = index % 2 === 1;

        return (
          <section
            key={service.id}
            id={service.id}
            className={`scroll-mt-20 py-16 sm:py-22 border-b ${
              isLight
                ? "bg-[#F7F5F0] text-[#040A1C] border-[#D5D0C6]"
                : "bg-[#030818] text-white border-white/10"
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
                      className={`font-mono tabular-nums font-semibold ${
                        isLight ? "text-[#0B28F5]" : "text-[#7E98FF]"
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={isLight ? "text-[#B8B2A6]" : "text-white/25"}
                    >
                      /
                    </span>
                    <span
                      className={`uppercase tracking-[0.16em] text-[11px] font-semibold ${
                        isLight ? "text-[#5D6475]" : "text-[#9AA6C2]"
                      }`}
                    >
                      Capability
                    </span>
                  </div>

                  <h2
                    className={`font-editorial font-bold text-4xl sm:text-5xl leading-[0.98] ${
                      isLight ? "text-[#040A1C]" : "text-white"
                    }`}
                  >
                    {service.title}
                  </h2>

                  <p
                    className={`text-base leading-relaxed max-w-xl ${
                      isLight ? "text-[#32394A]" : "text-[#B8C4DE]"
                    }`}
                  >
                    {service.fullDesc}
                  </p>

                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t ${
                      isLight ? "border-[#D5D0C6]" : "border-white/15"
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
                              isLight ? "text-[#2A3142]" : "text-[#C4CFE6]"
                            }`}
                          >
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isLight ? "text-[#0B28F5]" : "text-[#7E98FF]"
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
                        className={`font-sans font-semibold text-[11px] uppercase tracking-[0.14em] mb-3 ${
                          isLight ? "text-[#5D6475]" : "text-[#7E98FF]"
                        }`}
                      >
                        Deliverables
                      </h3>
                      <ul className="space-y-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2 text-sm leading-snug ${
                              isLight ? "text-[#2A3142]" : "text-[#C4CFE6]"
                            }`}
                          >
                            <ArrowRight
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isLight ? "text-[#0B28F5]" : "text-[#7E98FF]"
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
                      className={`inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.14em] transition-colors ${
                        isLight
                          ? "text-[#0B28F5] hover:text-[#040A1C]"
                          : "text-[#7E98FF] hover:text-white"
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
                    className={`rounded-none overflow-hidden border aspect-[4/3] ${
                      isLight
                        ? "bg-[#EFECE5] border-[#CFCAC0]"
                        : "bg-[#09122B] border-white/15"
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

      {/* Process Strip (Alabaster) */}
      <section className="bg-white text-[#040A1C] py-20 sm:py-24 border-b border-[#D5D0C6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-3 mb-12">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B28F5]">
                Delivery Workflow
              </span>
              <span aria-hidden="true" className="h-px w-12 bg-[#0B28F5]/45" />
            </div>
            <h2 className="font-editorial font-bold text-4xl sm:text-5xl leading-[0.98] text-[#040A1C]">
              How Every Engagement Moves Forward
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal
                key={step.number}
                delay={i * 0.05}
                className="border-t-2 border-[#040A1C] pt-4 space-y-2.5"
              >
                <span className="font-mono text-xs font-semibold text-[#0B28F5] tabular-nums block">
                  {step.number}
                </span>
                <h3 className="font-sans font-bold text-base text-[#040A1C]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#32394A] leading-relaxed">{step.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        onNavigate={onNavigate}
        title={pageContent.sections.ctaTitle || "Not sure which service fits first?"}
        subtitle={
          pageContent.sections.ctaSubtitle ||
          "Share Your Website URL and Goals. We'll Outline a Clear, Prioritised Starting Scope."
        }
        buttonLabel="Request a Scope Review"
      />
    </div>
  );
}
