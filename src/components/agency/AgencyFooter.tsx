import { ArrowUpRight } from "lucide-react";
import { BRAND, NAV_LINKS, SERVICES } from "../../data/agencyData";
import { BrandMark } from "./AgencyUI";

interface AgencyFooterProps {
  onNavigate: (href: string) => void;
}

export default function AgencyFooter({ onNavigate }: AgencyFooterProps) {
  return (
    <footer className="bg-[#030818] border-t border-white/10 text-[#C1CBE0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }}
              className="inline-block"
            >
              <BrandMark />
            </a>
            <p className="text-sm text-[#9DA9C2] leading-relaxed max-w-sm">
              A Digital Growth Agency Combining Strategic Thinking, Search-Focused Execution, and Clean Web Solutions for Businesses Across India, the UK, UAE, and USA.
            </p>
            <p className="text-xs text-[#7B88A6]">
              {BRAND.location} · Founded by{" "}
              <a
                href="/founder"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/founder");
                }}
                className="text-[#C8D3EA] hover:text-white underline underline-offset-4"
              >
                {BRAND.founder}
              </a>
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="font-sans font-semibold text-xs uppercase tracking-[0.14em] text-white">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="text-[#9DA9C2] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/founder"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/founder");
                  }}
                  className="text-[#9DA9C2] hover:text-white transition-colors"
                >
                  Founder Profile
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-sans font-semibold text-xs uppercase tracking-[0.14em] text-white">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <a
                    href={`/services#${srv.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/services#${srv.id}`);
                    }}
                    className="text-[#9DA9C2] hover:text-white transition-colors"
                  >
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Verified Profiles */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-sans font-semibold text-xs uppercase tracking-[0.14em] text-white">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-[#9DA9C2] hover:text-white transition-colors break-all"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="text-[#9DA9C2] hover:text-white transition-colors tabular-nums"
                >
                  {BRAND.phone}
                </a>
              </li>
              <li className="text-[#7B88A6]">{BRAND.markets}</li>
              <li className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={BRAND.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#C8D3EA] hover:text-white transition-colors"
                >
                  Upwork
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#C8D3EA] hover:text-white transition-colors"
                >
                  WhatsApp
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#7B88A6]">
          <p>© {new Date().getFullYear()} {BRAND.name}. All Rights Reserved.</p>
          <p>
            Digital Growth Agency · Search Engine Optimisation, Content &amp; Web Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}
