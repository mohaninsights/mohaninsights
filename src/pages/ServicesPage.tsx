import { useMemo } from "react";
import { ArrowRight, Check } from "lucide-react";
import { BRAND, PROCESS_STEPS, SERVICES } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { Breadcrumbs, Reveal } from "../components/agency/AgencyUI";
import CtaSection from "../components/agency/CtaSection";

interface ServicesPageProps {
  onNavigate: (href: string) => void;
}

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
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
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.shortDesc,
          },
        })),
      },
    }),
    []
  );

  usePageSeo({
    title: "Services — MohanInsights Digital Growth Agency",
    description:
      "Search engine optimisation, technical SEO, international SEO, content marketing, social media marketing, and SEO-ready web design for growing brands.",
    path: "/services",
    jsonLd,
  });

  return (
    <div className="bg-[#05070D]">
      {/* Dark Header Band */}
      <section className="relative bg-[#05070D] text-[#F5F7FF] pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-white/[0.06] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(47,91,255,0.16)_0%,transparent_70%)] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            tone="dark"
            onNavigate={onNavigate}
            items={[{ label: "Home", href: "/" }, { label: "Services" }]}
          />
          <div className="mt-6 max-w-3xl space-y-5">
            <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#8CA8FF]">
              Capabilities · Strategy to Execution
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.06] text-white text-balance">
              Practical Services Built for Sustainable Search Growth
            </h1>
            <p className="text-base sm:text-lg text-[#B5C1DA] leading-relaxed max-w-2xl">
              Every engagement starts with clean priorities, plain-English deliverables, and honest
              tracking — designed for businesses competing across India, the UK, UAE, and USA.
            </p>
          </div>

          {/* Quick Jump Links */}
          <div className="mt-10 pt-8 border-t border-white/[0.08] flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="text-[#9BA8C4] hover:text-white transition-colors inline-flex items-center gap-2"
              >
                <span className="font-mono text-xs text-[#6E94FF] tabular-nums">
                  {service.number}
                </span>
                <span>{service.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Light & Dark Service Bands */}
      {SERVICES.map((service, index) => {
        const isLight = index % 2 === 0;
        const isReversed = index % 2 === 1;

        return (
          <section
            key={service.id}
            id={service.id}
            className={`scroll-mt-20 py-20 sm:py-28 border-b ${
              isLight
                ? "bg-[#F6F8FC] text-[#0E1320] border-[#E1E6F0]"
                : "bg-[#090D18] text-[#F5F7FF] border-white/[0.06]"
            }`}
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                  isReversed ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Copy Column */}
                <Reveal className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-3 text-xs sm:text-sm font-medium">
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
                    <span className={isLight ? "text-[#4D5A72]" : "text-[#9BA8C4]"}>
                      MohanInsights Capability
                    </span>
                  </div>

                  <h2
                    className={`font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.12] ${
                      isLight ? "text-[#0E1320]" : "text-white"
                    }`}
                  >
                    {service.title}
                  </h2>

                  <p
                    className={`text-base sm:text-lg leading-relaxed max-w-2xl ${
                      isLight ? "text-[#3F4C63]" : "text-[#B8C4DE]"
                    }`}
                  >
                    {service.fullDesc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3">
                    <div
                      className={`rounded-2xl p-6 border ${
                        isLight
                          ? "bg-white border-[#E1E6F0]"
                          : "bg-white/[0.03] border-white/[0.08]"
                      }`}
                    >
                      <h3
                        className={`font-display font-semibold text-sm mb-3.5 ${
                          isLight ? "text-[#0E1320]" : "text-white"
                        }`}
                      >
                        Key Benefits
                      </h3>
                      <ul className="space-y-2.5">
                        {service.benefits.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                              isLight ? "text-[#3F4C63]" : "text-[#B8C4DE]"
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

                    <div
                      className={`rounded-2xl p-6 border ${
                        isLight
                          ? "bg-white border-[#E1E6F0]"
                          : "bg-white/[0.03] border-white/[0.08]"
                      }`}
                    >
                      <h3
                        className={`font-display font-semibold text-sm mb-3.5 ${
                          isLight ? "text-[#0E1320]" : "text-white"
                        }`}
                      >
                        Core Deliverables
                      </h3>
                      <ul className="space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                              isLight ? "text-[#3F4C63]" : "text-[#B8C4DE]"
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

                  <div className="pt-2">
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
                      Discuss {service.title}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>

                {/* Visual Column */}
                <Reveal delay={0.08} className="lg:col-span-5">
                  <div
                    className={`rounded-3xl overflow-hidden border aspect-[4/3] ${
                      isLight
                        ? "bg-white border-[#DCE2EE] shadow-[0_20px_50px_-28px_rgba(14,19,32,0.22)]"
                        : "bg-[#05070D] border-white/[0.08] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]"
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
