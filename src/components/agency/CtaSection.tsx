import { ArrowRight } from "lucide-react";
import { AGENCY_MEDIA } from "../../data/agencyData";
import { Reveal } from "./AgencyUI";

interface CtaSectionProps {
  onNavigate: (href: string) => void;
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
}

export default function CtaSection({
  onNavigate,
  title = "Ready to Build Your Next Growth Story?",
  subtitle = "Tell us about your website, target markets, and goals. We'll respond with clear, honest next steps.",
  buttonLabel = "Start a Conversation",
}: CtaSectionProps) {
  return (
    <section className="relative bg-[#05070D] text-[#F5F7FF] overflow-hidden border-t border-white/[0.06]">
      <img
        src={AGENCY_MEDIA.cta3d}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-45 pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#05070D]/85 via-[#05070D]/72 to-[#05070D]/92 pointer-events-none"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 py-24 sm:py-32 text-center">
        <Reveal className="space-y-6">
          <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#8CA8FF]">
            Let&apos;s Work Together
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.1] text-white">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-[#C4CFE6] max-w-xl mx-auto leading-relaxed">
            {subtitle}
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/contact");
              }}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#2F5BFF] hover:bg-[#4970FF] text-white font-display font-semibold text-sm sm:text-base transition-colors"
            >
              {buttonLabel}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
