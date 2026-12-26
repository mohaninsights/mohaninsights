import { ArrowUp, ArrowUpRight } from "lucide-react";

interface ThankYouProps {
  onLinkClick: (id: string) => void;
}

const UPWORK_URL = "https://www.upwork.com/freelancers/~01857b4ffa572b2815?mp_source=share";

export default function ThankYou({ onLinkClick }: ThankYouProps) {
  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Case Studies", id: "case-study" },
    { label: "Skills", id: "skills" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <footer className="border-t border-white/[0.08] bg-[#07090E] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-3 max-w-md">
            <button
              type="button"
              onClick={() => onLinkClick("home")}
              className="font-display font-bold text-xl tracking-tight text-[var(--text-main)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
            >
              Mohan<span className="text-[var(--accent-blue)]">Insights</span>
            </button>
            <p className="text-sm text-[var(--text-sub)] leading-relaxed">
              Practical SEO execution and website audits for businesses across the UK, USA, UAE, Canada, and international markets.
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[var(--text-sub)] hover:text-[var(--text-main)] transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap shrink-0"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-sub)]">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onLinkClick(item.id)}
                className="hover:text-[var(--text-main)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--text-sub)]">
            <a
              href="mailto:mohankaka172004@gmail.com"
              className="hover:text-[var(--text-main)] transition-colors"
            >
              mohankaka172004@gmail.com
            </a>
            <a
              href="tel:+918585974338"
              className="hover:text-[var(--text-main)] transition-colors tabular-nums"
            >
              +91 8585974338
            </a>
            <a
              href={UPWORK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--text-main)] transition-colors"
            >
              Upwork
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <p>© {new Date().getFullYear()} MohanInsights · Mohan Kumar</p>
          <p>Delhi, India · Available for remote freelance SEO</p>
        </div>
      </div>
    </footer>
  );
}
