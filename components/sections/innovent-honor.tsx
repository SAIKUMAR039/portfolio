"use client";

import React from "react";
import { FadeRise, SectionHeader, SpotlightSurface } from "@/components/motion/primitives";

const PILLARS = [
  "National engineering competition",
  "Industry jury evaluation",
  "Product feasibility & system design",
  "Technical architecture defense",
];

export const InnoVentSection: React.FC = () => {
  return (
    <section
      id="innovent"
      className="py-24 sm:py-32 px-6 lg:px-10 max-w-7xl mx-auto border-t border-white/[0.08]"
    >
      <div className="space-y-14 sm:space-y-16">
        <SectionHeader
          index="05"
          label="Key Honor"
          title="Tata Technologies InnoVent"
          description="National engineering recognition for innovation, product feasibility, and practical systems design."
        />

        <FadeRise>
          <SpotlightSurface className="rounded-xl border border-white/[0.12] bg-[#0B0B0B] p-8 sm:p-12 lg:p-14 relative overflow-hidden">
            {/* Ghosted monumental year watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -right-4 -bottom-10 font-display text-[10rem] sm:text-[15rem] lg:text-[19rem] font-semibold leading-none tracking-[-0.06em] text-stroke-mono opacity-40"
            >
              26
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Narrative */}
              <div className="lg:col-span-8 space-y-6">
                <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F4F4F2]">
                  <span className="w-5 h-px bg-[#F4F4F2]" />
                  <span>National Finalist — InnoVent 2026</span>
                </div>

                <h3 className="font-display text-3xl sm:text-5xl font-semibold text-[#F4F4F2] tracking-[-0.03em] leading-[1.06] max-w-2xl">
                  Recognized nationwide by Tata Technologies.
                </h3>

                <p className="text-sm sm:text-base text-[#8F8F8A] leading-relaxed max-w-2xl">
                  Selected among top engineering teams across India in Tata Technologies InnoVent — evaluated on digital engineering rigor, technical feasibility, and real-world deployment impact.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-xl">
                  {PILLARS.map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-xs sm:text-[13px] text-[#C7C7C2]"
                    >
                      <span className="font-mono text-[10px] text-[#575753] tabular">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Structured Meta */}
              <div className="lg:col-span-4 space-y-4 font-mono text-xs pt-2 lg:pt-6 border-t lg:border-t-0 lg:border-l border-white/[0.09] lg:pl-8">
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                  <span className="text-[#575753] uppercase tracking-[0.14em]">Body</span>
                  <span className="text-[#F4F4F2]">Tata Technologies</span>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                  <span className="text-[#575753] uppercase tracking-[0.14em]">Tier</span>
                  <span className="text-[#F4F4F2]">National Finalist</span>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                  <span className="text-[#575753] uppercase tracking-[0.14em]">Year</span>
                  <span className="text-[#F4F4F2] tabular">2026</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#575753] uppercase tracking-[0.14em]">Scope</span>
                  <span className="text-[#C7C7C2]">All-India Universities</span>
                </div>
              </div>
            </div>
          </SpotlightSurface>
        </FadeRise>
      </div>
    </section>
  );
};

export default InnoVentSection;
