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
}: AgencyHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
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

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-[72px] transition-colors duration-200 border-b ${
          scrolled
            ? "bg-[#F7F5F0]/96 backdrop-blur-md border-[#D5D0C6]"
            : "bg-[#F7F5F0]/90 backdrop-blur-sm border-[#E2DDD4]"
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B28F5]"
          >
            <BrandMark light={true} />
          </a>

          <div className="hidden lg:flex items-center gap-6">
            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-6 text-[13.5px] font-medium"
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
                      active
                        ? "text-[#040A1C] font-semibold"
                        : "text-[#3B4254] hover:text-[#040A1C]"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#0B28F5]"
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <span aria-hidden="true" className="h-5 w-px bg-[#C9C4BA] shrink-0" />

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/contact");
              }}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] text-white font-sans font-semibold text-[13.5px] transition-colors whitespace-nowrap shrink-0"
            >
              Let&apos;s Talk
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2.5 shrink-0">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/contact");
              }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] text-white font-sans font-semibold text-xs transition-colors whitespace-nowrap shrink-0"
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="w-10 h-10 rounded-none border border-[#CFCAC0] bg-white hover:border-[#040A1C] text-[#040A1C] flex items-center justify-center cursor-pointer transition-colors"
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
              className="absolute inset-0 bg-[#030818]/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-0 right-0 bottom-0 w-[min(86vw,340px)] bg-[#030818] border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl"
              aria-label="Mobile navigation"
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <BrandMark />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 rounded-none border border-white/20 bg-white/[0.04] text-white flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="flex flex-col divide-y divide-white/[0.09]">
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
                        className={`py-3.5 text-base font-semibold flex items-center justify-between transition-colors ${
                          active ? "text-[#5E7BFF]" : "text-[#E8ECF5] hover:text-white"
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
                    className="py-3.5 text-sm text-[#A5B0C7] hover:text-white flex items-center justify-between"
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
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-none bg-[#0B28F5] hover:bg-[#081EC9] text-white font-sans font-semibold text-sm transition-colors"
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
