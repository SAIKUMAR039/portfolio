"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowDownRight, FileText, ArrowUpRight } from "lucide-react";
import {
  EASE_EDITORIAL,
  LiveISTClock,
  Magnetic,
  MaskedReveal,
  ScrambleText,
} from "@/components/motion/primitives";

const ROLES = [
  "Software Engineer",
  "Full-Stack Systems Builder",
  "REST API & Backend Architect",
  "Practical AI Engineer",
];

/**
 * Pure SVG/CSS monochrome architectural dial — zero images, responds subtly to pointer.
 */
function ArchitecturalDial() {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tx = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const ty = useSpring(mouseY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (prefersReduced) return;
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set(((e.clientX - cx) / cx) * 14);
      mouseY.set(((e.clientY - cy) / cy) * 14);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [prefersReduced, mouseX, mouseY]);

  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);

  return (
    <motion.div
      style={{ x: tx, y: ty }}
      aria-hidden="true"
      className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] lg:w-[390px] lg:h-[390px] select-none flex items-center justify-center"
    >
      {/* Subtle monochrome ambient halo */}
      <div className="absolute inset-8 rounded-full bg-white/[0.025] blur-3xl" />

      {/* Outer degree tick ring */}
      <svg
        viewBox="0 0 360 360"
        className="absolute inset-0 w-full h-full animate-orbit-slow opacity-70"
      >
        <circle
          cx="180"
          cy="180"
          r="168"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        {ticks.map((deg) => {
          const major = deg % 30 === 0;
          const r1 = major ? 156 : 162;
          const r2 = 168;
          const rad = (deg * Math.PI) / 180;
          const x1 = 180 + Math.cos(rad) * r1;
          const y1 = 180 + Math.sin(rad) * r1;
          const x2 = 180 + Math.cos(rad) * r2;
          const y2 = 180 + Math.sin(rad) * r2;
          return (
            <line
              key={deg}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={major ? "rgba(244,244,242,0.55)" : "rgba(255,255,255,0.16)"}
              strokeWidth={major ? 1.2 : 0.8}
            />
          );
        })}
      </svg>

      {/* Dashed counter-rotating orbital ring */}
      <svg
        viewBox="0 0 360 360"
        className="absolute inset-6 w-[calc(100%-3rem)] h-[calc(100%-3rem)] animate-orbit-reverse opacity-60"
      >
        <circle
          cx="180"
          cy="180"
          r="142"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
          strokeDasharray="3 9"
        />
        <circle cx="180" cy="38" r="3" fill="#F4F4F2" />
        <circle cx="180" cy="322" r="2" fill="rgba(244,244,242,0.45)" />
      </svg>

      {/* Static crosshair hairlines */}
      <div className="absolute inset-x-10 top-1/2 -translate-y-1/2 h-px bg-white/[0.08]" />
      <div className="absolute inset-y-10 left-1/2 -translate-x-1/2 w-px bg-white/[0.08]" />

      {/* Inner structural frame */}
      <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-white/[0.14] bg-[#090909]/80 backdrop-blur-sm flex flex-col items-center justify-center gap-1.5 shadow-[inset_0_0_40px_rgba(255,255,255,0.03)]">
        <span className="font-mono text-[9px] tracking-[0.26em] uppercase text-[#575753]">
          PORTFOLIO
        </span>
        <span className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.04em] text-[#F4F4F2] tabular">
          026
        </span>
        <span className="h-px w-8 bg-white/25 my-0.5" />
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#8F8F8A]">
          SKT / HYD
        </span>
      </div>
    </motion.div>
  );
}

export const HeroSection: React.FC = () => {
  const [roleIdx, setRoleIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(id);
  }, [prefersReduced]);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between pt-8 sm:pt-12 pb-24 sm:pb-16 px-6 lg:px-10 max-w-7xl mx-auto"
    >
      {/* Top Editorial Metadata Strip (replaces pulsing biscuit pill) */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
        className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5 text-[11px] font-mono tracking-[0.14em] uppercase text-[#8F8F8A]"
      >
        <div className="flex items-center gap-3">
          <span className="text-[#F4F4F2] font-medium">SKT.DEV</span>
          <span className="text-[#575753]">/</span>
          <span>Hyderabad, India</span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <span className="hidden sm:inline">Available for SDE Roles</span>
          <span className="hidden sm:inline text-[#575753]">·</span>
          <LiveISTClock className="text-[#C7C7C2]" />
        </div>
      </motion.div>

      {/* Main Split Hero Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center my-auto py-12 sm:py-16">
        {/* Left: Monumental Typography */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <MaskedReveal immediate delay={0.05}>
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#8F8F8A]">
                <ScrambleText text="00 — SOFTWARE ENGINEER" triggerOnMount />
              </p>
            </MaskedReveal>

            <h1 className="font-display font-semibold text-[#F4F4F2] tracking-[-0.04em] leading-[0.94] text-[clamp(3.1rem,8vw,6.4rem)]">
              <MaskedReveal immediate delay={0.12}>
                <span className="block">Sai Kumar</span>
              </MaskedReveal>
              <MaskedReveal immediate delay={0.22}>
                <span className="block text-[#8F8F8A]">Thota.</span>
              </MaskedReveal>
            </h1>
          </div>

          {/* Animated Kinetic Role Rotator */}
          <div className="space-y-4 max-w-xl">
            <div className="h-8 sm:h-9 overflow-hidden flex items-center gap-3 border-l border-white/25 pl-4">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIdx]}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                  className="font-display text-lg sm:text-xl text-[#F4F4F2] tracking-[-0.01em]"
                >
                  {ROLES[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: EASE_EDITORIAL }}
              className="text-sm sm:text-base text-[#8F8F8A] leading-relaxed"
            >
              2026 Computer Science graduate from SR University crafting reliable web
              applications, asynchronous APIs, and practical AI systems with Python,
              React, Node.js, FastAPI, and SQL.
            </motion.p>
          </div>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46, ease: EASE_EDITORIAL }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <Magnetic strength={0.2}>
              <Link
                href="#projects"
                className="group px-6 py-3.5 rounded-full bg-[#F4F4F2] hover:bg-white text-[#060606] text-xs font-mono tracking-[0.08em] uppercase font-semibold transition-colors flex items-center gap-2.5"
              >
                <span>View Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>
            </Magnetic>

            <Magnetic strength={0.18}>
              <Link
                href="/resume"
                className="group px-6 py-3.5 rounded-full border border-white/[0.16] hover:border-white/45 text-[#F4F4F2] text-xs font-mono tracking-[0.08em] uppercase transition-colors flex items-center gap-2 bg-transparent hover:bg-white/[0.04]"
              >
                <FileText className="w-3.5 h-3.5 text-[#8F8F8A] group-hover:text-[#F4F4F2] transition-colors" />
                <span>Resume</span>
              </Link>
            </Magnetic>

            <a
              href="https://github.com/SAIKUMAR039"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link ml-2 text-xs font-mono tracking-[0.1em] uppercase text-[#8F8F8A] hover:text-[#F4F4F2] transition-colors gap-1 py-2"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://www.linkedin.com/in/sai-kumar-thota-101764252/"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link ml-2 text-xs font-mono tracking-[0.1em] uppercase text-[#8F8F8A] hover:text-[#F4F4F2] transition-colors gap-1 py-2"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        </div>

        {/* Right: Code-Built Monochrome Architectural Dial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.25, ease: EASE_EDITORIAL }}
          className="lg:col-span-5 flex items-center justify-center lg:justify-end"
        >
          <ArchitecturalDial />
        </motion.div>
      </div>

      {/* Bottom Hero Baseline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="flex items-center justify-between pt-5 border-t border-white/[0.08] font-mono text-[10px] tracking-[0.16em] uppercase text-[#575753]"
      >
        <span>PYTHON · REACT · NODE · FASTAPI · SQL</span>
        <Link
          href="#projects"
          className="text-[#8F8F8A] hover:text-[#F4F4F2] transition-colors flex items-center gap-2"
        >
          <span>Scroll</span>
          <span className="inline-block w-8 h-px bg-current" />
        </Link>
      </motion.div>
    </section>
  );
};

export default HeroSection;