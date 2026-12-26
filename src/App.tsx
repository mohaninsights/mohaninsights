import { useState } from "react";
import { motion } from "motion/react";
import ThreeBackground from "./components/ThreeBackground";
import Header from "./components/Header";
import HeroPoster from "./components/HeroPoster";
import About from "./components/About";
import Services from "./components/Services";
import CaseStudy from "./components/CaseStudy";
import InternationalSEO from "./components/InternationalSEO";
import Workflow from "./components/Workflow";
import Skills from "./components/Skills";
import Tools from "./components/Tools";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import ThankYou from "./components/ThankYou";
import ResumeModal from "./components/ResumeModal";

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleOpenResume = () => {
    setIsResumeModalOpen(true);
  };

  return (
    <div className="relative min-h-screen text-[var(--text-main)] bg-[var(--bg-main)] overflow-x-hidden">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <ThreeBackground />

        <Header onNavClick={scrollToSection} />

        <main id="main-content">
          <HeroPoster
            onBtnClick={scrollToSection}
            onResumeClick={handleOpenResume}
          />

          <About
            onBtnClick={scrollToSection}
            onResumeClick={handleOpenResume}
          />

          <Services onEnquireClick={scrollToSection} />

          <CaseStudy />

          <InternationalSEO />

          <Workflow />

          <Skills />

          <Tools />

          <Experience />

          <Contact onResumeClick={handleOpenResume} />
        </main>

        <ThankYou onLinkClick={scrollToSection} />

        <ResumeModal
          isOpen={isResumeModalOpen}
          onClose={() => setIsResumeModalOpen(false)}
        />
      </motion.div>
    </div>
  );
}
