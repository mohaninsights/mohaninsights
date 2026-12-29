import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import AgencyHeader from "./components/agency/AgencyHeader";
import AgencyFooter from "./components/agency/AgencyFooter";
import { ScrollProgressBar } from "./components/agency/AgencyUI";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import CaseStudiesPage from "./pages/CaseStudiesPage";
import WorkPage from "./pages/WorkPage";
import InsightsPage from "./pages/InsightsPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import FounderPage, { type FounderSection } from "./pages/FounderPage";
import { PublicCmsProvider } from "./lib/publicCms";

function normalizePath(path: string): string {
  const cleaned = path.replace(/\/+$/, "");
  return cleaned === "" ? "/" : cleaned;
}

function getFounderSection(pathname: string): FounderSection {
  if (pathname === "/founder/experience") return "experience";
  if (pathname === "/founder/skills") return "skills";
  if (pathname === "/founder/projects") return "projects";
  if (pathname === "/founder/resume") return "resume";
  if (pathname === "/founder/contact") return "contact";
  return "about";
}

function resolveLegacyBlogRedirect(pathname: string): string | null {
  if (pathname === "/insights" || pathname === "/blog") return "/blogs";
  if (pathname.startsWith("/insights/")) {
    const slug = pathname.slice("/insights/".length);
    return slug ? `/blogs/${slug}` : "/blogs";
  }
  if (pathname.startsWith("/blog/")) {
    const slug = pathname.slice("/blog/".length);
    return slug ? `/blogs/${slug}` : "/blogs";
  }
  return null;
}

export default function AgencyApp() {
  const [pathname, setPathname] = useState(() => {
    const initial = normalizePath(window.location.pathname);
    return resolveLegacyBlogRedirect(initial) ?? initial;
  });

  useEffect(() => {
    const current = normalizePath(window.location.pathname);
    const redirect = resolveLegacyBlogRedirect(current);
    if (redirect) {
      window.history.replaceState({}, "", `${redirect}${window.location.search}${window.location.hash}`);
      setPathname(redirect);
    }
  }, []);

  useEffect(() => {
    const onPop = () => {
      const next = normalizePath(window.location.pathname);
      const redirect = resolveLegacyBlogRedirect(next);
      if (redirect) {
        window.history.replaceState({}, "", `${redirect}${window.location.search}${window.location.hash}`);
        setPathname(redirect);
      } else {
        setPathname(next);
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((href: string) => {
    if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }

    const [rawPath, hash] = href.split("#");
    const normalized = normalizePath(rawPath || "/");
    const targetPath = resolveLegacyBlogRedirect(normalized) ?? normalized;
    const nextUrl = hash ? `${targetPath}#${hash}` : targetPath;

    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, "", nextUrl);
    }

    setPathname(targetPath);

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  const renderRoute = () => {
    if (pathname === "/") {
      return <HomePage onNavigate={navigate} />;
    }
    if (pathname === "/services") {
      return <ServicesPage onNavigate={navigate} />;
    }
    if (pathname === "/case-studies") {
      return <CaseStudiesPage onNavigate={navigate} />;
    }
    if (pathname.startsWith("/case-studies/")) {
      const slug = pathname.slice("/case-studies/".length);
      return <CaseStudiesPage slug={slug} onNavigate={navigate} />;
    }
    if (pathname === "/work") {
      return <WorkPage onNavigate={navigate} />;
    }
    if (pathname === "/blogs") {
      return <InsightsPage onNavigate={navigate} />;
    }
    if (pathname.startsWith("/blogs/")) {
      const slug = pathname.slice("/blogs/".length);
      return <InsightsPage slug={slug} onNavigate={navigate} />;
    }
    if (pathname === "/about") {
      return <AboutPage onNavigate={navigate} />;
    }
    if (pathname === "/contact") {
      return <ContactPage onNavigate={navigate} />;
    }
    if (pathname === "/founder" || pathname.startsWith("/founder/")) {
      return <FounderPage section={getFounderSection(pathname)} onNavigate={navigate} />;
    }
    return <HomePage onNavigate={navigate} />;
  };

  const navActivePath =
    pathname.startsWith("/insights") || pathname.startsWith("/blog/") ? "/blogs" : pathname;

  const isLightHeader =
    pathname === "/work" ||
    pathname === "/blogs" ||
    pathname === "/about" ||
    pathname === "/founder/resume";

  return (
    <PublicCmsProvider>
      <MotionConfig reducedMotion="user">
        <div className="agency-root min-h-screen flex flex-col bg-[#05070D] text-[#F5F7FF] selection:bg-[#2F5BFF] selection:text-white">
          <ScrollProgressBar />
          <AgencyHeader currentPath={navActivePath} onNavigate={navigate} lightTone={isLightHeader} />

          <main className="flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={pathname}
                initial={{ opacity: 0.01 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.01 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                {renderRoute()}
              </motion.div>
            </AnimatePresence>
          </main>

          <AgencyFooter onNavigate={navigate} />
        </div>
      </MotionConfig>
    </PublicCmsProvider>
  );
}
