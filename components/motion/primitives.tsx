"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useReducedMotion,
  useInView,
} from "framer-motion";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

/**
 * Razor-thin 1px scroll progress hairline pinned to top of viewport.
 */
export function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[1.5px] bg-[#F4F4F2] origin-left z-[70] pointer-events-none mix-blend-difference"
    />
  );
}

/**
 * Masked vertical reveal using outer ref IntersectionObserver so the clipped inner
 * element reliably animates into view across all browsers and framer-motion versions.
 */
interface MaskedRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
}

export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.72,
  className = "",
  immediate = false,
}: MaskedRevealProps) {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, { once: true, amount: 0.1 });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <motion.div
          initial={{ y: "100%", opacity: 0.001 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration, delay, ease: EASE_EDITORIAL }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%", opacity: 0.001 }}
        animate={isInView ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0.001 }}
        transition={{ duration, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Subtle fade-and-rise reveal for blocks, rows, and cards.
 */
interface FadeRiseProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

export function FadeRise({
  children,
  delay = 0,
  duration = 0.65,
  y = 20,
  className = "",
}: FadeRiseProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Kinetic scramble text effect — resolves cleanly to target string on hover or mount.
 */
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-—";

interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerOnMount?: boolean;
  triggerOnHover?: boolean;
}

export function ScrambleText({
  text,
  className = "",
  triggerOnMount = false,
  triggerOnHover = true,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  const runScramble = useCallback(() => {
    if (prefersReduced) return;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    let iteration = 0;
    const totalLength = text.length;
    const step = Math.max(0.28, totalLength / 24);

    const animate = () => {
      iteration += step;
      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < iteration) return text[idx];
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join("");

      setDisplay(next);

      if (iteration < totalLength) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setDisplay(text);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
  }, [text, prefersReduced]);

  useEffect(() => {
    setDisplay(text);
    if (triggerOnMount) {
      const timeout = setTimeout(runScramble, 180);
      return () => clearTimeout(timeout);
    }
    return undefined;
  }, [text, triggerOnMount, runScramble]);

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <span
      className={className}
      onMouseEnter={triggerOnHover ? runScramble : undefined}
    >
      {display}
    </span>
  );
}

/**
 * Magnetic cursor attraction wrapper for primary CTAs.
 */
interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({
  children,
  strength = 0.24,
  className = "",
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Monochrome cursor-tracking radial spotlight surface (translucent white only, zero hue).
 */
interface SpotlightSurfaceProps {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightSurface({
  children,
  className = "",
}: SpotlightSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(255,255,255,0.065), transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}

/**
 * Architectural numbered section header with expanding hairline rule.
 */
interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  aside?: React.ReactNode;
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  aside,
}: SectionHeaderProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#8F8F8A] tabular shrink-0">
          {index} — <ScrambleText text={label} />
        </span>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
          className="h-px flex-1 bg-white/[0.1] origin-left"
        />
        {aside && <div className="shrink-0 hidden sm:block">{aside}</div>}
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <MaskedReveal>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#F4F4F2] tracking-[-0.03em] leading-[1.04]">
            {title}
          </h2>
        </MaskedReveal>
        {description && (
          <FadeRise delay={0.12} className="max-w-md">
            <p className="text-sm sm:text-[15px] text-[#8F8F8A] leading-relaxed">
              {description}
            </p>
          </FadeRise>
        )}
      </div>
    </div>
  );
}

/**
 * Infinite monochrome kinetic marquee band.
 */
interface KineticMarqueeProps {
  items: string[];
  slow?: boolean;
  outlined?: boolean;
}

export function KineticMarquee({
  items,
  slow = false,
  outlined = false,
}: KineticMarqueeProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className="marquee-wrapper relative overflow-hidden border-y border-white/[0.08] py-4 sm:py-5 select-none bg-[#080808]"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#060606] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#060606] to-transparent z-10" />

      <div className={slow ? "animate-marquee-slow" : "animate-marquee"}>
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span
              className={`font-display text-lg sm:text-2xl tracking-[-0.02em] px-6 sm:px-9 transition-colors duration-300 ${
                outlined
                  ? "text-stroke-mono hover:text-[#F4F4F2]"
                  : "text-[#F4F4F2]/80 hover:text-[#F4F4F2]"
              }`}
            >
              {item}
            </span>
            <span className="font-mono text-[10px] text-[#575753]">/</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Live Hyderabad (IST) digital clock in tabular monospace.
 */
export function LiveISTClock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string>("--:--:--");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime(new Date().toTimeString().slice(0, 8));
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return <span className={`font-mono tabular ${className}`}>{time} IST</span>;
}
