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
  title = "Let's make your next move count.",
  subtitle,
  buttonLabel = "Start a Conversation",
}: CtaSectionProps) {
  return (
    <section className="relative bg-[#030818] text-white overflow-hidden border-t border-white/10">
      <img
        src={AGENCY_MEDIA.prismCta}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-y-0 right-0 w-full md:w-[68%] h-full object-cover object-right opacity-90 pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#030818] via-[#030818]/92 to-[#030818]/20 pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <Reveal className="flex flex-col md:flex-row md:items-center justify-between gap-7">
          <div className="flex items-start gap-5 max-w-2xl">
            <span aria-hidden="true" className="w-px self-stretch bg-white/30 shrink-0 min-h-[42px]" />
            <div className="space-y-2">
              <h2 className="font-editorial font-bold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.015em] leading-[1.04] text-white">
                {title}
              </h2>
              {subtitle && (
                <p className="text-sm sm:text-base text-[#BAC5DC] leading-relaxed max-w-xl">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/contact");
            }}
            className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-none bg-[#0B28F5] hover:bg-[#1E3CFF] text-white font-sans font-semibold text-sm transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
          >
            {buttonLabel}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
