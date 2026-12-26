import { ArrowUpRight } from "lucide-react";
import { BRAND, NAV_LINKS, SERVICES } from "../../data/agencyData";
import { BrandMark } from "./AgencyUI";

interface AgencyFooterProps {
  onNavigate: (href: string) => void;
}

export default function AgencyFooter({ onNavigate }: AgencyFooterProps) {
  return (
    <footer className="bg-[#05070D] border-t border-white/[0.08] text-[#C1CBE0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-20">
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
            <p className="text-sm text-[#95A4C4] leading-relaxed max-w-sm">
              A digital growth agency combining strategic thinking, search-focused execution, and clean web solutions for businesses across India, the UK, UAE, and USA.
            </p>
            <p className="text-xs text-[#7D8AA8]">
              {BRAND.location} · Founded by{" "}
              <a
                href="/founder"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/founder");
                }}
                className="text-[#B8C7E8] hover:text-white underline underline-offset-4"
              >
                {BRAND.founder}
              </a>
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="font-display font-semibold text-sm text-[#F5F7FF]">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="text-[#95A4C4] hover:text-white transition-colors"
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
                  className="text-[#95A4C4] hover:text-white transition-colors"
                >
                  Founder Profile
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-display font-semibold text-sm text-[#F5F7FF]">Services</h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <a
                    href={`/services#${srv.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/services#${srv.id}`);
                    }}
                    className="text-[#95A4C4] hover:text-white transition-colors"
                  >
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Verified Profiles */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-display font-semibold text-sm text-[#F5F7FF]">Contact</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-[#95A4C4] hover:text-white transition-colors break-all"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="text-[#95A4C4] hover:text-white transition-colors tabular-nums"
                >
                  {BRAND.phone}
                </a>
              </li>
              <li className="text-[#7D8AA8]">{BRAND.markets}</li>
              <li className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={BRAND.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#B8C7E8] hover:text-white transition-colors"
                >
                  Upwork
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#B8C7E8] hover:text-white transition-colors"
                >
                  WhatsApp
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#7D8AA8]">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>
            Digital Growth Agency · Search Engine Optimisation, Content &amp; Web Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}
