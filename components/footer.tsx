"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { EASE_EDITORIAL, LiveISTClock, ScrambleText } from "@/components/motion/primitives";

const WORDMARK = "SAI KUMAR";

/**
 * Interactive monochrome letter that lifts and transitions from outlined stroke to solid white on pointer proximity.
 */
function KineticLetter({
  char,
  active,
  distance,
}: {
  char: string;
  active: boolean;
  distance: number;
}) {
  if (char === " ") {
    return <span className="inline-block w-[0.28em]" aria-hidden="true" />;
  }

  const intensity = active ? Math.max(0, 1 - distance / 2.6) : 0;

  return (
    <span
      style={{
        transform: `translate3d(0, ${-intensity * 18}px, 0) scale(${1 + intensity * 0.04})`,
        color: intensity > 0.38 ? "#F4F4F2" : "transparent",
        WebkitTextStroke:
          intensity > 0.38
            ? "1px rgba(244,244,242,1)"
            : `1px rgba(244,244,242,${0.22 + intensity * 0.4})`,
        opacity: 0.72 + intensity * 0.28,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="inline-block transition-all duration-300 will-change-transform"
    >
      {char}
    </span>
  );
}

/**
 * Circular SVG scroll-progress indicator button that scrolls smoothly back to top.
 */
function ScrollTopRingButton() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const radius = 22;
  const circumference = 2 * Math.PI * radius;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className="group relative w-14 h-14 rounded-full flex items-center justify-center bg-[#0B0B0B] border border-white/[0.08] hover:border-white/30 transition-colors shrink-0"
    >
      <svg
        viewBox="0 0 52 52"
        className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
      >
        <circle
          cx="26"
          cy="26"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1.2"
        />
        <motion.circle
          cx="26"
          cy="26"
          r={radius}
          fill="none"
          stroke="#F4F4F2"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{
            pathLength: smoothProgress,
          }}
        />
      </svg>
      <ArrowUp className="w-4 h-4 text-[#C7C7C2] group-hover:text-[#F4F4F2] transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, inside: false });

  useEffect(() => {
    if (prefersReduced) return;
    const node = footerRef.current;
    if (!node) return;

    const handleMove = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      setCursor({
        x: Math.round(e.clientX - rect.left),
        y: Math.round(e.clientY - rect.top),
        inside: true,
      });
    };
    const handleLeave = () => {
      setCursor((prev) => ({ ...prev, inside: false }));
      setHoveredIdx(null);
    };

    node.addEventListener("mousemove", handleMove, { passive: true });
    node.addEventListener("mouseleave", handleLeave);
    return () => {
      node.removeEventListener("mousemove", handleMove);
      node.removeEventListener("mouseleave", handleLeave);
    };
  }, [prefersReduced]);

  return (
    <footer
      ref={footerRef}
      className="relative border-t border-white/[0.08] bg-[#050505] overflow-hidden pt-16 sm:pt-24 pb-32 sm:pb-28 px-6 lg:px-10"
    >
      {/* Subtle monochrome cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: cursor.inside ? 1 : 0,
          background: `radial-gradient(520px circle at ${cursor.x}px ${cursor.y}px, rgba(255,255,255,0.06), transparent 65%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Top Telemetry Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[#575753]">
          <div className="flex items-center gap-4">
            <span className="text-[#8F8F8A]">17.3850° N, 78.4867° E</span>
            <span className="hidden sm:inline">/</span>
            <span className="hidden sm:inline tabular">
              X:{String(cursor.x).padStart(4, "0")} Y:{String(cursor.y).padStart(4, "0")}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span>END OF FILE</span>
            <span>·</span>
            <LiveISTClock className="text-[#C7C7C2]" />
          </div>
        </div>

        {/* Centerpiece: Interactive Kinetic Giant Wordmark */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
          className="relative py-4 sm:py-8 border-y border-white/[0.08] flex flex-col items-center justify-center overflow-hidden"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <div
            aria-label="Sai Kumar"
            className="font-display font-bold uppercase tracking-[-0.05em] leading-[0.9] text-[clamp(3.2rem,14.5vw,13rem)] select-none text-center whitespace-nowrap cursor-crosshair"
          >
            {WORDMARK.split("").map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                onMouseEnter={() => setHoveredIdx(idx)}
                className="inline-block"
              >
                <KineticLetter
                  char={char}
                  active={hoveredIdx !== null}
                  distance={hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx)}
                />
              </span>
            ))}
          </div>

          {/* Subtle center-caption under the monumental type */}
          <div className="mt-4 sm:mt-6 flex items-center gap-3 font-mono text-[10px] tracking-[0.26em] uppercase text-[#575753]">
            <span className="w-6 h-px bg-white/15" />
            <ScrambleText text="SOFTWARE ENGINEER · BUILD 2026" />
            <span className="w-6 h-px bg-white/15" />
          </div>
        </motion.div>

        {/* Bottom Metadata & Circular Progress Back-to-Top */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left: Copyright & Craft Note */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-xs font-mono text-[#8F8F8A] text-center sm:text-left">
            <span className="text-[#F4F4F2]">Sai Kumar Thota</span>
            <span className="hidden sm:inline text-[#575753]">/</span>
            <span className="tabular">© {currentYear}</span>
            <span className="hidden sm:inline text-[#575753]">/</span>
            <span className="text-[#575753]">Crafted in monochrome</span>
          </div>

          {/* Center: Clean Editorial Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F8F8A]">
            <a
              href="https://github.com/SAIKUMAR039"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-[#F4F4F2] transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sai-kumar-thota-101764252/"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-[#F4F4F2] transition-colors"
            >
              LinkedIn
            </a>
            <Link
              href="/resume"
              className="editorial-link hover:text-[#F4F4F2] transition-colors"
            >
              Resume
            </Link>
            <Link
              href="/admin"
              className="editorial-link text-[#575753] hover:text-[#C7C7C2] transition-colors"
            >
              Admin
            </Link>
          </div>

          {/* Right: Circular Scroll Progress Back-to-Top Button */}
          <ScrollTopRingButton />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
