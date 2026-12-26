import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowRight } from "lucide-react";
import { NAV_LINKS } from "../../data/agencyData";
import { BrandMark } from "./AgencyUI";

interface AgencyHeaderProps {
  currentPath: string;
  onNavigate: (href: string) => void;
  lightTone?: boolean;
}

export default function AgencyHeader({
  currentPath,
  onNavigate,
  lightTone = false,
}: AgencyHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const isActive = (href: string) => {
    if (href === "/") return currentPath === "/";
    return currentPath === href || currentPath.startsWith(`${href}/`);
  };

  const useLight = lightTone && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-[72px] transition-colors duration-200 ${
          lightTone
            ? scrolled
              ? "bg-white/95 backdrop-blur-md border-b border-[#DCE2EE]"
              : "bg-white/75 backdrop-blur-sm border-b border-[#DCE2EE]/60"
            : scrolled
              ? "bg-[#05070D]/92 backdrop-blur-md border-b border-white/[0.08]"
              : "bg-[#05070D]/60 backdrop-blur-sm border-b border-white/[0.04]"
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D6BFF] rounded-md"
          >
            <BrandMark light={lightTone} />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.href);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    lightTone
                      ? active
                        ? "text-[#0E1320] font-semibold"
                        : useLight
                          ? "text-[#42506A] hover:text-[#0E1320]"
                          : "text-[#4A5872] hover:text-[#0E1320]"
                      : active
                        ? "text-white"
                        : "text-[#AEB9D1] hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#2F5BFF] to-[#7A5EFF]"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/contact");
              }}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2F5BFF] hover:bg-[#476EFF] text-white font-display font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              Let&apos;s Talk
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={`lg:hidden w-10 h-10 rounded-lg border flex items-center justify-center cursor-pointer transition-colors ${
                lightTone
                  ? "border-[#CBD5E8] bg-white/80 hover:bg-white text-[#0E1320]"
                  : "border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white"
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-0 right-0 bottom-0 w-[min(86vw,340px)] bg-[#070B16] border-l border-white/[0.1] p-6 flex flex-col justify-between shadow-2xl"
              aria-label="Mobile navigation"
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <BrandMark />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 rounded-lg border border-white/12 bg-white/[0.04] text-white flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="flex flex-col divide-y divide-white/[0.06]">
                  {NAV_LINKS.map((link) => {
                    const active = isActive(link.href);
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          setMobileOpen(false);
                          onNavigate(link.href);
                        }}
                        className={`py-3.5 text-base font-display font-medium flex items-center justify-between transition-colors ${
                          active ? "text-[#7AA2FF]" : "text-[#DCE4F5] hover:text-white"
                        }`}
                      >
                        {link.label}
                        <ArrowRight className="w-4 h-4 opacity-50" />
                      </a>
                    );
                  })}
                  <a
                    href="/founder"
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileOpen(false);
                      onNavigate("/founder");
                    }}
                    className="py-3.5 text-sm text-[#95A4C4] hover:text-white flex items-center justify-between"
                  >
                    Founder Profile — Mohan Kumar
                    <ArrowRight className="w-4 h-4 opacity-50" />
                  </a>
                </nav>
              </div>

              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate("/contact");
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#2F5BFF] hover:bg-[#476EFF] text-white font-display font-semibold text-sm transition-colors"
              >
                Let&apos;s Talk
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
