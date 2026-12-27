"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { featuredProjects } from "@/lib/projects";
import { ProjectVisual } from "@/components/project-visuals";
import {
  FadeRise,
  ScrambleText,
  SectionHeader,
  SpotlightSurface,
} from "@/components/motion/primitives";

export const ProjectsSection: React.FC = () => {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 px-6 lg:px-10 max-w-7xl mx-auto relative"
    >
      {/* Anchor for #work links */}
      <div id="work" className="absolute -top-24" />

      <div className="space-y-14 sm:space-y-16">
        <SectionHeader
          index="01"
          label="Selected Work"
          title="Engineered Projects"
          description="Production apps, REST APIs, and applied AI tooling — illustrated with live code-rendered monochrome interfaces instead of static screenshots."
          aside={
            <span className="font-mono text-[11px] text-[#575753] tabular">
              ({String(featuredProjects.length).padStart(2, "0")})
            </span>
          }
        />

        {/* Editorial 2-Column Showcase with Sibling-Dimming Focus */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featuredProjects.map((project, idx) => {
            const projectUrl = `/projects/${project.slug}`;
            const num = String(idx + 1).padStart(2, "0");
            const isDimmed = hoveredSlug !== null && hoveredSlug !== project.slug;

            return (
              <FadeRise
                key={project.slug}
                delay={idx * 0.08}
                className={`transition-opacity duration-500 ${
                  isDimmed ? "md:opacity-45" : "opacity-100"
                }`}
              >
                <article
                  onMouseEnter={() => setHoveredSlug(project.slug)}
                  onMouseLeave={() => setHoveredSlug(null)}
                  className="h-full rounded-xl border border-white/[0.09] hover:border-white/[0.28] bg-[#0B0B0B] overflow-hidden flex flex-col justify-between transition-colors duration-300 group"
                >
                  <SpotlightSurface className="flex-1 flex flex-col justify-between">
                    <div>
                      {/* Live Code-Rendered Visual Viewport */}
                      <Link
                        href={projectUrl}
                        aria-label={`View ${project.name} case study`}
                        className="block relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#080808]"
                      >
                        <div
                          className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03]"
                          style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                        >
                          <ProjectVisual
                            slug={project.slug}
                            title={project.name}
                            mode="card"
                          />
                        </div>
                      </Link>

                      {/* Card Typography */}
                      <div className="p-6 sm:p-7 space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[#575753]">
                              <span className="text-[#F4F4F2] tabular">{num}</span>
                              <span>/</span>
                              <span className="tabular">{project.year}</span>
                            </div>
                            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F4F2] tracking-[-0.02em] leading-tight">
                              <Link
                                href={projectUrl}
                                className="editorial-link"
                              >
                                {project.name}
                              </Link>
                            </h3>
                          </div>

                          <Link
                            href={projectUrl}
                            aria-label={`Open ${project.name}`}
                            className="shrink-0 w-9 h-9 rounded-full border border-white/[0.1] group-hover:border-white/40 group-hover:bg-[#F4F4F2] group-hover:text-[#060606] text-[#8F8F8A] flex items-center justify-center transition-all duration-300"
                          >
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
                          </Link>
                        </div>

                        <p className="text-sm text-[#8F8F8A] leading-relaxed">
                          {project.description}
                        </p>

                        {/* Tech Stack Monospace Line */}
                        <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-1 font-mono text-[11px] text-[#575753]">
                          {project.technologies.map((tech, tIdx) => (
                            <span
                              key={tIdx}
                              className="group-hover:text-[#C7C7C2] transition-colors duration-300"
                            >
                              {tech}
                              {tIdx < project.technologies.length - 1 && (
                                <span className="ml-3 text-white/15">·</span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer Action Strip */}
                    <div className="px-6 sm:px-7 py-4 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono uppercase tracking-[0.1em]">
                      <Link
                        href={projectUrl}
                        className="text-[#C7C7C2] hover:text-[#F4F4F2] transition-colors flex items-center gap-1.5"
                      >
                        <ScrambleText text="Case Study" />
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>

                      <div className="flex items-center gap-4">
                        {project.gitURL && (
                          <a
                            href={project.gitURL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#8F8F8A] hover:text-[#F4F4F2] flex items-center gap-1.5 transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>Code</span>
                          </a>
                        )}
                        {project.liveURL && project.liveURL !== project.gitURL && (
                          <a
                            href={project.liveURL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#F4F4F2] hover:opacity-75 flex items-center gap-1.5 transition-opacity"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightSurface>
                </article>
              </FadeRise>
            );
          })}
        </div>

        {/* Archive Note */}
        <FadeRise className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F8F8A]">
          <span>Curated archive of shipped software &amp; systems prototypes</span>
          <a
            href="https://github.com/SAIKUMAR039?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-[#F4F4F2] gap-2"
          >
            <Github className="w-3.5 h-3.5" />
            <span>All 60+ Repositories on GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </FadeRise>
      </div>
    </section>
  );
};

export default ProjectsSection;