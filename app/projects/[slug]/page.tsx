import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  featuredProjects,
  getProjectBySlug,
} from "@/lib/projects";
import { ArrowLeft, ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProjectVisual } from "@/components/project-visuals";
import { ScrollProgressLine } from "@/components/motion/primitives";

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return featuredProjects.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const siteUrl = "https://saikumarthota.site";
  const projectUrl = `${siteUrl}/projects/${project.slug}`;

  return {
    title: project.name,
    description: project.description,
    alternates: {
      canonical: projectUrl,
    },
    openGraph: {
      title: `${project.name} | Sai Kumar Thota`,
      description: project.description,
      url: projectUrl,
      siteName: "Sai Kumar Thota",
      type: "article",
      images: [
        {
          url: "/assets/developer-avatar.svg",
          alt: project.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Sai Kumar Thota`,
      description: project.description,
      images: ["/assets/developer-avatar.svg"],
    },
  };
}

export default function ProjectPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const siteUrl = "https://saikumarthota.site";
  const projectUrl = `${siteUrl}/projects/${project.slug}`;
  const projectIndex = featuredProjects.findIndex((p) => p.slug === project.slug);
  const nextProject = featuredProjects[(projectIndex + 1) % featuredProjects.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.description,
    applicationCategory: "WebApplication",
    operatingSystem: "Web",
    author: {
      "@type": "Person",
      name: "Sai Kumar Thota",
      url: siteUrl,
    },
    url: projectUrl,
    dateCreated: project.year,
    keywords: project.technologies.join(", "),
  };

  return (
    <main className="min-h-screen bg-[#060606] text-[#F4F4F2] antialiased selection:bg-[#F4F4F2] selection:text-[#060606]">
      <ScrollProgressLine />
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="pt-12 sm:pt-16 pb-24 px-6 lg:px-10 max-w-6xl mx-auto space-y-14">
        {/* Top Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F8F8A] hover:text-[#F4F4F2] transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Selected Work</span>
          </Link>
          <span className="font-mono text-[11px] text-[#575753] tabular">
            CASE {String(projectIndex + 1).padStart(2, "0")} / {project.year}
          </span>
        </div>

        {/* Header Block */}
        <header className="space-y-7">
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8F8F8A]">
              Software Case Study
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#F4F4F2] tracking-[-0.04em] leading-[0.98]">
              {project.name}
            </h1>
            <p className="text-base sm:text-xl text-[#8F8F8A] leading-relaxed max-w-3xl">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveURL && (
              <a
                href={project.liveURL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#F4F4F2] hover:bg-white text-[#060606] font-mono text-xs uppercase tracking-[0.1em] font-semibold rounded-full transition-colors flex items-center gap-2"
              >
                <span>Live Application</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.gitURL && (
              <a
                href={project.gitURL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full border border-white/[0.16] hover:border-white/45 text-[#F4F4F2] font-mono text-xs uppercase tracking-[0.1em] transition-colors flex items-center gap-2"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Repo</span>
              </a>
            )}
          </div>
        </header>

        {/* Live Code-Rendered Showcase Visual (replaces static AI PNGs) */}
        <div className="rounded-xl border border-white/[0.1] overflow-hidden bg-[#090909]">
          <div className="aspect-[16/9] min-h-[260px] w-full">
            <ProjectVisual
              slug={project.slug}
              title={project.name}
              mode="showcase"
            />
          </div>
        </div>

        {/* 2-Column Technical Deep Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-12">
            {project.problemStatement && (
              <section className="space-y-3 border-t border-white/[0.08] pt-6">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8F8F8A]">
                  01 — The Problem
                </h2>
                <p className="text-base text-[#C7C7C2] leading-relaxed">
                  {project.problemStatement}
                </p>
              </section>
            )}

            {project.solution && (
              <section className="space-y-3 border-t border-white/[0.08] pt-6">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8F8F8A]">
                  02 — Engineering Solution
                </h2>
                <p className="text-base text-[#C7C7C2] leading-relaxed">
                  {project.solution}
                </p>
              </section>
            )}

            {project.features && project.features.length > 0 && (
              <section className="space-y-4 border-t border-white/[0.08] pt-6">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8F8F8A]">
                  03 — Key Capabilities
                </h2>
                <ul className="space-y-3">
                  {project.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-[#C7C7C2] leading-relaxed"
                    >
                      <span className="font-mono text-[10px] text-[#575753] mt-1 tabular">
                        0{idx + 1}
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            {project.architecture && (
              <div className="p-6 sm:p-7 rounded-xl border border-white/[0.09] bg-[#0B0B0B] space-y-4">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F4F4F2]">
                  Technical Architecture
                </h3>
                <p className="text-xs sm:text-[13px] text-[#C7C7C2] leading-relaxed">
                  {project.architecture.overview}
                </p>
                <div className="space-y-2.5 pt-3 border-t border-white/[0.07]">
                  {project.architecture.details.map((detail, idx) => (
                    <div
                      key={idx}
                      className="text-xs text-[#8F8F8A] flex items-start gap-2.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#F4F4F2]/60 shrink-0 mt-1.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="p-6 sm:p-7 rounded-xl border border-white/[0.09] bg-[#0B0B0B] space-y-4">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F4F4F2]">
                Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full font-mono text-[11px] border border-white/[0.1] text-[#C7C7C2]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-xl border border-white/[0.09] bg-[#0B0B0B] space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                <span className="text-[#575753] uppercase tracking-[0.14em]">Author</span>
                <span className="text-[#F4F4F2]">Sai Kumar Thota</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                <span className="text-[#575753] uppercase tracking-[0.14em]">Scope</span>
                <span className="text-[#F4F4F2]">Full-Stack &amp; Design</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#575753] uppercase tracking-[0.14em]">Year</span>
                <span className="text-[#F4F4F2] tabular">{project.year}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Next Project Transition Strip */}
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group block border-t border-b border-white/[0.1] py-10 hover:bg-white/[0.02] transition-colors px-2 -mx-2"
        >
          <div className="flex items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#575753]">
                Next Case Study
              </span>
              <h3 className="font-display text-2xl sm:text-4xl font-semibold text-[#F4F4F2] tracking-[-0.03em] group-hover:translate-x-2 transition-transform duration-300">
                {nextProject.name}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-full border border-white/[0.16] group-hover:bg-[#F4F4F2] group-hover:text-[#060606] flex items-center justify-center transition-all duration-300 shrink-0">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
        </Link>
      </article>

      <Footer />
    </main>
  );
}
