import { type Key, type ReactNode, type PointerEvent, useRef } from "react";
import { motion, useScroll, useSpring, useMotionValue, useTransform } from "motion/react";
import { ChevronRight } from "lucide-react";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-50 bg-[#0B28F5] pointer-events-none"
    />
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 20,
}: {
  key?: Key;
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroTiltVisual({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [3.5, -3.5]), {
    stiffness: 140,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), {
    stiffness: 140,
    damping: 22,
  });

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={frameRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative w-full [perspective:1200px]"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_70%_40%,rgba(47,91,255,0.2)_0%,transparent_70%)] blur-2xl pointer-events-none"
      />
      <motion.div
        style={{ rotateX, rotateY }}
        className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/[0.12] bg-[#0B1020] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.85)] will-change-transform"
      >
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-[#05070D]/30 via-transparent to-transparent pointer-events-none"
        />
      </motion.div>
    </div>
  );
}

export function ProjectFrame({
  src,
  alt,
  isScreenshot = false,
  tone = "light",
  className = "",
}: {
  src: string;
  alt: string;
  isScreenshot?: boolean;
  tone?: "light" | "dark";
  className?: string;
}) {
  if (isScreenshot) {
    return (
      <div
        className={`relative aspect-[3/2] w-full overflow-hidden flex items-center justify-center p-2.5 sm:p-3 ${
          tone === "dark" ? "bg-[#09122B]" : "bg-[#EFECE5]"
        } ${className}`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain rounded-none transition-transform duration-500 group-hover:scale-[1.015]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[3/2] w-full overflow-hidden ${
        tone === "dark" ? "bg-[#09122B]" : "bg-[#EFECE5]"
      } ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
      />
    </div>
  );
}

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
      <span
        className={`font-sans font-extrabold text-[19px] tracking-[-0.03em] leading-none ${
          light ? "text-[#040A1C]" : "text-white"
        }`}
      >
        MohanInsights
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 18 18"
        fill="none"
        className="w-[15px] h-[15px] shrink-0"
      >
        <path
          d="M3 15L14.5 3.5M14.5 3.5H5.5M14.5 3.5V12.5"
          stroke={light ? "#0B28F5" : "#496BFF"}
          strokeWidth="3.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
    </span>
  );
}

export function Breadcrumbs({
  items,
  onNavigate,
  tone = "light",
}: {
  items: Array<{ label: string; href?: string }>;
  onNavigate: (href: string) => void;
  tone?: "light" | "dark";
}) {
  const muted = tone === "dark" ? "text-[#9AA6C2]" : "text-[#5D6475]";
  const current = tone === "dark" ? "text-white" : "text-[#040A1C]";
  const hover = tone === "dark" ? "hover:text-white" : "hover:text-[#0B28F5]";

  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-xs ${muted}`}>
      {items.map((item, idx) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />}
          {item.href ? (
            <a
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.href!);
              }}
              className={`${hover} transition-colors`}
            >
              {item.label}
            </a>
          ) : (
            <span className={`${current} font-semibold`}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
