"use client";

import React from "react";
import { motion } from "framer-motion";
import { EASE_EDITORIAL, FadeRise, SectionHeader } from "@/components/motion/primitives";

const EXPERIENCE_BULLETS = [
  "Participated in the end-to-end software development lifecycle including design, development, testing, debugging and deployment for production-facing features.",
  "Built and maintained backend APIs and frontend components using JavaScript, React.js and Node.js with structured relational data.",
  "Investigated application issues, documented findings and proposed code-level improvements with senior developers.",
  "Debugged application issues and verified fixes to improve reliability, responsiveness and maintainability.",
  "Collaborated with cross-functional teams under Agile practices to deliver customer-focused development tasks.",
];

const EXPERIENCE_TAGS = [
  "JavaScript",
  "React.js",
  "Node.js",
  "SQL",
  "REST APIs",
  "Debugging",
  "Agile",
  "Git",
];

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-24 sm:py-32 px-6 lg:px-10 max-w-7xl mx-auto border-t border-white/[0.08]"
    >
      <div className="space-y-14 sm:space-y-16">
        <SectionHeader
          index="03"
          label="Experience"
          title="Work History"
          description="Hands-on production software engineering across frontend interfaces, backend APIs, and Agile delivery."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Metadata Column */}
          <FadeRise className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8F8F8A]">
              <span className="w-2 h-2 bg-[#F4F4F2]" />
              <span>Internship</span>
              <span className="text-[#575753]">·</span>
              <span className="tabular">Jan 2025 — Sep 2025</span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F4F2] tracking-[-0.03em] leading-[1.08]">
                Web Developer Intern
              </h3>
              <p className="text-lg text-[#C7C7C2] font-medium">
                VisionFame Pvt. Ltd.
              </p>
              <p className="font-mono text-xs text-[#575753] uppercase tracking-[0.14em]">
                Hyderabad, India
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.08]">
              {EXPERIENCE_TAGS.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-full font-mono text-[11px] border border-white/[0.09] text-[#8F8F8A]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </FadeRise>

          {/* Right Vertical Timeline & Details */}
          <div className="lg:col-span-7 relative pl-6 sm:pl-10">
            {/* Scroll-drawn vertical hairline rule */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
              className="absolute left-0 top-1 bottom-1 w-px bg-white/[0.16] origin-top"
            />

            <ul className="space-y-6">
              {EXPERIENCE_BULLETS.map((bullet, idx) => (
                <FadeRise
                  key={idx}
                  delay={idx * 0.08}
                  className="relative group"
                >
                  <li className="text-sm sm:text-[15px] text-[#C7C7C2] leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[27px] sm:-left-[43px] top-2.5 w-1.5 h-1.5 rounded-full bg-[#575753] group-hover:bg-[#F4F4F2] transition-colors"
                    />
                    <span className="font-mono text-[10px] text-[#575753] mr-3 tabular">
                      0{idx + 1}
                    </span>
                    {bullet}
                  </li>
                </FadeRise>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;