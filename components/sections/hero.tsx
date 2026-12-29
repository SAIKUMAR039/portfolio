"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, FileText } from "lucide-react";
import {
  EASE_EDITORIAL,
  Magnetic,
  MaskedReveal,
} from "@/components/motion/primitives";

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[92svh] flex items-center pt-16 sm:pt-20 pb-24 sm:pb-20 px-6 lg:px-10 max-w-7xl mx-auto"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left: Clean Editorial Typography */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-5">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
              className="font-mono text-xs tracking-[0.14em] uppercase text-[#8F8F8A]"
            >
              Hyderabad, India · Open to Software Engineering Roles
            </motion.p>

            <h1 className="font-display font-semibold text-[#F4F4F2] tracking-[-0.04em] leading-[0.98] text-[clamp(3rem,7.2vw,5.75rem)]">
              <MaskedReveal immediate delay={0.08}>
                <span className="block">Sai Kumar Thota</span>
              </MaskedReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: EASE_EDITORIAL }}
              className="text-lg sm:text-2xl text-[#C7C7C2] font-normal tracking-[-0.015em] leading-snug max-w-xl"
            >
              Software engineer building web applications, REST APIs, and practical AI systems.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease: EASE_EDITORIAL }}
              className="text-sm sm:text-[15px] text-[#8F8F8A] leading-relaxed max-w-lg"
            >
              2026 Computer Science graduate from SR University working primarily with Python, React.js, Node.js, FastAPI, and SQL.
            </motion.p>
          </div>

          {/* Clean Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: EASE_EDITORIAL }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <Magnetic strength={0.18}>
              <Link
                href="#projects"
                className="group px-6 py-3.5 rounded-full bg-[#F4F4F2] hover:bg-white text-[#060606] text-xs font-mono tracking-[0.08em] uppercase font-semibold transition-colors flex items-center gap-2"
              >
                <span>View Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>
            </Magnetic>

            <Magnetic strength={0.15}>
              <Link
                href="/resume"
                className="group px-6 py-3.5 rounded-full border border-white/[0.16] hover:border-white/40 text-[#F4F4F2] text-xs font-mono tracking-[0.08em] uppercase transition-colors flex items-center gap-2 hover:bg-white/[0.04]"
              >
                <FileText className="w-3.5 h-3.5 text-[#8F8F8A] group-hover:text-[#F4F4F2] transition-colors" />
                <span>Resume</span>
              </Link>
            </Magnetic>

            <div className="flex items-center gap-5 pl-1 sm:pl-3">
              <a
                href="https://github.com/SAIKUMAR039"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs font-mono tracking-[0.08em] uppercase text-[#8F8F8A] hover:text-[#F4F4F2] transition-colors gap-1 py-1.5"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://www.linkedin.com/in/sai-kumar-thota-101764252/"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs font-mono tracking-[0.08em] uppercase text-[#8F8F8A] hover:text-[#F4F4F2] transition-colors gap-1 py-1.5"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: Minimal Monochrome Editorial Frame (Nano Banana) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.16, ease: EASE_EDITORIAL }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="group relative w-full max-w-[380px] aspect-[3/4] rounded-xl overflow-hidden border border-white/[0.1] bg-[#0B0B0B]">
            <img
              src="/assets/hero-workspace.jpg"
              alt="Minimalist monochrome software engineering workspace"
              className="w-full h-full object-cover grayscale contrast-105 transition-transform duration-700 group-hover:scale-[1.03]"
              style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060606]/70 via-transparent to-[#060606]/15"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;