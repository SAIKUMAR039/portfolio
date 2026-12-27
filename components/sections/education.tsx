"use client";

import React from "react";
import { FadeRise, SectionHeader } from "@/components/motion/primitives";

const COURSEWORK = [
  "Data Structures",
  "Algorithms",
  "DBMS",
  "Operating Systems",
  "Object-Oriented Programming",
];

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      className="py-24 sm:py-32 px-6 lg:px-10 max-w-7xl mx-auto border-t border-white/[0.08]"
    >
      <div className="space-y-14 sm:space-y-16">
        <SectionHeader
          index="04"
          label="Academics"
          title="Education"
          description="Undergraduate foundation in computer science, systems theory, and software engineering."
        />

        <FadeRise className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border border-white/[0.09] rounded-xl bg-[#0B0B0B] p-7 sm:p-11">
          {/* Left: Degree Details */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8F8F8A]">
              <span>Bachelor of Technology</span>
              <span className="text-[#575753]">·</span>
              <span className="tabular">2022 — 2026</span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-2xl sm:text-4xl font-semibold text-[#F4F4F2] tracking-[-0.03em] leading-[1.08]">
                Computer Science &amp; Engineering
              </h3>
              <p className="text-base sm:text-lg text-[#C7C7C2]">
                SR University <span className="text-[#575753]">— Telangana, India</span>
              </p>
            </div>

            <p className="text-sm text-[#8F8F8A] leading-relaxed max-w-2xl">
              Focused on computational theory, data structures and algorithms, database management systems, operating systems, and object-oriented software engineering. Graduating June 2026.
            </p>

            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-2">
              {COURSEWORK.map((course) => (
                <span
                  key={course}
                  className="px-3 py-1 rounded-full font-mono text-[11px] border border-white/[0.09] text-[#C7C7C2]"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Monumental CGPA Figure */}
          <div className="lg:col-span-4 flex lg:flex-col lg:items-end lg:justify-center lg:border-l border-t lg:border-t-0 border-white/[0.08] pt-6 lg:pt-0 lg:pl-10 gap-2">
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#575753]">
              CGPA
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-6xl sm:text-7xl font-medium text-[#F4F4F2] tracking-[-0.05em] tabular leading-none">
                7.2
              </span>
              <span className="font-mono text-sm text-[#575753] tabular">/ 10</span>
            </div>
          </div>
        </FadeRise>
      </div>
    </section>
  );
};

export default EducationSection;
