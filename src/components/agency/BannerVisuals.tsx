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
    <div className="relative w-full max-w-[560px] ml-auto [perspective:1200px]">
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(61,107,255,0.28)_0%,rgba(122,94,255,0.14)_50%,transparent_75%)] blur-2xl pointer-events-none"
      />
      <div className="relative grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4 lg:[transform:rotateY(-8deg)_rotateX(3deg)]">
        {tiles.map((tile, idx) => {
          const Icon = tile.icon;
          return (
            <motion.a
              key={tile.id}
              href={`#${tile.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 + idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/services#${tile.id}`);
              }}
              className="group rounded-2xl border border-[#84A4FF]/30 bg-gradient-to-br from-[#162145]/80 via-[#0E1530]/85 to-[#090E22]/90 backdrop-blur-md p-4 sm:p-5 flex flex-col justify-between gap-4 min-h-[118px] hover:border-[#8CA8FF]/70 hover:-translate-y-1 transition-all shadow-[0_16px_40px_-20px_rgba(47,91,255,0.45)]"
            >
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3D6BFF]/30 to-[#7C5CFF]/25 border border-[#8CA8FF]/35 flex items-center justify-center text-[#9BB8FF] group-hover:text-white group-hover:bg-[#2F5BFF] transition-colors">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-display font-semibold text-sm text-[#EEF3FF] leading-snug">
                {tile.label}
              </span>
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}

/* 3. Case Studies Hero — Real Uncropped Project Previews + Verified Snapshot Card */
export function CaseStudiesBannerVisual({ onNavigate }: { onNavigate: (href: string) => void }) {
  const acharya = CASE_STUDIES[0];
  const hanish = CASE_STUDIES[1];

  return (
    <div className="relative w-full max-w-[560px] ml-auto py-4">
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(61,107,255,0.3)_0%,transparent_72%)] blur-2xl pointer-events-none"
      />
      <div className="relative grid grid-cols-12 gap-3.5 items-end">
        <motion.a
          href={`/case-studies/${acharya.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/case-studies/${acharya.slug}`);
          }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="col-span-7 block rounded-2xl overflow-hidden border border-white/20 bg-[#F4F6FA] p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] hover:border-[#8CA8FF] transition-colors lg:-rotate-2"
        >
          <div className="aspect-[3/2] w-full flex items-center justify-center">
            <img
              src={acharya.heroImage}
              alt={acharya.client}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
        </motion.a>

        <div className="col-span-5 space-y-3.5">
          <motion.a
            href={`/case-studies/${hanish.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/case-studies/${hanish.slug}`);
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="block rounded-2xl overflow-hidden border border-white/20 bg-[#F4F6FA] p-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.65)] hover:border-[#8CA8FF] transition-colors lg:rotate-2"
          >
            <div className="aspect-[3/2] w-full flex items-center justify-center">
              <img
                src={hanish.heroImage}
                alt={hanish.client}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain rounded-md"
              />
            </div>
          </motion.a>

          {/* Verified GSC metric card from Acharya Ganesh */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="rounded-2xl border border-[#DCE4FF]/60 bg-white text-[#0E1320] p-4 shadow-[0_18px_40px_-18px_rgba(12,24,72,0.55)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-[#5A6780]">6-mo GSC Clicks</span>
              <TrendingUp className="w-4 h-4 text-[#2F5BFF]" aria-hidden="true" />
            </div>
            <p className="font-display font-bold text-2xl text-[#0E1320] tabular-nums mt-1">
              180K
            </p>
            <p className="text-[11px] text-[#5A6780] tabular-nums">
              from 47.9K · acharyaganesh.com
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* 4. Our Work Hero (Light) — Tilted Multi-Card Portfolio Collage */
export function WorkCollageVisual({ onNavigate }: { onNavigate: (href: string) => void }) {
  return (
    <div className="relative w-full max-w-[580px] ml-auto py-3">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_60%_50%,rgba(47,91,255,0.16),transparent_72%)] blur-2xl pointer-events-none"
      />
      <div className="relative grid grid-cols-12 gap-3 lg:-rotate-2">
        <a
          href="/case-studies/acharya-ganesh"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/case-studies/acharya-ganesh");
          }}
          className="col-span-6 rounded-xl border border-[#D7E0F0] bg-white p-1.5 shadow-[0_16px_38px_-22px_rgba(14,19,32,0.28)] hover:border-[#2F5BFF]/60 transition-colors"
        >
          <div className="aspect-[3/2] bg-[#F4F6FA] rounded-lg flex items-center justify-center overflow-hidden">
            <img
              src={AGENCY_MEDIA.acharyaWeb}
              alt="Acharya Ganesh"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
        </a>
        <a
          href="/case-studies/thinkbiz-hightech"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/case-studies/thinkbiz-hightech");
          }}
          className="col-span-6 rounded-xl border border-[#D7E0F0] bg-white p-1.5 shadow-[0_16px_38px_-22px_rgba(14,19,32,0.28)] translate-y-4 hover:border-[#2F5BFF]/60 transition-colors"
        >
          <div className="aspect-[3/2] bg-[#F4F6FA] rounded-lg flex items-center justify-center overflow-hidden">
            <img
              src={AGENCY_MEDIA.thinkbizWeb}
              alt="ThinkBiz HighTech"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
        </a>
        <a
          href="/case-studies/hanish-bagga"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/case-studies/hanish-bagga");
          }}
          className="col-span-8 col-start-3 rounded-xl border border-[#D7E0F0] bg-white p-1.5 shadow-[0_16px_38px_-22px_rgba(14,19,32,0.28)] -translate-y-1 hover:border-[#2F5BFF]/60 transition-colors"
        >
          <div className="aspect-[3/2] bg-[#F4F6FA] rounded-lg flex items-center justify-center overflow-hidden">
            <img
              src={AGENCY_MEDIA.hanishWeb}
              alt="Hanish Bagga"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
        </a>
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
    <div className="relative w-full max-w-[590px] ml-auto py-3 [perspective:1200px]">
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full bg-[radial-gradient(circle_at_58%_50%,rgba(47,91,255,0.22),rgba(108,78,255,0.12)_52%,transparent_75%)] blur-2xl pointer-events-none"
      />

      <div className="relative grid grid-cols-12 gap-3.5 items-end lg:[transform:rotateY(-7deg)_rotateX(3deg)] transition-transform duration-500">
        {/* Card 1: Technical SEO (Primary large photo card) */}
        <motion.button
          type="button"
          onClick={() => triggerFilter("Technical SEO")}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="group col-span-7 text-left rounded-2xl border border-[#D4DDF2] bg-white p-1.5 shadow-[0_22px_48px_-24px_rgba(18,36,92,0.34)] hover:border-[#2F5BFF]/70 hover:-translate-y-1 transition-all cursor-pointer"
        >
          <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0E1530]">
            <img
              src={AGENCY_MEDIA.blogBanner}
              alt="Technical SEO guides"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#081028]/85 via-[#081028]/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-3.5 flex items-end justify-between gap-2 text-white">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#BFD0FF]">
                  <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                  Core Audits
                </span>
                <p className="font-display font-bold text-sm sm:text-[15px] leading-tight mt-0.5">
                  Technical SEO
                </p>
              </div>
              <span className="w-7 h-7 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center group-hover:bg-[#2F5BFF] group-hover:border-[#2F5BFF] transition-colors shrink-0">
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </motion.button>

        {/* Card 2: Search Strategy / International */}
        <motion.button
          type="button"
          onClick={() => triggerFilter("Search Engine Optimisation")}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="group col-span-5 text-left rounded-2xl border border-[#D4DDF2] bg-white p-1.5 shadow-[0_20px_44px_-24px_rgba(18,36,92,0.3)] translate-y-4 hover:border-[#2F5BFF]/70 hover:translate-y-3 transition-all cursor-pointer"
        >
          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#14203E]">
            <img
              src={AGENCY_MEDIA.serviceKeyword}
              alt="SEO strategy and global rankings"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#081028]/82 via-[#081028]/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 text-white">
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#BFD0FF]">
                <Globe className="w-3 h-3" aria-hidden="true" />
                Rankings
              </span>
              <p className="font-display font-bold text-xs sm:text-sm leading-tight mt-0.5">
                SEO Guides
              </p>
            </div>
          </div>
        </motion.button>

        {/* Card 3: Content Marketing */}
        <motion.button
          type="button"
          onClick={() => triggerFilter("Content Marketing")}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.19, ease: [0.16, 1, 0.3, 1] }}
          className="group col-span-5 text-left rounded-2xl border border-[#D4DDF2] bg-white p-1.5 shadow-[0_20px_44px_-24px_rgba(18,36,92,0.3)] -translate-y-1 hover:border-[#2F5BFF]/70 hover:-translate-y-2 transition-all cursor-pointer"
        >
          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#14203E]">
            <img
              src={AGENCY_MEDIA.serviceOnpage}
              alt="Content marketing and strategy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#081028]/82 via-[#081028]/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 text-white">
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#BFD0FF]">
                <PenTool className="w-3 h-3" aria-hidden="true" />
                Editorial
              </span>
              <p className="font-display font-bold text-xs sm:text-sm leading-tight mt-0.5">
                Content Strategy
              </p>
            </div>
          </div>
        </motion.button>

        {/* Card 4: Dark Interactive Accent Tile (Services + Case Studies feel) */}
        <motion.button
          type="button"
          onClick={() => triggerFilter("All")}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
          className="group col-span-7 text-left rounded-2xl border border-[#84A4FF]/35 bg-gradient-to-br from-[#0E1530] via-[#152452] to-[#2F5BFF] text-white p-4 sm:p-5 shadow-[0_24px_52px_-20px_rgba(32,62,170,0.52)] hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between min-h-[126px] sm:min-h-[146px]"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center text-[#D6E2FF] group-hover:bg-white group-hover:text-[#2F5BFF] transition-colors shrink-0">
              <TrendingUp className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D6E2FF] group-hover:text-white transition-colors">
              View All
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </span>
          </div>
          <div className="pt-3">
            <p className="font-display font-bold text-base sm:text-lg leading-snug text-white">
              {typeof articleCount === "number" && articleCount > 0 ? (
                <>
                  <span className="tabular-nums">{articleCount}</span>{" "}
                  {articleCount === 1 ? "Published Guide" : "Published Guides"}
                </>
              ) : (
                "SEO & Growth Library"
              )}
            </p>
            <p className="text-[11px] sm:text-xs text-[#C6D5FF] mt-0.5">
              Actionable checklists, technical audits &amp; playbooks
            </p>
          </div>
        </motion.button>
      </div>
    </div>
  );
}

/* 6. About Hero (Light) — Architectural Studio Photo + Subtle Brand Mark */
export function AboutBannerVisual() {
  return (
    <div className="relative w-full max-w-[520px] ml-auto">
      <div className="relative rounded-2xl overflow-hidden border border-[#C9D6F2] shadow-[0_28px_65px_-28px_rgba(18,36,92,0.38)] aspect-[16/10] bg-[#0B1020]">
        <img
          src={AGENCY_MEDIA.cta3d}
          alt="MohanInsights modern studio workspace"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-[#0B1433]/55 via-transparent to-transparent pointer-events-none"
        />
        <div className="absolute bottom-4 left-4 w-11 h-11 rounded-xl bg-gradient-to-br from-[#2F5BFF] to-[#6C4EFF] text-white font-display font-extrabold text-xl flex items-center justify-center shadow-[0_10px_28px_rgba(47,91,255,0.6)]">
          M
        </div>
      </div>
    </div>
  );
}

/* 7. Contact Hero (Dark) — Floating Illuminated Mail Envelope Card */
export function ContactEnvelopeVisual() {
  return (
    <div className="relative w-full max-w-[420px] aspect-[5/4] mx-auto flex items-center justify-center select-none">
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(72,112,255,0.34),rgba(122,94,255,0.16)_52%,transparent_75%)] blur-2xl pointer-events-none"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 360 140"
        className="absolute w-[95%] h-auto pointer-events-none z-10"
      >
        <ellipse
          cx="180"
          cy="72"
          rx="156"
          ry="38"
          fill="none"
          stroke="rgba(147,174,255,0.6)"
          strokeWidth="2.5"
          transform="rotate(-14 180 72)"
        />
      </svg>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-20 w-44 h-36 sm:w-52 sm:h-40 rounded-3xl border border-[#B9CCFF]/60 bg-gradient-to-br from-[#9EB7FF] via-[#6E8DFF] to-[#4A5FFF] shadow-[0_28px_70px_-18px_rgba(47,91,255,0.75)] flex items-center justify-center -rotate-6"
      >
        <Mail className="w-16 h-16 sm:w-20 sm:h-20 text-white drop-shadow-[0_6px_16px_rgba(14,26,84,0.35)]" aria-hidden="true" />
      </motion.div>
    </div>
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
