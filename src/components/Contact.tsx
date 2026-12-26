import { useState, FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Copy,
  Check,
  MessageSquare,
  FileText,
  Send,
  AlertCircle,
} from "lucide-react";

interface ContactProps {
  onResumeClick: () => void;
}

interface FormState {
  name: string;
  email: string;
  website: string;
  region: string;
  service: string;
  details: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  website?: string;
  details?: string;
}

const EMAIL_ADDRESS = "mohankaka172004@gmail.com";
const UPWORK_URL = "https://www.upwork.com/freelancers/~01857b4ffa572b2815?mp_source=share";
const WHATSAPP_URL =
  "https://wa.me/918585974338?text=Hi%20Mohan%2C%20I%27d%20like%20to%20discuss%20an%20SEO%20project%20for%20my%20website.";

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  website: "",
  region: "United Kingdom",
  service: "Website SEO Audit",
  details: "",
};

export default function Contact({ onResumeClick }: ContactProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (values.website.trim()) {
      const normalized = /^https?:\/\//i.test(values.website.trim())
        ? values.website.trim()
        : `https://${values.website.trim()}`;
      try {
        const parsed = new URL(normalized);
        if (!parsed.hostname.includes(".")) {
          next.website = "Please enter a valid website domain (e.g. example.com).";
        }
      } catch {
        next.website = "Please enter a valid website URL.";
      }
    }
    if (values.details.trim().length < 15) {
      next.details = "Please share a short note about your goals or challenges (at least 15 characters).";
    }
    return next;
  };

  const buildSummary = (values: FormState) => {
    return [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Website: ${values.website.trim() || "Not provided"}`,
      `Target Market: ${values.region}`,
      `Service Needed: ${values.service}`,
      "",
      "Project Details:",
      values.details.trim(),
    ].join("\n");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedSummary(null);
      return;
    }

    const summary = buildSummary(form);
    setSubmittedSummary(summary);
    setCopied(false);

    const subject = `SEO Enquiry (${form.service}) — ${form.name.trim()}`;
    const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
    window.location.href = mailtoUrl;
  };

  const handleCopySummary = async () => {
    const text = submittedSummary || buildSummary(form);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 lg:py-28 relative overflow-hidden border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-blue)]">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-[-0.02em] leading-[1.12] text-[var(--text-main)]"
              >
                Start a conversation about your SEO goals
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-sub)] leading-relaxed">
                Looking for an audit, ongoing on-page and technical SEO support, or a reliable freelance partner for your agency? Reach out directly or prepare a brief using the form.
              </p>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <a
                href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent("SEO Enquiry - MohanInsights")}`}
                className="py-4 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-[var(--accent-blue-soft)] text-[var(--accent-blue)] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Email
                    </span>
                    <span className="block text-sm font-medium text-[var(--text-main)] group-hover:text-[var(--accent-blue)] transition-colors truncate">
                      {EMAIL_ADDRESS}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-main)] shrink-0" />
              </a>

              <a
                href="tel:+918585974338"
                className="py-4 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[var(--accent-violet-soft)] text-[var(--accent-violet)] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Phone / WhatsApp
                    </span>
                    <span className="block text-sm font-medium text-[var(--text-main)] group-hover:text-[var(--accent-blue)] transition-colors tabular-nums">
                      +91 8585974338
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-main)] shrink-0" />
              </a>

              <a
                href={UPWORK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-white/[0.05] text-[var(--text-main)] flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Freelance Platform
                    </span>
                    <span className="block text-sm font-medium text-[var(--text-main)] group-hover:text-[var(--accent-blue)] transition-colors">
                      Hire on Upwork
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-main)] shrink-0" />
              </a>

              <div className="py-4 flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-white/[0.05] text-[var(--text-muted)] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Location
                  </span>
                  <span className="block text-sm font-medium text-[var(--text-main)]">
                    Delhi, India · Remote for UK, UAE &amp; US teams
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 text-sm font-display font-medium text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0"
              >
                WhatsApp Message
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              </a>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 text-sm font-display font-medium text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0"
              >
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              </a>

              <button
                type="button"
                onClick={onResumeClick}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 text-sm font-display font-medium text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[var(--accent-blue)]" />
                Resume
              </button>
            </div>
          </div>

          {/* Right Column: Validated Client Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-1 pb-4 border-b border-white/[0.06]">
                <h3 className="font-display font-semibold text-xl text-[var(--text-main)]">
                  Project Enquiry
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                  No automated email server is connected on this static site. Submitting validates your brief and opens a pre-filled draft in your email app — or copy your brief below.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[var(--text-sub)]"
                  >
                    Your name <span className="text-[var(--accent-blue)]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "err-name" : undefined}
                    className="w-full rounded-xl bg-[#0A0D13] border border-white/10 px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent-blue)] focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p id="err-name" className="text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[var(--text-sub)]"
                  >
                    Email address <span className="text-[var(--accent-blue)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "err-email" : undefined}
                    className="w-full rounded-xl bg-[#0A0D13] border border-white/10 px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent-blue)] focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p id="err-email" className="text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-website"
                    className="block text-xs font-medium text-[var(--text-sub)]"
                  >
                    Website URL <span className="text-[var(--text-muted)]">(optional)</span>
                  </label>
                  <input
                    id="contact-website"
                    type="text"
                    value={form.website}
                    onChange={(e) => handleChange("website", e.target.value)}
                    placeholder="example.com"
                    aria-invalid={Boolean(errors.website)}
                    aria-describedby={errors.website ? "err-website" : undefined}
                    className="w-full rounded-xl bg-[#0A0D13] border border-white/10 px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent-blue)] focus:outline-none transition-colors"
                  />
                  {errors.website && (
                    <p id="err-website" className="text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.website}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-region"
                    className="block text-xs font-medium text-[var(--text-sub)]"
                  >
                    Target market
                  </label>
                  <select
                    id="contact-region"
                    value={form.region}
                    onChange={(e) => handleChange("region", e.target.value)}
                    className="w-full rounded-xl bg-[#0A0D13] border border-white/10 px-4 py-3 text-sm text-[var(--text-main)] focus:border-[var(--accent-blue)] focus:outline-none transition-colors"
                  >
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="UAE / Dubai">UAE / Dubai</option>
                    <option value="United States">United States</option>
                    <option value="India">India</option>
                    <option value="Multiple / International">Multiple / International</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-medium text-[var(--text-sub)]"
                >
                  Service needed
                </label>
                <select
                  id="contact-service"
                  value={form.service}
                  onChange={(e) => handleChange("service", e.target.value)}
                  className="w-full rounded-xl bg-[#0A0D13] border border-white/10 px-4 py-3 text-sm text-[var(--text-main)] focus:border-[var(--accent-blue)] focus:outline-none transition-colors"
                >
                  <option value="Website SEO Audit">Website SEO Audit</option>
                  <option value="Technical SEO">Technical SEO</option>
                  <option value="On-Page SEO">On-Page SEO</option>
                  <option value="Keyword Research">Keyword Research</option>
                  <option value="Local SEO">Local SEO</option>
                  <option value="Content Optimization">Content Optimization</option>
                  <option value="Ongoing Freelance SEO Support">Ongoing Freelance SEO Support</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-details"
                  className="block text-xs font-medium text-[var(--text-sub)]"
                >
                  Project details <span className="text-[var(--accent-blue)]">*</span>
                </label>
                <textarea
                  id="contact-details"
                  rows={4}
                  required
                  value={form.details}
                  onChange={(e) => handleChange("details", e.target.value)}
                  placeholder="Share your main goal, current challenges, or timeline..."
                  aria-invalid={Boolean(errors.details)}
                  aria-describedby={errors.details ? "err-details" : undefined}
                  className="w-full rounded-xl bg-[#0A0D13] border border-white/10 px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent-blue)] focus:outline-none transition-colors resize-y min-h-[112px]"
                />
                {errors.details && (
                  <p id="err-details" className="text-xs text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.details}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent-blue)] hover:bg-[#6189ff] text-white font-display font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Prepare Email Draft
                </button>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.07] text-[var(--text-main)] font-display font-medium text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      Copied Brief
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Enquiry Details
                    </>
                  )}
                </button>
              </div>

              {submittedSummary && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-[var(--accent-blue)]/30 bg-[var(--accent-blue-soft)] p-4 text-xs sm:text-sm text-[var(--text-main)] space-y-1.5"
                >
                  <p className="font-semibold">
                    Email draft prepared for {EMAIL_ADDRESS}
                  </p>
                  <p className="text-[var(--text-sub)] leading-relaxed">
                    If your email app did not open automatically, use <strong>Copy Enquiry Details</strong> and paste the message into your preferred email client or send it via WhatsApp / Upwork.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
