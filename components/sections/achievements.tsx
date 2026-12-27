"use client";

import React from "react";
import { FadeRise, SectionHeader } from "@/components/motion/primitives";

const CERTIFICATIONS = [
  {
    index: "01",
    title: "AWS Academy Graduate — Cloud Architecting",
    issuer: "Amazon Web Services",
    topic: "Cloud Architecture, VPC & Distributed Systems",
  },
  {
    index: "02",
    title: "AWS Academy Graduate — Cloud Foundations",
    issuer: "Amazon Web Services",
    topic: "Cloud Infrastructure, Core Services & Security",
  },
  {
    index: "03",
    title: "Oracle Cloud Infrastructure (OCI) Administration — Certified",
    issuer: "Oracle",
    topic: "OCI Cloud Infrastructure, Compute & Storage Administration",
  },
  {
    index: "04",
    title: "ServiceNow Developer Virtual Internship",
    issuer: "ServiceNow & AICTE",
    topic: "Enterprise Workflows, Scripting & Platform Administration",
  },
];

export const AchievementsSection: React.FC = () => {
  return (
    <section
      id="certifications"
      className="py-24 sm:py-32 px-6 lg:px-10 max-w-7xl mx-auto border-t border-white/[0.08]"
    >
      <div className="space-y-14 sm:space-y-16">
        <SectionHeader
          index="06"
          label="Credentials"
          title="Verified Certifications"
          description="Industry-aligned credentials across cloud architecture, infrastructure administration, and enterprise workflows."
        />

        <div className="border-t border-white/[0.09]">
          {CERTIFICATIONS.map((item, idx) => (
            <FadeRise key={item.index} delay={idx * 0.06}>
              <div className="group border-b border-white/[0.09] py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline hover:bg-white/[0.02] px-2 -mx-2 transition-colors duration-300">
                <span className="md:col-span-1 font-mono text-[11px] text-[#575753] tabular">
                  {item.index}
                </span>
                <div className="md:col-span-6 space-y-1">
                  <h3 className="font-display text-lg sm:text-xl font-medium text-[#F4F4F2] tracking-[-0.02em] group-hover:translate-x-1 transition-transform duration-300">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#8F8F8A]">
                    {item.topic}
                  </p>
                </div>
                <div className="md:col-span-5 md:text-right font-mono text-xs uppercase tracking-[0.1em] text-[#8F8F8A] group-hover:text-[#F4F4F2] transition-colors">
                  {item.issuer}
                </div>
              </div>
            </FadeRise>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;