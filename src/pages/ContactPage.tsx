import { type FormEvent, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND } from "../data/agencyData";
import { usePageSeo } from "../lib/seo";
import { usePageContent, usePublicCms } from "../lib/publicCms";
import { Breadcrumbs, Reveal } from "../components/agency/AgencyUI";
import { ContactEnvelopeVisual } from "../components/agency/BannerVisuals";

interface ContactPageProps {
  onNavigate: (href: string) => void;
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  const { services: liveServices } = usePublicCms();
  const pageContent = usePageContent("contact");
  const heroLine1 = pageContent.heroLines[0] || "Have a Vision?";
  const heroLine2 = pageContent.heroLines[1] || "Let's Make It Happen.";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [service, setService] = useState(liveServices[0]?.title ?? "Search Engine Optimisation");
  const [market, setMarket] = useState("United Kingdom");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  usePageSeo({
    title: pageContent.metaTitle || "Contact — MohanInsights Digital Growth Agency",
    description:
      pageContent.metaDescription ||
      "Start a conversation with MohanInsights about SEO, technical audits, international search strategy, or web design.",
    path: "/contact",
  });

  const summaryText = [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    website.trim() ? `Website: ${website.trim()}` : null,
    `Service Focus: ${service}`,
    `Target Market: ${market}`,
    "",
    "Project Details:",
    message.trim(),
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `Project Enquiry — ${service} (${name.trim() || "New Enquiry"})`
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and a brief project message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setPrepared(true);
    window.location.href = mailtoHref;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#05070D]">
      {/* Dark Intro */}
      <section className="relative bg-[#05070D] text-[#F5F7FF] pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-white/[0.06] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_76%_50%,rgba(61,107,255,0.22),rgba(108,78,255,0.08)_55%,transparent_80%)] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <Breadcrumbs
                tone="dark"
                onNavigate={onNavigate}
                items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
              />
              <p className="text-xs sm:text-sm font-medium text-[#8CA8FF] pt-1">Get in Touch</p>
              <h1 className="font-display font-bold text-[2.15rem] sm:text-5xl lg:text-[3.3rem] tracking-[-0.025em] leading-[1.08] text-white">
                {heroLine1}
                <br />
                {heroLine2}
              </h1>
              <p className="font-sans text-[15px] sm:text-base text-[#B5C1DA] leading-[1.6] max-w-md">
                {pageContent.heroSubtitle ||
                  "Tell us about your goals and let's plan the right digital strategy together."}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#contact-form"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2F5BFF] hover:bg-[#4970FF] text-white font-sans font-semibold text-sm transition-colors"
                >
                  Send a Message
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#direct-channels"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("direct-channels")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:border-white/40 hover:bg-white/[0.06] text-white font-sans font-semibold text-sm transition-colors"
                >
                  Our Details
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ContactEnvelopeVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Direct Channels (Light) */}
      <section id="contact-form" className="scroll-mt-20 bg-[#F6F8FC] text-[#0E1320] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Form */}
          <Reveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#DCE2EE] bg-white p-7 sm:p-10 space-y-6 shadow-[0_20px_50px_-34px_rgba(14,19,32,0.18)]"
            >
              <div className="space-y-1.5">
                <h2 className="font-display font-bold text-2xl text-[#0E1320]">
                  Project Enquiry
                </h2>
                <p className="text-sm text-[#5A6780]">
                  Submitting opens your email app with a pre-filled enquiry summary — or copy the
                  summary below to send manually.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#2D384D]">
                    Your name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#DCE2EE] text-sm text-[#0E1320] placeholder:text-[#8A97AE] focus:outline-none focus:border-[#2F5BFF]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#2D384D]">
                    Email address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#DCE2EE] text-sm text-[#0E1320] placeholder:text-[#8A97AE] focus:outline-none focus:border-[#2F5BFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="contact-website" className="block text-sm font-medium text-[#2D384D]">
                    Website URL (optional)
                  </label>
                  <input
                    id="contact-website"
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#DCE2EE] text-sm text-[#0E1320] placeholder:text-[#8A97AE] focus:outline-none focus:border-[#2F5BFF]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-market" className="block text-sm font-medium text-[#2D384D]">
                    Primary target market
                  </label>
                  <select
                    id="contact-market"
                    value={market}
                    onChange={(e) => setMarket(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#DCE2EE] text-sm text-[#0E1320] focus:outline-none focus:border-[#2F5BFF]"
                  >
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="United States">United States</option>
                    <option value="United Arab Emirates">United Arab Emirates</option>
                    <option value="India">India</option>
                    <option value="Multiple / International">Multiple / International</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-service" className="block text-sm font-medium text-[#2D384D]">
                  Service focus
                </label>
                <select
                  id="contact-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#DCE2EE] text-sm text-[#0E1320] focus:outline-none focus:border-[#2F5BFF]"
                >
                  {liveServices.map((item) => (
                    <option key={item.id} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                  <option value="General Enquiry / Audit">General Enquiry / Audit</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#2D384D]">
                  Tell us about your project *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your main goals, current challenges, or timeline..."
                  className="w-full px-4 py-3 rounded-xl bg-[#F8FAFD] border border-[#DCE2EE] text-sm text-[#0E1320] placeholder:text-[#8A97AE] focus:outline-none focus:border-[#2F5BFF] resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-rose-600 font-medium">
                  {error}
                </p>
              )}

              {prepared && (
                <div className="rounded-xl border border-[#C9D8FF] bg-[#EEF3FF] p-4 space-y-2 text-sm text-[#1E3369]">
                  <p className="font-semibold">
                    Email draft prepared for {BRAND.email}.
                  </p>
                  <p className="text-xs leading-relaxed text-[#384C82]">
                    If your email app didn&apos;t open automatically, click Copy Summary and send it
                    directly to {BRAND.email} or via WhatsApp.
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2F5BFF] hover:bg-[#1F44D6] text-white font-display font-semibold text-sm transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Prepare Email Enquiry
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#DCE2EE] bg-white hover:border-[#2F5BFF]/50 text-[#0E1320] font-display font-semibold text-sm transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      Copy Summary
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>

          {/* Direct Channels */}
          <Reveal delay={0.08} className="lg:col-span-5 space-y-6">
            <div
              id="direct-channels"
              className="scroll-mt-24 rounded-3xl bg-[#090D18] text-[#F5F7FF] p-7 sm:p-9 space-y-6 border border-white/[0.06]"
            >
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.06em] text-[#8CA8FF]">
                  Direct Channels
                </p>
                <h2 className="font-display font-bold text-2xl text-white">
                  Reach MohanInsights Directly
                </h2>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:border-[#2F5BFF]/60 p-4 transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#6E94FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#8B98B5]">Email</p>
                    <p className="text-sm font-medium text-white break-all">{BRAND.email}</p>
                  </div>
                </a>

                <a
                  href={BRAND.phoneHref}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:border-[#2F5BFF]/60 p-4 transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#6E94FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#8B98B5]">Phone</p>
                    <p className="text-sm font-medium text-white tabular-nums">{BRAND.phone}</p>
                  </div>
                </a>

                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:border-[#2F5BFF]/60 p-4 transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <MessageCircle
                      className="w-5 h-5 text-[#6E94FF] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-[#8B98B5]">WhatsApp</p>
                      <p className="text-sm font-medium text-white">Message us directly</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8B98B5] shrink-0 mt-1" aria-hidden="true" />
                </a>

                <a
                  href={BRAND.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:border-[#2F5BFF]/60 p-4 transition-colors"
                >
                  <div>
                    <p className="text-xs text-[#8B98B5]">Freelance Profile</p>
                    <p className="text-sm font-medium text-white">Hire on Upwork</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8B98B5] shrink-0 mt-1" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center gap-2 text-xs text-[#9BA8C4]">
                <MapPin className="w-4 h-4 text-[#6E94FF] shrink-0" aria-hidden="true" />
                <span>
                  Based in {BRAND.location} · Serving {BRAND.markets}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
