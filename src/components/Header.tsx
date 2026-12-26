import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight } from "lucide-react";

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Services", id: "services" },
  { name: "Case Studies", id: "case-study" },
  { name: "Skills", id: "skills" },
  { name: "Contact", id: "contact" },
];

export default function Header({ onNavClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 24);
        const scrollPosition = window.scrollY + 160;
        let current = "home";
        for (const item of NAV_ITEMS) {
          const el = document.getElementById(item.id);
          if (el && scrollPosition >= el.offsetTop) {
            current = item.id;
          }
        }
        setActiveSection(current);
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onNavClick(id);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-40 transition-colors duration-200 ${
        isScrolled
          ? "bg-[var(--bg-nav)] backdrop-blur-md border-b border-[var(--border-subtle)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Geometric M mark + clean wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("home");
          }}
          className="inline-flex items-center gap-2.5 font-display font-bold text-lg tracking-tight text-[var(--text-main)] hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          <svg
            viewBox="0 0 28 28"
            className="w-7 h-7 shrink-0 drop-shadow-[0_0_12px_rgba(61,107,255,0.45)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="brandMGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6090FF" />
                <stop offset="100%" stopColor="#6D5CFF" />
              </linearGradient>
            </defs>
            <path
              d="M4 22V6.5a1.5 1.5 0 012.5-1.1L14 12.2l7.5-6.8A1.5 1.5 0 0124 6.5V22"
              fill="none"
              stroke="url(#brandMGrad)"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>MohanInsights</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? "true" : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? "text-[var(--text-main)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {item.name}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-violet)] transition-transform duration-200 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Outlined pill primary action */}
        <div className="hidden lg:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick("contact")}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full border border-[var(--accent-blue)]/70 bg-[var(--accent-blue)]/10 hover:bg-[var(--accent-blue)] text-white font-display text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_0_20px_rgba(61,107,255,0.18)] hover:shadow-[0_0_26px_rgba(61,107,255,0.4)]"
          >
            Let&apos;s Talk
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile / Tablet menu toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-main)] cursor-pointer shrink-0"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-drawer"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[var(--bg-card)] border-b border-[var(--border-subtle)] px-5 pt-3 pb-5 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`min-h-[44px] px-3 rounded-lg flex items-center text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--accent-blue-soft)] text-[var(--text-main)]"
                        : "text-[var(--text-sub)] hover:bg-white/[0.04]"
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => handleLinkClick("contact")}
                className="mt-2 min-h-[44px] px-4 rounded-lg bg-[var(--accent-blue)] hover:bg-[#6189ff] text-white font-display text-sm font-semibold cursor-pointer transition-colors"
              >
                Let&apos;s Talk
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
