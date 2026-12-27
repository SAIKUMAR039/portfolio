"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { EASE_EDITORIAL, FadeRise, SectionHeader } from "@/components/motion/primitives";

const SKILL_GROUPS = [
  {
    index: "01",
    title: "Frontend",
    note: "Component architecture, responsive systems & motion craft",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    index: "02",
    title: "Backend",
    note: "Asynchronous APIs, auth flows & service integration",
    skills: ["Python", "FastAPI", "Node.js", "Express.js", "REST APIs"],
  },
  {
    index: "03",
    title: "Data",
    note: "Relational schema design, indexing & query optimization",
    skills: ["SQL", "PostgreSQL", "MySQL", "Database Design"],
  },
  {
    index: "04",
    title: "Engineering",
    note: "Core fundamentals, reliability & collaborative delivery",
    skills: ["Data Structures", "Algorithms", "OOP", "Git", "Debugging", "Agile"],
  },
];

export const TechStackSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section
      id="skills"
      className="py-24 sm:py-32 px-6 lg:px-10 max-w-7xl mx-auto border-t border-white/[0.08]"
    >
      <div className="space-y-14 sm:space-y-16">
        <SectionHeader
          index="02"
          label="Capabilities"
          title="Technical Stack"
          description="Core languages, frameworks, and computer science fundamentals I rely on to ship maintainable software."
        />

        {/* Hairline Typographic Ledger (replaces boxy card grid) */}
        <div className="border-t border-white/[0.09]">
          {SKILL_GROUPS.map((group, idx) => {
            const isActive = activeIdx === idx;
            const isDimmed = activeIdx !== null && !isActive;

            return (
              <FadeRise key={group.index} delay={idx * 0.06}>
                <div
                  onMouseEnter={() => setActiveIdx(idx)}
                  onMouseLeave={() => setActiveIdx(null)}
                  className={`relative border-b border-white/[0.09] py-7 sm:py-9 transition-all duration-500 ${
                    isDimmed ? "opacity-45" : "opacity-100"
                  }`}
                >
                  {/* Animated subtle hover hairline accent on top */}
                  <motion.div
                    initial={false}
                    animate={{ scaleX: isActive ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                    className="absolute top-[-1px] left-0 right-0 h-[1px] bg-[#F4F4F2] origin-left pointer-events-none"
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
                    {/* Index & Group Name */}
                    <div className="lg:col-span-4 flex items-baseline gap-4">
                      <span className="font-mono text-[11px] text-[#575753] tabular">
                        {group.index}
                      </span>
                      <h3
                        className={`font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] transition-transform duration-300 ${
                          isActive
                            ? "text-[#F4F4F2] translate-x-1.5"
                            : "text-[#C7C7C2]"
                        }`}
                      >
                        {group.title}
                      </h3>
                    </div>

                    {/* Short Description */}
                    <div className="lg:col-span-3">
                      <p className="text-xs sm:text-[13px] text-[#8F8F8A] leading-relaxed">
                        {group.note}
                      </p>
                    </div>

                    {/* Skills List */}
                    <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-300 border ${
                            isActive
                              ? "border-white/30 bg-[#F4F4F2] text-[#060606]"
                              : "border-white/[0.09] bg-transparent text-[#C7C7C2]"
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeRise>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
