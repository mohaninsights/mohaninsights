import { type FormEvent, useState } from "react";
import { doc, setDoc } from "firebase/firestore/lite";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BRAND } from "../data/agencyData";
import { publicDb } from "../lib/firebase";
import type { Lead } from "../admin/types";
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
  const [submitting, setSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<Lead | null>(null);
  const [copied, setCopied] = useState(false);

  usePageSeo({
    title: pageContent.metaTitle || "Contact — MohanInsights Digital Growth Agency",
    description:
      pageContent.metaDescription ||
      "Start a conversation with MohanInsights about SEO, technical audits, international search strategy, or web design.",
    path: "/contact",
  });

  const activeName = submittedLead ? submittedLead.name : name.trim();
  const activeEmail = submittedLead ? submittedLead.email : email.trim();
  const activeWebsite = submittedLead ? submittedLead.company : website.trim();
  const activeService = submittedLead ? submittedLead.service : service;
  const activeMarket = submittedLead ? submittedLead.country : market;
  const activeMessage = submittedLead ? submittedLead.notes : message.trim();

  const summaryText = [
    `Name: ${activeName}`,
    `Email: ${activeEmail}`,
    activeWebsite ? `Website: ${activeWebsite}` : null,
    `Service Focus: ${activeService}`,
    `Target Market: ${activeMarket}`,
    "",
    "Project Details:",
    activeMessage,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `Project Enquiry — ${activeService} (${activeName || "New Enquiry"})`
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedWebsite = website.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your name, email address, and a brief project message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setSubmitting(true);

    const nowIso = new Date().toISOString();
    const leadId = `lead-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const newLead: Lead = {
      id: leadId,
      name: trimmedName.slice(0, 140),
      company: trimmedWebsite.slice(0, 160),
      email: trimmedEmail.slice(0, 160),
      country: market.slice(0, 100),
      service: (service || "General Enquiry / Audit").slice(0, 140),
      source: "Website Form",
      status: "New",
      followUpDate: nowIso.slice(0, 10),
      assignedTo: "Mohan Kumar",
      estimatedValue: 0,
      notes: trimmedMessage.slice(0, 3000),
      createdAt: nowIso,
    };

    try {
      await setDoc(doc(publicDb, "leads", leadId), newLead);
      setSubmittedLead(newLead);
    } catch {
      setError(
        `We couldn't submit your enquiry right now. Please try again, or use Copy Summary / Send via Email to reach ${BRAND.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedLead(null);
    setName("");
    setEmail("");
    setWebsite("");
    setMessage("");
    setError(null);
    setCopied(false);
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
            {submittedLead ? (
              <div className="rounded-3xl border border-emerald-200 bg-white p-7 sm:p-10 space-y-6 shadow-[0_20px_50px_-34px_rgba(14,19,32,0.18)]">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-display font-bold text-2xl text-[#0E1320]">
                      Enquiry Received!
                    </h2>
                    <p className="text-sm text-[#4D5A72] leading-relaxed">
                      Thank you, <span className="font-semibold text-[#0E1320]">{submittedLead.name}</span>. Your
                      project details have been sent directly to our dashboard — you don&apos;t need to
                      open an email app. We&apos;ll reply to{" "}
                      <span className="font-medium text-[#0E1320]">{submittedLead.email}</span> shortly.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E6EAF2] bg-[#F8FAFD] p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64728A] mb-0.5">
                      Name
                    </span>
                    <span className="text-[#0E1320] font-medium">{submittedLead.name}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64728A] mb-0.5">
                      Email
                    </span>
                    <span className="text-[#0E1320] font-medium break-all">{submittedLead.email}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64728A] mb-0.5">
                      Service
                    </span>
                    <span className="text-[#0E1320] font-medium">{submittedLead.service}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64728A] mb-0.5">
                      Target Market
                    </span>
                    <span className="text-[#0E1320] font-medium">{submittedLead.country}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2F5BFF] hover:bg-[#1F44D6] text-white font-display font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>

                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#DCE2EE] bg-white hover:border-[#2F5BFF]/50 text-[#0E1320] font-display font-semibold text-sm transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Also Email Directly
                  </a>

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
              </div>
            ) : (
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
                  Submit your project details below — your enquiry goes straight to our team
                  dashboard without needing to open an email app.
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
                <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700 space-y-2">
                  <p className="font-medium">{error}</p>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-800 underline"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    Send via Email App instead
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2F5BFF] hover:bg-[#1F44D6] disabled:opacity-65 text-white font-display font-semibold text-sm transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      Sending Enquiry...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      Send Enquiry
                    </>
                  )}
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
            )}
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
