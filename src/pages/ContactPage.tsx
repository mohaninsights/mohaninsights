import { type FormEvent, useState } from "react";
import { motion } from "motion/react";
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
import { usePageContent, usePublicCms, useResolvedCmsImage } from "../lib/publicCms";
import { Breadcrumbs, Reveal } from "../components/agency/AgencyUI";
import { EditorialHeroBackdrop } from "../components/agency/EditorialHeroBackdrop";
import { ContactEnvelopeVisual } from "../components/agency/BannerVisuals";

interface ContactPageProps {
  onNavigate: (href: string) => void;
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  const { services: liveServices } = usePublicCms();
  const pageContent = usePageContent("contact");
  const customHeroImg = useResolvedCmsImage(pageContent.heroImage, "");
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
    <div className="bg-[#F7F5F0]">
      {/* Alabaster Editorial Intro */}
      <section className="relative bg-[#F7F5F0] text-[#040A1C] pt-[72px] border-b border-[#CFCAC0] overflow-hidden">
        <EditorialHeroBackdrop watermark="CONNECT" indexLabel="06 / CONTACT" />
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
                items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
              />
              <div className="flex items-center gap-3 pt-0.5">
                <span aria-hidden="true" className="inline-block w-2 h-3.5 bg-[#0B28F5] -skew-x-[16deg]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B28F5]">
                  Get in Touch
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
                  "Tell Us About Your Goals and Let's Plan the Right Digital Strategy Together."}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-4">
                <a
                  href="#contact-form"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] text-white font-sans font-semibold text-sm transition-all shadow-[5px_5px_0_#040A1C] hover:shadow-[2px_2px_0_#040A1C] hover:translate-x-[3px] hover:translate-y-[3px]"
                >
                  {pageContent.sections.heroButton || "Send a Message"}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </a>
                <a
                  href="#direct-channels"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("direct-channels")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-none border border-[#040A1C] bg-[#F7F5F0]/80 hover:bg-[#040A1C] hover:text-white text-[#040A1C] font-sans font-semibold text-sm transition-colors"
                >
                  Our Details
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
                <ContactEnvelopeVisual />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Direct Channels */}
      <section id="contact-form" className="scroll-mt-20 bg-[#F7F5F0] text-[#040A1C] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Form */}
          <Reveal className="lg:col-span-7">
            {submittedLead ? (
              <div className="rounded-none border border-emerald-300 bg-white p-7 sm:p-10 space-y-6">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-none bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-display font-bold text-2xl text-[#0E1320]">
                      Enquiry Received!
                    </h2>
                    <p className="text-sm text-[#4D5A72] leading-relaxed">
                      Thank You, <span className="font-semibold text-[#0E1320]">{submittedLead.name}</span>. Your
                      Project Details Have Been Sent Directly to Our Dashboard — You Don&apos;t Need to
                      Open an Email App. We&apos;ll Reply to{" "}
                      <span className="font-medium text-[#0E1320]">{submittedLead.email}</span> Shortly.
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
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] text-white font-sans font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>

                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-none border border-[#CFCAC0] bg-white hover:border-[#040A1C] text-[#040A1C] font-sans font-semibold text-sm transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Also Email Directly
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-none border border-[#CFCAC0] bg-white hover:border-[#040A1C] text-[#040A1C] font-sans font-semibold text-sm transition-colors cursor-pointer"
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
              className="rounded-none border border-[#CFCAC0] bg-white p-7 sm:p-10 space-y-6"
            >
              <div className="space-y-1.5">
                <h2 className="font-display font-bold text-2xl text-[#0E1320]">
                  Project Enquiry
                </h2>
                <p className="text-sm text-[#5A6780]">
                  {pageContent.sections.formIntro ||
                    "Submit Your Project Details Below — Your Enquiry Goes Straight to Our Team Dashboard Without Needing to Open an Email App."}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#353D52]">
                    Your name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-2.5 rounded-none bg-[#F7F5F0] border border-[#CFCAC0] text-sm text-[#040A1C] placeholder:text-[#787F92] focus:outline-none focus:border-[#0B28F5]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#353D52]">
                    Email address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-2.5 rounded-none bg-[#F7F5F0] border border-[#CFCAC0] text-sm text-[#040A1C] placeholder:text-[#787F92] focus:outline-none focus:border-[#0B28F5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="contact-website" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#353D52]">
                    Website URL (optional)
                  </label>
                  <input
                    id="contact-website"
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full px-4 py-2.5 rounded-none bg-[#F7F5F0] border border-[#CFCAC0] text-sm text-[#040A1C] placeholder:text-[#787F92] focus:outline-none focus:border-[#0B28F5]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-market" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#353D52]">
                    Primary target market
                  </label>
                  <select
                    id="contact-market"
                    value={market}
                    onChange={(e) => setMarket(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-none bg-[#F7F5F0] border border-[#CFCAC0] text-sm text-[#040A1C] focus:outline-none focus:border-[#0B28F5]"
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
                <label htmlFor="contact-service" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#353D52]">
                  Service focus
                </label>
                <select
                  id="contact-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-none bg-[#F7F5F0] border border-[#CFCAC0] text-sm text-[#040A1C] focus:outline-none focus:border-[#0B28F5]"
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
                <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#353D52]">
                  Tell us about your project *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your main goals, current challenges, or timeline..."
                  className="w-full px-4 py-3 rounded-none bg-[#F7F5F0] border border-[#CFCAC0] text-sm text-[#040A1C] placeholder:text-[#787F92] focus:outline-none focus:border-[#0B28F5] resize-y"
                />
              </div>

              {error && (
                <div role="alert" className="rounded-none border border-rose-300 bg-rose-50 p-3.5 text-sm text-rose-800 space-y-2">
                  <p className="font-medium">{error}</p>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-900 underline"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    Send via Email App Instead
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] disabled:opacity-65 text-white font-sans font-semibold text-sm transition-colors cursor-pointer"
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
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-none border border-[#040A1C] bg-transparent hover:bg-[#040A1C] hover:text-white text-[#040A1C] font-sans font-semibold text-sm transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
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
              className="scroll-mt-24 rounded-none bg-[#030818] text-white p-7 sm:p-9 space-y-6 border border-[#030818]"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7D9BFF]">
                    Direct Channels
                  </span>
                  <span className="h-px w-10 bg-[#0B28F5]" aria-hidden="true" />
                </div>
                <h2 className="font-editorial font-bold text-3xl text-white uppercase tracking-[-0.01em]">
                  Reach MohanInsights Directly
                </h2>
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-start gap-3.5 rounded-none border border-white/15 bg-white/[0.03] hover:border-[#0B28F5] hover:bg-[#0B28F5]/10 p-4 transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#5E7BFF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#9AA6C2]">Email</p>
                    <p className="text-sm font-medium text-white break-all">{BRAND.email}</p>
                  </div>
                </a>

                <a
                  href={BRAND.phoneHref}
                  className="flex items-start gap-3.5 rounded-none border border-white/15 bg-white/[0.03] hover:border-[#0B28F5] hover:bg-[#0B28F5]/10 p-4 transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#5E7BFF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#9AA6C2]">Phone</p>
                    <p className="text-sm font-medium text-white tabular-nums">{BRAND.phone}</p>
                  </div>
                </a>

                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-3 rounded-none border border-white/15 bg-white/[0.03] hover:border-[#0B28F5] hover:bg-[#0B28F5]/10 p-4 transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <MessageCircle
                      className="w-5 h-5 text-[#5E7BFF] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.12em] text-[#9AA6C2]">WhatsApp</p>
                      <p className="text-sm font-medium text-white">Message Us Directly</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#9AA6C2] shrink-0 mt-1" aria-hidden="true" />
                </a>

                <a
                  href={BRAND.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-3 rounded-none border border-white/15 bg-white/[0.03] hover:border-[#0B28F5] hover:bg-[#0B28F5]/10 p-4 transition-colors"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#9AA6C2]">Freelance Profile</p>
                    <p className="text-sm font-medium text-white">Hire on Upwork</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#9AA6C2] shrink-0 mt-1" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-4 border-t border-white/15 flex items-center gap-2 text-xs text-[#B8C4DE]">
                <MapPin className="w-4 h-4 text-[#5E7BFF] shrink-0" aria-hidden="true" />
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
