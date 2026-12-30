import { motion } from "motion/react";
import {
  ArrowDownToLine,
  ArrowRight,
  Code2,
  Globe,
  Mail,
  PenTool,
  Search,
  Share2,
  Settings,
  TrendingUp,
} from "lucide-react";
import { AGENCY_MEDIA, BRAND, CASE_STUDIES, FOUNDER } from "../../data/agencyData";

/* 1. Home Hero — Ascending Illuminated Growth Bars + Orbit Ring */
export function HomeGrowthVisual() {
  const bars = [
    { h: "30%", delay: 0.1 },
    { h: "44%", delay: 0.18 },
    { h: "58%", delay: 0.26 },
    { h: "76%", delay: 0.34 },
    { h: "96%", delay: 0.42 },
  ];

  return (
    <div className="relative w-full max-w-[520px] aspect-[5/4] mx-auto flex items-end justify-center px-6 pb-8 pt-10 select-none">
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_62%_55%_at_55%_65%,rgba(59,108,255,0.42),rgba(108,78,255,0.18)_50%,transparent_78%)] blur-2xl pointer-events-none"
      />

      {/* Base perspective floor grid */}
      <div
        aria-hidden="true"
        className="absolute left-4 right-4 bottom-4 h-24 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(82,130,255,0.28),transparent_70%)] blur-xl pointer-events-none"
      />

      {/* Orbiting illuminated ring */}
      <svg
        aria-hidden="true"
        viewBox="0 0 460 180"
        className="absolute bottom-6 left-0 right-0 w-full h-auto pointer-events-none z-20"
      >
        <defs>
          <linearGradient id="heroOrbitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6D8BFF" stopOpacity="0.15" />
            <stop offset="35%" stopColor="#9DB7FF" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#8B6CFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#6D8BFF" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <ellipse
          cx="230"
          cy="98"
          rx="196"
          ry="46"
          fill="none"
          stroke="url(#heroOrbitGrad)"
          strokeWidth="3.5"
          transform="rotate(-11 230 98)"
        />
      </svg>

      {/* Glass ascending bars */}
      <div className="relative z-10 w-full h-full flex items-end justify-center gap-3 sm:gap-4 px-2 pb-2">
        {bars.map((bar, idx) => (
          <motion.div
            key={idx}
            initial={{ scaleY: 0.2, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: bar.delay, ease: [0.16, 1, 0.3, 1] }}
            style={{ height: bar.h, transformOrigin: "bottom" }}
            className="flex-1 rounded-t-xl border border-[#8BA9FF]/45 bg-gradient-to-b from-[#7EA2FF]/55 via-[#2F5BFF]/35 to-[#0D1A4A]/70 backdrop-blur-md shadow-[0_0_28px_rgba(61,107,255,0.32),inset_0_1px_0_rgba(255,255,255,0.45)] relative"
          >
            <div className="absolute inset-x-0 top-0 h-3 rounded-t-xl bg-gradient-to-r from-white/35 via-[#BFD2FF]/55 to-transparent" />
          </motion.div>
        ))}
      </div>

      {/* Subtle floating glass cubes */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:block absolute top-10 left-8 w-8 h-8 rounded-lg border border-[#96B2FF]/45 bg-gradient-to-br from-[#5E86FF]/40 to-[#2F5BFF]/10 backdrop-blur-md rotate-12 shadow-[0_0_20px_rgba(79,119,255,0.3)]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:block absolute top-6 right-10 w-10 h-10 rounded-xl border border-[#B09CFF]/45 bg-gradient-to-br from-[#8B6CFF]/40 to-[#2F5BFF]/15 backdrop-blur-md -rotate-12 shadow-[0_0_24px_rgba(124,92,255,0.3)]"
      />
    </div>
  );
}

/* 2. Services Hero — 6 Interactive Glass Service Tiles */
export function ServicesTilesVisual({ onNavigate }: { onNavigate: (href: string) => void }) {
  const tiles = [
    { id: "seo", label: "SEO Optimisation", icon: Search },
    { id: "content-marketing", label: "Content Marketing", icon: PenTool },
    { id: "web-design-development", label: "Web Development", icon: Code2 },
    { id: "social-media-marketing", label: "Social Media", icon: Share2 },
    { id: "technical-seo", label: "Technical SEO", icon: Settings },
    { id: "international-seo", label: "International SEO", icon: Globe },
  ];

  return (
    <div className="relative w-full max-w-[560px] ml-auto">
      <div className="relative grid grid-cols-2 sm:grid-cols-3 gap-3.5">
        {tiles.map((tile, idx) => {
          const Icon = tile.icon;
          return (
            <motion.a
              key={tile.id}
              href={`#${tile.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 + idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/services#${tile.id}`);
              }}
              className="group relative rounded-none border border-[#CFCAC0] bg-white hover:bg-[#030818] hover:border-[#030818] p-5 flex flex-col justify-between gap-5 min-h-[128px] transition-all shadow-[4px_4px_0_rgba(4,10,28,0.08)] hover:shadow-[6px_6px_0_#0B28F5] hover:-translate-x-[2px] hover:-translate-y-[2px]"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="w-9 h-9 rounded-none bg-[#EFECE5] group-hover:bg-[#0B28F5] flex items-center justify-center text-[#040A1C] group-hover:text-white transition-colors">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#787F92] group-hover:text-[#9CB0FF]">
                  0{idx + 1}
                </span>
              </div>
              <span className="font-sans font-bold text-sm text-[#040A1C] group-hover:text-white leading-snug transition-colors">
                {tile.label}
              </span>
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}

/* 3. Case Studies Hero — Staggered Editorial Collage with Real Previews & Verified Metric Card */
export function CaseStudiesBannerVisual({ onNavigate }: { onNavigate: (href: string) => void }) {
  const acharya = CASE_STUDIES[0];
  const hanish = CASE_STUDIES[1];
  const thinkbiz = CASE_STUDIES[2];

  return (
    <div className="relative w-full max-w-[610px] ml-auto py-3 px-1">
      {/* Subtle architectural cobalt backplate + registration bracket for depth */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute inset-y-6 left-8 right-2 border border-[#0B28F5]/35 bg-[#0B28F5]/[0.05] -rotate-[1.5deg] pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="hidden sm:block absolute top-1 left-0 w-7 h-7 border-t-2 border-l-2 border-[#040A1C] pointer-events-none z-20"
      />

      <div className="relative grid grid-cols-12 gap-3 items-start">
        <motion.a
          href={`/case-studies/${acharya.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/case-studies/${acharya.slug}`);
          }}
          initial={{ opacity: 0, y: 16, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: -1.5 }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="group relative z-10 hover:z-30 col-span-12 sm:col-span-7 flex flex-col justify-between rounded-none overflow-hidden border-[1.5px] border-[#040A1C] bg-white hover:border-[#0B28F5] transition-all duration-300 shadow-[6px_6px_0_rgba(4,10,28,0.14)] hover:shadow-[7px_7px_0_#0B28F5] hover:rotate-0 hover:-translate-y-1"
        >
          <div className="h-[138px] sm:h-[144px] w-full flex items-center justify-center bg-[#EFECE5] p-1.5 overflow-hidden">
            <img
              src={AGENCY_MEDIA.acharyaWeb}
              alt={`${acharya.client} desktop and mobile preview`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
          <div className="px-3 py-2 border-t border-[#CFCAC0] flex items-center justify-between bg-white">
            <span className="font-sans font-bold text-xs text-[#040A1C]">{acharya.client}</span>
            <span className="font-editorial font-bold text-base leading-none text-[#0B28F5] tabular-nums">
              180K
            </span>
          </div>
        </motion.a>

        <motion.a
          href={`/case-studies/${hanish.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/case-studies/${hanish.slug}`);
          }}
          initial={{ opacity: 0, y: 18, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 1.5 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="group relative z-10 hover:z-30 col-span-12 sm:col-span-5 sm:translate-y-4 flex flex-col justify-between rounded-none overflow-hidden border-[1.5px] border-[#040A1C] bg-white hover:border-[#0B28F5] transition-all duration-300 shadow-[6px_6px_0_rgba(4,10,28,0.12)] hover:shadow-[7px_7px_0_#0B28F5] hover:rotate-0 hover:-translate-y-1"
        >
          <div className="h-[130px] sm:h-[132px] w-full bg-[#EFECE5] p-1.5 flex items-center justify-center overflow-hidden">
            <img
              src={AGENCY_MEDIA.hanishWeb}
              alt={`${hanish.client} desktop and mobile preview`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
          <div className="px-3 py-2 border-t border-[#CFCAC0] flex items-center justify-between bg-white">
            <span className="font-sans font-bold text-xs text-[#040A1C]">{hanish.client}</span>
            <span className="font-editorial font-bold text-base leading-none text-[#0B28F5] tabular-nums">
              1.67K
            </span>
          </div>
        </motion.a>

        {thinkbiz && (
          <motion.a
            href={`/case-studies/${thinkbiz.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/case-studies/${thinkbiz.slug}`);
            }}
            initial={{ opacity: 0, y: 14, rotate: 1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 1 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="group relative z-20 hover:z-30 col-span-12 sm:col-span-7 sm:-mt-2 flex flex-col justify-between rounded-none overflow-hidden border-[1.5px] border-[#040A1C] bg-white hover:border-[#0B28F5] transition-all duration-300 shadow-[6px_6px_0_#030818] hover:shadow-[7px_7px_0_#0B28F5] hover:rotate-0 hover:-translate-y-1"
          >
            <div className="h-[126px] sm:h-[130px] w-full bg-[#EFECE5] p-1.5 flex items-center justify-center overflow-hidden">
              <img
                src={AGENCY_MEDIA.thinkbizWeb}
                alt={`${thinkbiz.client} website preview`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
            <div className="px-3 py-2 border-t border-[#CFCAC0] flex items-center justify-between bg-white">
              <span className="font-sans font-bold text-xs text-[#040A1C]">{thinkbiz.client}</span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0B28F5]">
                SEO + Web
              </span>
            </div>
          </motion.a>
        )}

        <motion.div
          initial={{ opacity: 0, y: 14, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: -1.5 }}
          transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className={`relative z-20 ${thinkbiz ? "col-span-12 sm:col-span-5 sm:translate-y-2" : "col-span-12"} rounded-none bg-[#030818] text-white p-4 border-[1.5px] border-[#030818] border-t-4 border-t-[#0B28F5] flex flex-col justify-between min-h-[126px] shadow-[6px_6px_0_#0B28F5] hover:rotate-0 hover:-translate-y-1 transition-all duration-300`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#B8C4DE]">
              6-mo Impressions
            </span>
            <TrendingUp className="w-3.5 h-3.5 text-[#5E7BFF] shrink-0" aria-hidden="true" />
          </div>
          <div className="pt-2">
            <p className="font-editorial font-bold text-4xl sm:text-[2.65rem] text-white tabular-nums leading-none">
              11.2M
            </p>
            <p className="font-mono text-[10px] text-[#9AA6C2] tabular-nums mt-1.5">
              acharyaganesh.com
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* 4. Our Work Hero (Light) — Dynamic Tilted & Overlapping Portfolio Collage */
export function WorkCollageVisual({ onNavigate }: { onNavigate: (href: string) => void }) {
  return (
    <div className="relative w-full max-w-[600px] ml-auto py-3 px-1">
      {/* Subtle architectural cobalt frame sitting behind the floating collage */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute inset-y-6 left-6 right-4 border border-[#0B28F5]/35 bg-[#0B28F5]/[0.05] rotate-[1.5deg] pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="hidden sm:block absolute bottom-2 right-1 w-7 h-7 border-b-2 border-r-2 border-[#040A1C] pointer-events-none z-20"
      />

      <div className="relative grid grid-cols-12 gap-3 items-start">
        <motion.a
          href="/case-studies/acharya-ganesh"
          initial={{ opacity: 0, y: 16, rotate: -2.5 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/case-studies/acharya-ganesh");
          }}
          className="group relative z-10 hover:z-30 col-span-12 sm:col-span-6 rounded-none border-[1.5px] border-[#040A1C] bg-white p-1.5 hover:border-[#0B28F5] transition-all duration-300 shadow-[6px_6px_0_rgba(4,10,28,0.14)] hover:shadow-[7px_7px_0_#0B28F5] hover:rotate-0 hover:-translate-y-1"
        >
          <div className="h-[144px] sm:h-[154px] bg-[#EFECE5] p-1 flex items-center justify-center overflow-hidden">
            <img
              src={AGENCY_MEDIA.acharyaWeb}
              alt="Acharya Ganesh desktop and mobile preview"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
          <div className="px-2 pt-1.5 pb-0.5 flex items-center justify-between gap-2 bg-white">
            <span className="font-sans font-bold text-[11px] text-[#040A1C]">Acharya Ganesh</span>
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#0B28F5]">
              180K Clicks
            </span>
          </div>
        </motion.a>

        <motion.a
          href="/case-studies/thinkbiz-hightech"
          initial={{ opacity: 0, y: 18, rotate: 2.5 }}
          animate={{ opacity: 1, y: 0, rotate: 2 }}
          transition={{ duration: 0.45, delay: 0.11, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/case-studies/thinkbiz-hightech");
          }}
          className="group relative z-10 hover:z-30 col-span-12 sm:col-span-6 sm:translate-y-5 rounded-none border-[1.5px] border-[#040A1C] bg-white p-1.5 hover:border-[#0B28F5] transition-all duration-300 shadow-[6px_6px_0_rgba(4,10,28,0.12)] hover:shadow-[7px_7px_0_#0B28F5] hover:rotate-0 hover:-translate-y-1"
        >
          <div className="h-[144px] sm:h-[154px] bg-[#EFECE5] p-1 flex items-center justify-center overflow-hidden">
            <img
              src={AGENCY_MEDIA.thinkbizWeb}
              alt="ThinkBiz HighTech website preview"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
          <div className="px-2 pt-1.5 pb-0.5 flex items-center justify-between gap-2 bg-white">
            <span className="font-sans font-bold text-[11px] text-[#040A1C]">ThinkBiz HighTech</span>
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#0B28F5]">
              Web + SEO
            </span>
          </div>
        </motion.a>

        <motion.a
          href="/case-studies/hanish-bagga"
          initial={{ opacity: 0, y: 18, rotate: -1.5 }}
          animate={{ opacity: 1, y: 0, rotate: -1 }}
          transition={{ duration: 0.45, delay: 0.17, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/case-studies/hanish-bagga");
          }}
          className="group relative z-20 hover:z-30 col-span-12 sm:col-span-8 sm:col-start-3 sm:-mt-6 rounded-none border-[1.5px] border-[#040A1C] bg-white p-1.5 hover:border-[#0B28F5] transition-all duration-300 shadow-[7px_7px_0_#030818] hover:shadow-[8px_8px_0_#0B28F5] hover:rotate-0 hover:-translate-y-1"
        >
          <div className="h-[146px] sm:h-[156px] bg-[#EFECE5] p-1 flex items-center justify-center overflow-hidden">
            <img
              src={AGENCY_MEDIA.hanishWeb}
              alt="Hanish Bagga desktop and mobile preview"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
          <div className="absolute top-3 right-3 bg-[#030818] text-white px-2.5 py-1 flex items-center gap-1.5 border border-white/15">
            <span className="w-1.5 h-1.5 bg-[#0B28F5]" aria-hidden="true" />
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em]">
              Hanish Bagga · 1.67K
            </span>
          </div>
        </motion.a>
      </div>
    </div>
  );
}

/* 5. Blogs Hero (Light) — Tilted Interactive Editorial Collage (Our Work + Services feel) */
export function InsightsBannerVisual({
  onSelectCategory,
  articleCount,
}: {
  onSelectCategory?: (category: string) => void;
  articleCount?: number;
}) {
  const triggerFilter = (category: string) => {
    onSelectCategory?.(category);
    document.getElementById("articles-list")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative w-full max-w-[590px] ml-auto py-3">

      <div className="relative grid grid-cols-12 gap-3.5 items-end">
        {/* Card 1: Technical SEO */}
        <motion.button
          type="button"
          onClick={() => triggerFilter("Technical SEO")}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="group col-span-7 text-left rounded-none border border-[#CFCAC0] bg-white p-1.5 hover:border-[#0B28F5] transition-all shadow-[5px_5px_0_rgba(4,10,28,0.1)] hover:shadow-[6px_6px_0_#0B28F5] hover:-translate-x-[2px] hover:-translate-y-[2px] cursor-pointer"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#030818]">
            <img
              src={AGENCY_MEDIA.blogBanner}
              alt="Technical SEO guides"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#030818]/85 via-[#030818]/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-3.5 flex items-end justify-between gap-2 text-white">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A8B8FF]">
                  <Settings className="w-3 h-3" aria-hidden="true" />
                  Core Audits
                </span>
                <p className="font-editorial font-bold text-xl leading-tight mt-0.5">
                  Technical SEO
                </p>
              </div>
              <span className="w-7 h-7 bg-[#0B28F5] text-white flex items-center justify-center shrink-0">
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </motion.button>

        {/* Card 2: SEO Guides */}
        <motion.button
          type="button"
          onClick={() => triggerFilter("Search Engine Optimisation")}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.11, ease: [0.16, 1, 0.3, 1] }}
          className="group col-span-5 text-left rounded-none border border-[#CFCAC0] bg-white p-1.5 translate-y-4 hover:border-[#0B28F5] transition-all shadow-[5px_5px_0_rgba(4,10,28,0.08)] hover:shadow-[5px_5px_0_#0B28F5] hover:-translate-x-[2px] cursor-pointer"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#030818]">
            <img
              src={AGENCY_MEDIA.serviceKeyword}
              alt="SEO strategy and global rankings"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#030818]/85 via-[#030818]/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 text-white">
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A8B8FF]">
                <Globe className="w-3 h-3" aria-hidden="true" />
                Rankings
              </span>
              <p className="font-editorial font-bold text-lg leading-tight mt-0.5">
                SEO Guides
              </p>
            </div>
          </div>
        </motion.button>

        {/* Card 3: Content Strategy */}
        <motion.button
          type="button"
          onClick={() => triggerFilter("Content Marketing")}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.17, ease: [0.16, 1, 0.3, 1] }}
          className="group col-span-5 text-left rounded-none border border-[#CFCAC0] bg-white p-1.5 -translate-y-1 hover:border-[#0B28F5] transition-all shadow-[5px_5px_0_rgba(4,10,28,0.08)] hover:shadow-[5px_5px_0_#0B28F5] hover:-translate-x-[2px] cursor-pointer"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#030818]">
            <img
              src={AGENCY_MEDIA.serviceOnpage}
              alt="Content marketing and strategy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#030818]/85 via-[#030818]/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 text-white">
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A8B8FF]">
                <PenTool className="w-3 h-3" aria-hidden="true" />
                Editorial
              </span>
              <p className="font-editorial font-bold text-lg leading-tight mt-0.5">
                Content Strategy
              </p>
            </div>
          </div>
        </motion.button>

        {/* Card 4: Obsidian Midnight Accent Tile */}
        <motion.button
          type="button"
          onClick={() => triggerFilter("All")}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.23, ease: [0.16, 1, 0.3, 1] }}
          className="group col-span-7 text-left rounded-none border border-[#030818] bg-[#030818] hover:bg-[#0B28F5] hover:border-[#0B28F5] text-white p-4 sm:p-5 transition-all shadow-[6px_6px_0_#0B28F5] hover:shadow-[6px_6px_0_#030818] hover:-translate-x-[2px] hover:-translate-y-[2px] cursor-pointer flex flex-col justify-between min-h-[126px] sm:min-h-[146px]"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="w-9 h-9 bg-[#0B28F5] group-hover:bg-white flex items-center justify-center text-white group-hover:text-[#0B28F5] transition-colors shrink-0">
              <TrendingUp className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C6D5FF] group-hover:text-white transition-colors">
              View All
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </span>
          </div>
          <div className="pt-3">
            <p className="font-editorial font-bold text-2xl sm:text-3xl leading-none text-white">
              {typeof articleCount === "number" && articleCount > 0 ? (
                <>
                  <span className="tabular-nums">{articleCount}</span>{" "}
                  {articleCount === 1 ? "Published Guide" : "Published Guides"}
                </>
              ) : (
                "SEO & Growth Library"
              )}
            </p>
            <p className="text-[11px] sm:text-xs text-[#BAC5DC] mt-1">
              Actionable Checklists, Technical Audits &amp; Playbooks
            </p>
          </div>
        </motion.button>
      </div>
    </div>
  );
}

/* 6. About Hero — Cobalt Prism Architectural Studio Photo */
export function AboutBannerVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-[540px] ml-auto"
    >
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -bottom-3 -right-3 w-[88%] h-[82%] border border-[#0B28F5] bg-[#0B28F5]/[0.08]"
      />
      <span
        aria-hidden="true"
        className="hidden sm:block absolute -top-2.5 -left-2.5 w-7 h-7 border-t-2 border-l-2 border-[#040A1C] z-20"
      />
      <div className="group relative rounded-none overflow-hidden border border-[#CFCAC0] aspect-[16/10] bg-[#030818] shadow-[0_22px_50px_-24px_rgba(4,10,28,0.28)]">
        <img
          src={AGENCY_MEDIA.acharyaArch}
          alt="MohanInsights architectural cobalt glass studio"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-[1.035] transition-transform duration-700"
        />
        <div className="absolute bottom-0 left-0 bg-[#030818] text-white px-4 py-2 flex items-center gap-2.5 border-t border-r border-white/15">
          <span className="w-2 h-2 bg-[#0B28F5]" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#DCE4FF]">
            Delhi · Global Reach
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* 7. Contact Hero — Sharp Cobalt Mail Block + Prism Accent */
export function ContactEnvelopeVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-[440px] aspect-[5/4] mx-auto flex items-center justify-center select-none"
    >
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -bottom-3 -right-3 w-[88%] h-[82%] border border-[#0B28F5] bg-[#0B28F5]/[0.08]"
      />
      <div className="group relative w-full h-full overflow-hidden border border-[#CFCAC0] bg-[#EFECE5] shadow-[0_22px_50px_-24px_rgba(4,10,28,0.28)]">
        <img
          src={AGENCY_MEDIA.prismService}
          alt="Cobalt glass architectural blocks"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-[#030818]/10">
          <motion.div
            whileHover={{ scale: 1.06, rotate: -2 }}
            transition={{ type: "spring", stiffness: 280, damping: 18 }}
            className="w-24 h-24 bg-[#0B28F5] text-white flex items-center justify-center border-2 border-white shadow-[7px_7px_0_#030818]"
          >
            <Mail className="w-11 h-11" aria-hidden="true" />
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 bg-[#030818] text-white px-4 py-2 flex items-center gap-2.5 border-t border-r border-white/15">
          <span className="w-2 h-2 bg-[#0B28F5]" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#DCE4FF]">
            Direct Response
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* 8. Founder Resume Hero (Light) — Clean Tilted CV Sheet Preview */
export function ResumePreviewVisual() {
  return (
    <div className="relative w-full max-w-[400px] mx-auto lg:ml-auto lg:mr-0 py-4 flex items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute -right-4 top-2 w-60 h-60 rounded-full bg-[radial-gradient(circle,rgba(59,92,255,0.22),transparent_72%)] blur-xl pointer-events-none"
      />
      <div className="relative w-full max-w-[290px]">
        <div className="rounded-2xl border border-[#C9D6F2] bg-white p-6 shadow-[0_26px_55px_-28px_rgba(24,52,140,0.3)] rotate-3 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-xs tracking-[0.12em] text-[#2F5BFF]">
              RESUME
            </span>
            <span className="text-[10px] font-mono text-[#64728A]">PDF</span>
          </div>
          <div className="flex items-center gap-3 pb-3 border-b border-[#EDF1F8]">
            <img
              src={FOUNDER.portrait}
              alt={FOUNDER.name}
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-full object-cover object-top border border-[#DCE2EE] shrink-0"
            />
            <div>
              <p className="font-display font-bold text-sm text-[#0E1320]">{FOUNDER.name}</p>
              <p className="text-[11px] text-[#5A6780]">SEO Executive</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-2 w-full rounded-full bg-[#DCE4F5]" />
            <div className="h-2 w-5/6 rounded-full bg-[#E8EDF7]" />
            <div className="h-2 w-4/5 rounded-full bg-[#E8EDF7]" />
          </div>
          <div className="space-y-2 pt-1">
            <div className="h-2 w-2/5 rounded-full bg-[#2F5BFF]/35" />
            <div className="h-2 w-full rounded-full bg-[#E8EDF7]" />
            <div className="h-2 w-3/4 rounded-full bg-[#E8EDF7]" />
          </div>
        </div>

        <a
          href={BRAND.resumePdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download Mohan Kumar Resume PDF"
          className="absolute -bottom-3 -right-3 w-12 h-12 rounded-full bg-[#2F5BFF] hover:bg-[#1F44D6] text-white flex items-center justify-center shadow-[0_12px_26px_-8px_rgba(47,91,255,0.7)] transition-colors"
        >
          <ArrowDownToLine className="w-5 h-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

/* 9. Agency Intro (Light) — Translucent Glass Magnifying Lens + Orbit Ring */
export function GlassSearchLensVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative select-none pointer-events-none ${
        compact ? "w-28 h-28" : "w-56 h-40 lg:w-64 lg:h-44"
      }`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_48%_52%,rgba(92,118,255,0.22),rgba(139,108,255,0.12)_48%,transparent_76%)] blur-xl" />
      <svg
        viewBox="0 0 260 190"
        className="relative w-full h-full overflow-visible drop-shadow-[0_18px_32px_rgba(62,92,255,0.22)]"
        fill="none"
      >
        <defs>
          <linearGradient id="lensRingGrad" x1="20" y1="150" x2="240" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4F74FF" stopOpacity="0.9" />
            <stop offset="0.5" stopColor="#8AA4FF" stopOpacity="0.7" />
            <stop offset="1" stopColor="#9B7CFF" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="lensRimGrad" x1="78" y1="30" x2="152" y2="108" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="0.4" stopColor="#7C9BFF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#3B5BFF" stopOpacity="0.92" />
          </linearGradient>
          <radialGradient id="lensGlassGrad" cx="0.38" cy="0.34" r="0.72">
            <stop stopColor="#FFFFFF" stopOpacity="0.82" />
            <stop offset="0.55" stopColor="#B8C9FF" stopOpacity="0.42" />
            <stop offset="1" stopColor="#5D7CFF" stopOpacity="0.28" />
          </radialGradient>
          <linearGradient id="lensHandleGrad" x1="115" y1="100" x2="58" y2="152" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B5BFF" />
            <stop offset="0.55" stopColor="#6D8BFF" />
            <stop offset="1" stopColor="#9FB5FF" />
          </linearGradient>
        </defs>

        {/* Soft halo orbit back */}
        <ellipse
          cx="132"
          cy="112"
          rx="98"
          ry="34"
          transform="rotate(-22 132 112)"
          stroke="url(#lensRingGrad)"
          strokeWidth="4.5"
          strokeOpacity="0.48"
        />

        {/* Glass handle */}
        <rect
          x="36"
          y="108"
          width="66"
          height="19"
          rx="9.5"
          transform="rotate(-38 36 108)"
          fill="url(#lensHandleGrad)"
        />
        <rect
          x="42"
          y="112"
          width="48"
          height="4.5"
          rx="2.25"
          transform="rotate(-38 42 112)"
          fill="#FFFFFF"
          fillOpacity="0.48"
        />

        {/* Magnifier circular rim */}
        <circle cx="118" cy="70" r="46" fill="url(#lensGlassGrad)" stroke="url(#lensRimGrad)" strokeWidth="9" />
        {/* Inner specular arc */}
        <path
          d="M90 54C96 42 108 36 122 36"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          strokeOpacity="0.72"
        />
        <circle cx="118" cy="70" r="36" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.45" />

        {/* Front orbit arc for 3D depth */}
        <path
          d="M44 138C76 154 148 148 206 112C222 102 228 91 224 81"
          stroke="url(#lensRingGrad)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />
        <path
          d="M58 142C94 152 152 142 198 114"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
      </svg>
    </div>
  );
}

/* 10. Services Mobile Header (Light) — Compact Translucent Blue-Violet Bars + Orbit Ring */
export function GlassMiniBarsVisual() {
  return (
    <div className="relative w-28 h-24 select-none pointer-events-none shrink-0" aria-hidden="true">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_55%_55%,rgba(59,91,255,0.22),rgba(130,96,255,0.12)_52%,transparent_78%)] blur-lg" />
      <svg
        viewBox="0 0 140 120"
        className="relative w-full h-full overflow-visible drop-shadow-[0_12px_22px_rgba(47,91,255,0.24)]"
        fill="none"
      >
        <defs>
          <linearGradient id="miniBarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#8AA6FF" stopOpacity="0.95" />
            <stop offset="0.5" stopColor="#4F74FF" stopOpacity="0.88" />
            <stop offset="1" stopColor="#2F5BFF" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="miniOrbitGrad" x1="8" y1="92" x2="132" y2="54" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B5BFF" stopOpacity="0.7" />
            <stop offset="0.5" stopColor="#C9D6FF" stopOpacity="0.95" />
            <stop offset="1" stopColor="#8C6EFF" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        <ellipse
          cx="70"
          cy="78"
          rx="58"
          ry="20"
          transform="rotate(-14 70 78)"
          stroke="url(#miniOrbitGrad)"
          strokeWidth="3.2"
          strokeOpacity="0.45"
        />

        {/* Ascending glass bars */}
        <rect x="26" y="64" width="16" height="28" rx="4" fill="url(#miniBarGrad)" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1" />
        <rect x="48" y="48" width="16" height="44" rx="4" fill="url(#miniBarGrad)" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1" />
        <rect x="70" y="32" width="16" height="60" rx="4" fill="url(#miniBarGrad)" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1" />
        <rect x="92" y="14" width="16" height="78" rx="4" fill="url(#miniBarGrad)" stroke="#FFFFFF" strokeOpacity="0.68" strokeWidth="1" />

        {/* Front orbit arc */}
        <path
          d="M16 90C44 104 96 96 124 72"
          stroke="url(#miniOrbitGrad)"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
