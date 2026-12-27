"use client";

import React, { useState } from "react";
import { ArrowUpRight, Copy, Check, Mail, Github, Linkedin } from "lucide-react";
import { usePortfolio } from "@/context/portfolio-context";
import {
  FadeRise,
  Magnetic,
  MaskedReveal,
  ScrambleText,
  SectionHeader,
  SpotlightSurface,
} from "@/components/motion/primitives";

export const ContactSection: React.FC = () => {
  const { portfolioData } = usePortfolio();
  const profile = portfolioData?.profile;
  const socials = portfolioData?.socials;
  const [copied, setCopied] = useState(false);

  const email = profile?.email || "saikumarthota2004@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const channels = [
    {
      index: "01",
      label: "Direct Mail",
      value: email,
      href: `mailto:${email}`,
      icon: Mail,
    },
    {
      index: "02",
      label: "Source Code",
      value: "github.com/SAIKUMAR039",
      href: socials?.github || "https://github.com/SAIKUMAR039",
      icon: Github,
    },
    {
      index: "03",
      label: "Network",
      value: "linkedin.com/in/sai-kumar-thota",
      href:
        socials?.linkedin ||
        "https://www.linkedin.com/in/sai-kumar-thota-101764252/",
      icon: Linkedin,
    },
  ];

  return (
    <section
      id="contact"
      className="pt-24 sm:pt-32 pb-20 sm:pb-24 px-6 lg:px-10 max-w-7xl mx-auto border-t border-white/[0.08]"
    >
      <div className="space-y-14 sm:space-y-16">
        <SectionHeader
          index="07"
          label="Contact"
          title="Start a Conversation"
        />

        <div className="space-y-8 max-w-4xl">
          <div className="font-display font-semibold text-[#F4F4F2] tracking-[-0.04em] leading-[0.98] text-[clamp(2.5rem,6.8vw,5.4rem)]">
            <MaskedReveal>
              <span className="block">Let’s build</span>
            </MaskedReveal>
            <MaskedReveal delay={0.1}>
              <span className="block text-[#8F8F8A]">something that lasts.</span>
            </MaskedReveal>
          </div>

          <FadeRise delay={0.18}>
            <p className="text-sm sm:text-lg text-[#8F8F8A] leading-relaxed max-w-2xl">
              Open to software engineering roles, full-stack collaborations, and
              interesting systems to build from first principles.
            </p>
          </FadeRise>

          {/* Actions */}
          <FadeRise delay={0.24} className="flex flex-wrap items-center gap-3 pt-2">
            <Magnetic strength={0.22}>
              <a
                href={`mailto:${email}`}
                className="group px-7 py-4 bg-[#F4F4F2] hover:bg-white text-[#060606] text-xs font-mono uppercase tracking-[0.1em] font-semibold rounded-full transition-colors flex items-center gap-2.5"
              >
                <Mail className="w-4 h-4" />
                <span>Send an Email</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>

            <Magnetic strength={0.16}>
              <button
                onClick={handleCopyEmail}
                className="px-6 py-4 rounded-full border border-white/[0.16] hover:border-white/45 text-[#F4F4F2] text-xs font-mono uppercase tracking-[0.1em] transition-colors bg-transparent hover:bg-white/[0.04] flex items-center gap-2.5"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#F4F4F2]" />
                    <ScrambleText text="Copied to clipboard" triggerOnMount triggerOnHover={false} />
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#8F8F8A]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </Magnetic>
          </FadeRise>
        </div>

        {/* 3-Column Monochrome Channel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
          {channels.map((card, idx) => {
            const Icon = card.icon;
            return (
              <FadeRise key={card.index} delay={idx * 0.08}>
                <a
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    card.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="block rounded-xl border border-white/[0.09] hover:border-white/30 bg-[#0B0B0B] transition-colors duration-300 group overflow-hidden"
                >
                  <SpotlightSurface className="p-6 sm:p-7 flex flex-col justify-between gap-8">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[#8F8F8A]">
                        <span className="text-[#575753] tabular">{card.index}</span>
                        <span>/</span>
                        <Icon className="w-3.5 h-3.5" />
                        <span>{card.label}</span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#575753] group-hover:text-[#F4F4F2] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <div className="font-display text-base sm:text-lg text-[#F4F4F2] tracking-[-0.015em] truncate">
                      {card.value}
                    </div>
                  </SpotlightSurface>
                </a>
              </FadeRise>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;