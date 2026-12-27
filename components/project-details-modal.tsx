"use client";

import React from "react";
import { X, Github, ExternalLink, Calendar, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/types/project";
import { ProjectVisual } from "@/components/project-visuals";

interface ProjectDetailsModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectDetailsModal({ project, isOpen, onClose }: ProjectDetailsModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl rounded-xl border border-white/[0.12] bg-[#0B0B0B] p-6 sm:p-8 shadow-2xl overflow-hidden my-8"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute right-5 top-5 z-20 p-2 rounded-full text-[#8F8F8A] hover:text-[#F4F4F2] bg-[#060606]/80 hover:bg-[#141414] border border-white/[0.1] transition-colors"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Code-rendered Project Visual (replaces AI PNG / static SVG) */}
            <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden mb-6 border border-white/[0.09] bg-[#090909]">
              <ProjectVisual slug={project.id || project.name} title={project.name} mode="showcase" />
            </div>

            {/* Project Content */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-semibold text-[#F4F4F2] tracking-[-0.02em]">
                    {project.name}
                  </h2>
                  {project.year && (
                    <div className="flex items-center font-mono text-xs text-[#8F8F8A]">
                      <Calendar className="h-3.5 w-3.5 mr-1.5 text-[#575753]" />
                      <span className="tabular">{project.year}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  {project.gitURL && (
                    <a
                      href={project.gitURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full border border-white/[0.14] hover:border-white/40 font-mono text-[11px] uppercase tracking-[0.08em] text-[#C7C7C2] hover:text-[#F4F4F2] transition-colors flex items-center gap-1.5"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.liveURL && project.liveURL !== project.gitURL && (
                    <a
                      href={project.liveURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full bg-[#F4F4F2] hover:bg-white font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#060606] transition-colors flex items-center gap-1.5"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>

              <p className="text-sm text-[#C7C7C2] leading-relaxed">
                {project.description}
              </p>

              {project.technologies && project.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full font-mono text-[11px] border border-white/[0.09] text-[#8F8F8A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {project.features && project.features.length > 0 && (
                <div className="space-y-2.5 pt-2 border-t border-white/[0.08]">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#575753]">
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {project.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="text-xs sm:text-sm text-[#C7C7C2] flex items-start gap-2.5"
                      >
                        <span className="font-mono text-[10px] text-[#575753] mt-0.5 tabular">
                          0{idx + 1}
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.liveURL && (
                <div className="pt-2 flex justify-end">
                  <a
                    href={project.liveURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link font-mono text-[11px] uppercase tracking-[0.12em] text-[#F4F4F2] gap-1"
                  >
                    <span>Open Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default ProjectDetailsModal;