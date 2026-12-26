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
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-50 bg-gradient-to-r from-[#2F5BFF] via-[#6C4EFF] to-[#9B87FF] pointer-events-none"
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

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    stiffness: 140,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 140,
    damping: 20,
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
      className="relative w-full aspect-square max-w-[520px] mx-auto [perspective:1100px]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(61,107,255,0.28)_0%,rgba(114,88,255,0.12)_45%,transparent_75%)] blur-2xl pointer-events-none"
      />
      <motion.div
        style={{ rotateX, rotateY }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full h-full will-change-transform"
      >
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain rounded-3xl select-none drop-shadow-[0_24px_60px_rgba(37,72,255,0.22)]"
        />
      </motion.div>
    </div>
  );
}

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#2F5BFF] to-[#6C4EFF] flex items-center justify-center font-display font-extrabold text-sm text-white shrink-0">
        M
      </span>
      <span
        className={`font-display font-bold text-[17px] tracking-[-0.02em] ${
          light ? "text-[#0E1320]" : "text-[#F5F7FF]"
        }`}
      >
        Mohan<span className={light ? "text-[#2F5BFF]" : "text-[#6E94FF]"}>Insights</span>
      </span>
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
  const muted = tone === "dark" ? "text-[#8B98B5]" : "text-[#64728A]";
  const current = tone === "dark" ? "text-[#F5F7FF]" : "text-[#0E1320]";
  const hover = tone === "dark" ? "hover:text-white" : "hover:text-[#2F5BFF]";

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
            <span className={`${current} font-medium`}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
