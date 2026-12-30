import { motion } from "motion/react";

interface EditorialHeroBackdropProps {
  /** Faint oversized condensed watermark word printed behind the banner */
  watermark: string;
  /** Optional subtle index number shown in the top-right architectural rule */
  indexLabel?: string;
}

/**
 * Architectural editorial backdrop for hero banners:
 * - Subtle drafting hairline grid fading toward edges
 * - Slanted electric cobalt edge blade (matching the brand mark motif)
 * - Diagonal translucent cobalt prism sheen
 * - Monumental low-opacity condensed watermark
 * - Crisp bottom registration line with cobalt tick
 */
export function EditorialHeroBackdrop({
  watermark,
  indexLabel,
}: EditorialHeroBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Warm architectural paper gradient wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 80% at 82% 45%, rgba(11,40,245,0.085) 0%, rgba(11,40,245,0.025) 45%, transparent 72%), linear-gradient(180deg, #FBF9F5 0%, #F7F5F0 65%, #EFECE5 100%)",
        }}
      />

      {/* Subtle architectural drafting grid */}
      <div
        className="absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(4,10,28,0.048) 1px, transparent 1px), linear-gradient(to bottom, rgba(4,10,28,0.048) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 88% 85% at 62% 45%, #000 35%, transparent 92%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 88% 85% at 62% 45%, #000 35%, transparent 92%)",
        }}
      />

      {/* Diagonal translucent cobalt glass light shaft */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="hidden md:block absolute -top-24 right-[-6%] w-[36%] h-[150%] -skew-x-[18deg] border-l border-[#0B28F5]/20"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,40,245,0.075) 0%, rgba(11,40,245,0.025) 55%, rgba(4,10,28,0.03) 100%)",
        }}
      />

      {/* Crisp secondary hairline slash */}
      <div className="hidden lg:block absolute -top-12 right-[18%] w-px h-[135%] bg-[#0B28F5]/18 -skew-x-[18deg]" />

      {/* Slanted electric cobalt signature blade anchored on right edge */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "bottom" }}
        className="hidden sm:block absolute bottom-0 right-0 w-3 sm:w-4 h-36 sm:h-48 bg-[#0B28F5]"
      />
      <div className="hidden sm:block absolute bottom-0 right-5 w-1.5 h-20 bg-[#040A1C]" />

      {/* Top-left subtle cobalt corner bar on hero bottom edge */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "left" }}
        className="absolute bottom-0 left-0 h-[3px] w-40 sm:w-64 bg-[#0B28F5]"
      />

      {/* Monumental condensed editorial watermark */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="hidden sm:block absolute -bottom-7 lg:-bottom-10 left-4 lg:left-8 font-editorial font-bold uppercase leading-none tracking-[-0.02em] text-[clamp(6.5rem,14vw,12.5rem)] text-[#040A1C]/[0.042] whitespace-nowrap"
      >
        {watermark}
      </motion.div>

      {/* Architectural top-right index marker */}
      {indexLabel && (
        <div className="hidden lg:flex items-center gap-3 absolute top-24 right-8 font-mono text-[11px] tracking-[0.2em] uppercase text-[#040A1C]/45">
          <span className="h-px w-8 bg-[#0B28F5]/60" />
          <span>{indexLabel}</span>
        </div>
      )}
    </div>
  );
}
