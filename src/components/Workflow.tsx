import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, ClipboardCheck, Compass, Wrench, LineChart, ArrowRight } from "lucide-react";

interface WorkflowStep {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
  deliverable: string;
  icon: typeof Search;
}

const STEPS: WorkflowStep[] = [
  {
    id: "research",
    number: "01",
    title: "Research",
    summary: "Understand the business, audience, and search demand.",
    details:
      "I review your website goals, target countries, core services, and competing domains to uncover how potential customers actually search for your offer.",
    deliverable: "Initial keyword & competitor snapshot",
    icon: Search,
  },
  {
    id: "audit",
    number: "02",
    title: "Audit",
    summary: "Identify technical, on-page, and content blockers.",
    details:
      "Using Screaming Frog and Google Search Console, I inspect crawl errors, indexation status, duplicate metadata, broken links, and internal linking gaps.",
    deliverable: "Prioritised SEO audit sheet",
    icon: ClipboardCheck,
  },
  {
    id: "strategy",
    number: "03",
    title: "Strategy",
    summary: "Sequence practical fixes by impact and effort.",
    details:
      "Findings are turned into a clear roadmap: matching keywords to the right pages, resolving urgent technical issues first, and planning content refinements.",
    deliverable: "Page-level optimization roadmap",
    icon: Compass,
  },
  {
    id: "implementation",
    number: "04",
    title: "Implementation",
    summary: "Execute clean on-page, content, and link work.",
    details:
      "Title tags, meta descriptions, headings, internal links, alt attributes, and content updates are applied cleanly — coordinating with developers on technical tickets.",
    deliverable: "Documented change log & live updates",
    icon: Wrench,
  },
  {
    id: "measurement",
    number: "05",
    title: "Measurement",
    summary: "Track search visibility and refine next priorities.",
    details:
      "Clicks, impressions, average CTR, and query trends are monitored in Google Search Console and GA4 so future effort stays grounded in real performance data.",
    deliverable: "Plain-English progress summary",
    icon: LineChart,
  },
];

export default function Workflow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STEPS[activeIndex];

  return (
    <section
      id="workflow"
      aria-labelledby="workflow-heading"
      className="py-20 sm:py-24 lg:py-28 relative overflow-hidden border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl space-y-3 mb-12 lg:mb-14">
          <p className="kicker-rule font-mono text-xs uppercase tracking-[0.18em] text-[#9EB8FF]">
            <span>My Approach</span>
          </p>
          <h2
            id="workflow-heading"
            className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-[-0.02em] leading-[1.12] text-[var(--text-main)]"
          >
            A clear &amp; result-driven SEO process
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-sub)] leading-relaxed">
            A transparent five-stage process so international clients and agency partners always know what happens next.
          </p>
        </div>

        {/* Interactive Luminous Orbital Workflow Row */}
        <div
          role="tablist"
          aria-label="SEO Workflow Steps"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 relative z-10"
        >
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeIndex;
            const isCompleted = index < activeIndex;

            return (
              <div key={step.id} className="relative flex items-stretch">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`workflow-panel-${step.id}`}
                  onClick={() => setActiveIndex(index)}
                  className={`w-full group text-center rounded-2xl p-5 border transition-all duration-200 cursor-pointer flex flex-col items-center gap-4 ${
                    isActive
                      ? "bg-[#10172B] border-[#5D8EFF]/65 shadow-[0_14px_44px_rgba(61,107,255,0.22)]"
                      : "bg-[var(--bg-card)]/80 border-[#6E91FF]/14 hover:border-[#6E91FF]/40 hover:bg-[#101629]"
                  }`}
                >
                  <span
                    className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 shrink-0 ${
                      isActive
                        ? "bg-gradient-to-br from-[#3D6BFF]/35 to-[#7258FF]/30 border border-[#6E9BFF] text-white shadow-[0_0_28px_rgba(61,107,255,0.45)]"
                        : isCompleted
                        ? "bg-[#3D6BFF]/18 border border-[#5D8EFF]/55 text-[#9EB8FF]"
                        : "bg-[#101629] border border-[#6E91FF]/30 text-[#9EB8FF] group-hover:border-[#5D8EFF]/70 group-hover:text-white group-hover:shadow-[0_0_22px_rgba(61,107,255,0.28)]"
                    }`}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </span>

                  <div className="space-y-1.5">
                    <h3 className="font-display font-semibold text-base text-[var(--text-main)]">
                      {step.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-sub)]">
                      {step.summary}
                    </p>
                  </div>
                </button>

                {/* Crisp directional arrow connecting steps on desktop */}
                {index < STEPS.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden lg:block w-4 h-4 text-[#5D8EFF]/70 absolute -right-3 top-1/2 -translate-y-1/2 z-20 pointer-events-none"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Active Step Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            id={`workflow-panel-${current.id}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mt-6 surface-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-blue)]">
                Stage {current.number} · {current.title}
              </p>
              <p className="text-sm sm:text-base text-[var(--text-sub)] leading-relaxed">
                {current.details}
              </p>
            </div>

            <div className="md:border-l md:border-white/[0.08] md:pl-8 shrink-0 space-y-1">
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Typical Output
              </span>
              <span className="block font-display font-semibold text-sm sm:text-base text-[var(--text-main)]">
                {current.deliverable}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
