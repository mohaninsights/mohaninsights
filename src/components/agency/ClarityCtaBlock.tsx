import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, LayoutGrid, PhoneCall } from "lucide-react";
import { BRAND } from "../../data/agencyData";

interface ClarityCtaBlockProps {
  onNavigate: (href: string) => void;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ClarityCtaBlock({ onNavigate }: ClarityCtaBlockProps) {
  return (
    <motion.div
      id="services-cta"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.38, ease: EASE_OUT }}
      className="relative overflow-hidden bg-[#030818] text-white px-6 sm:px-8 lg:px-10 py-10 sm:py-12 border-t-4 border-t-[#0B28F5]"
    >
      {/* Soft animated blue spotlight background (static subtle glow on mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-24 -left-16 w-[440px] h-[340px] mi-cta-spotlight"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-28 right-0 w-[360px] h-[280px] opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(11,40,245,0.22) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 space-y-7">
        {/* Eyebrow + masked text-reveal heading */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="inline-block w-2.5 h-2.5 bg-[#0B28F5] shrink-0"
            />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B4C3E4]">
              Your Business. The Right Strategy.
            </span>
          </div>

          <div className="overflow-hidden">
            <motion.h3
              initial={{ y: "100%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.38, delay: 0.06, ease: EASE_OUT }}
              className="font-sans font-extrabold uppercase text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.08] tracking-[-0.02em] text-white"
            >
              Clarity Before Commitment.
            </motion.h3>
          </div>
        </div>

        {/* Dual sharp-cornered CTA cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {/* Left Blue Card — smooth gradient shift + lift + diagonal arrow */}
          <motion.a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/services");
            }}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.34, delay: 0.1, ease: EASE_OUT }}
            className="mi-cobalt-card group relative flex flex-col justify-between gap-7 p-6 sm:p-7 rounded-none text-white hover:-translate-y-1 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <div className="flex items-start justify-between gap-4">
              <LayoutGrid
                className="w-6 h-6 text-white shrink-0 transition-transform duration-300 ease-out group-hover:scale-105"
                strokeWidth={2}
                aria-hidden="true"
              />
              <ArrowUpRight
                className="w-5 h-5 text-white shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={2}
                aria-hidden="true"
              />
            </div>

            <div className="space-y-2.5">
              <p className="font-sans font-bold text-xl sm:text-[1.35rem] leading-tight text-white">
                Explore Services
              </p>
              <p className="text-[13.5px] sm:text-sm leading-relaxed text-white/85 max-w-[28ch]">
                Know What Each Service Offers and How It Can Help Your Business.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              View All Services
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </motion.a>

          {/* Right Dark Card — electric-blue border glow + phone ring + lift + diagonal arrow */}
          <motion.a
            href={BRAND.phoneHref}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.34, delay: 0.16, ease: EASE_OUT }}
            className="mi-dark-glow-card group relative flex flex-col justify-between gap-7 p-6 sm:p-7 rounded-none text-white hover:-translate-y-1 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F77FF]"
          >
            <div className="flex items-start justify-between gap-4">
              <PhoneCall
                className="mi-phone-icon w-6 h-6 text-[#6D8BFF] shrink-0 origin-center"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <ArrowUpRight
                className="w-5 h-5 text-[#6D8BFF] group-hover:text-white shrink-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={2}
                aria-hidden="true"
              />
            </div>

            <div className="space-y-2.5">
              <p className="font-sans font-bold text-xl sm:text-[1.35rem] leading-tight text-white">
                Let&apos;s Talk Growth
              </p>
              <p className="text-[13.5px] sm:text-sm leading-relaxed text-[#BAC6DE] max-w-[30ch]">
                Not Sure What You Need? Let&apos;s Find the Right Strategy Together.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#6D8BFF] group-hover:text-white transition-colors duration-300">
              Call Us Directly
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
