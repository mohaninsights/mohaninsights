import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { name: "About", id: "about" },
  { name: "Services", id: "services" },
  { name: "Work", id: "case-study" },
  { name: "Experience", id: "experience" },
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
        const scrollPosition = window.scrollY + 140;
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
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Clean single-element wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("home");
          }}
          className="font-display font-bold text-lg tracking-tight text-[var(--text-main)] hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          MohanInsights
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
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
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-[var(--accent-blue)] transition-transform duration-200 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick("contact")}
            className="px-4 py-2 rounded-lg bg-[var(--accent-blue)] hover:bg-[#3f6df5] text-white font-display text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Let&apos;s Talk
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-main)] cursor-pointer shrink-0"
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
            className="md:hidden bg-[var(--bg-card)] border-b border-[var(--border-subtle)] px-5 pt-3 pb-5"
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
                className="mt-2 min-h-[44px] px-4 rounded-lg bg-[var(--accent-blue)] text-white font-display text-sm font-semibold cursor-pointer"
              >
                Let&apos;s Work Together
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
