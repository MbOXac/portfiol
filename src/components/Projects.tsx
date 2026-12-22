"use client";

import React, { useState } from "react";
import {
  siteConfig,
  Project,
  ProjectCategory,
  ProjectVisualType,
} from "@/config/site";
import { ExternalLink, Globe, X } from "lucide-react";

interface ProjectsProps {
  selectedProject: Project | null;
  onSelectProject: (project: Project | null) => void;
}

const filters: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "ai", label: "AI & Automation" },
  { id: "systems", label: "Systems/API" },
  { id: "ui", label: "Creative UI" },
];

function ProjectSvgArt({ type }: { type: ProjectVisualType }) {
  switch (type) {
    case "tankech":
      return (
        <svg className="w-full h-full opacity-45" viewBox="0 0 400 200" fill="none">
          <polygon
            points="200,30 270,70 270,130 200,170 130,130 130,70"
            stroke="var(--accent)"
            strokeWidth="2"
            fill="var(--accent)"
            fillOpacity="0.1"
          />
          <path
            d="M130 70 L200 105 L270 70 M200 105 V170"
            stroke="var(--accent)"
            strokeWidth="2"
          />
          <circle cx="200" cy="30" r="4" fill="var(--accent)" />
          <circle cx="270" cy="130" r="4" fill="var(--accent)" />
          <circle cx="130" cy="130" r="4" fill="var(--accent)" />
        </svg>
      );
    case "zakitours":
      return (
        <svg className="w-full h-full opacity-45" viewBox="0 0 400 200" fill="none">
          <path
            d="M20 155 Q110 85 200 135 T380 110 L380 190 L20 190 Z"
            fill="var(--accent)"
            fillOpacity="0.12"
            stroke="var(--accent)"
            strokeWidth="2"
          />
          <circle
            cx="290"
            cy="58"
            r="22"
            stroke="var(--accent)"
            strokeWidth="2"
            fill="var(--accent)"
            fillOpacity="0.15"
          />
          <path
            d="M60 165 Q150 115 240 155 T380 140"
            stroke="white"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "pulseflow":
      return (
        <svg className="w-full h-full opacity-40" viewBox="0 0 400 200" fill="none">
          <circle cx="90" cy="100" r="24" stroke="var(--accent)" strokeWidth="2" />
          <circle cx="200" cy="60" r="20" stroke="var(--accent)" strokeWidth="2" />
          <circle
            cx="200"
            cy="140"
            r="20"
            stroke="white"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <circle cx="310" cy="100" r="26" stroke="var(--accent)" strokeWidth="2" />
          <path
            d="M114 95 L180 65 M114 105 L180 135 M220 65 L284 95 M220 135 L284 105"
            stroke="var(--accent)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>
      );
    case "kinetik":
      return (
        <svg className="w-full h-full opacity-40" viewBox="0 0 400 200" fill="none">
          <path
            d="M40 150 L100 120 L160 135 L230 70 L300 90 L360 40"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M40 150 L100 120 L160 135 L230 70 L300 90 L360 40 L360 180 L40 180 Z"
            fill="var(--accent)"
            fillOpacity="0.1"
          />
        </svg>
      );
    case "sentinel":
      return (
        <svg className="w-full h-full opacity-40" viewBox="0 0 400 200" fill="none">
          <rect
            x="60"
            y="50"
            width="280"
            height="100"
            rx="12"
            stroke="var(--accent)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <rect
            x="150"
            y="75"
            width="100"
            height="50"
            rx="8"
            fill="var(--accent)"
            fillOpacity="0.15"
            stroke="var(--accent)"
            strokeWidth="2"
          />
          <path d="M20 100 H150 M250 100 H380" stroke="var(--accent)" strokeWidth="2" />
        </svg>
      );
    case "obsidian":
      return (
        <svg className="w-full h-full opacity-40" viewBox="0 0 400 200" fill="none">
          <rect
            x="70"
            y="45"
            width="120"
            height="110"
            rx="14"
            stroke="var(--accent)"
            strokeWidth="2"
          />
          <rect
            x="210"
            y="45"
            width="120"
            height="48"
            rx="10"
            stroke="white"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />
          <rect
            x="210"
            y="107"
            width="120"
            height="48"
            rx="10"
            fill="var(--accent)"
            fillOpacity="0.15"
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "documind":
      return (
        <svg className="w-full h-full opacity-40" viewBox="0 0 400 200" fill="none">
          <path
            d="M120 60 H280 M120 90 H240 M120 120 H260 M120 150 H200"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="95" cy="60" r="5" fill="var(--accent)" />
          <circle cx="95" cy="90" r="5" fill="var(--accent)" />
          <circle cx="95" cy="120" r="5" fill="white" fillOpacity="0.5" />
        </svg>
      );
    case "syncboard":
      return (
        <svg className="w-full h-full opacity-40" viewBox="0 0 400 200" fill="none">
          <rect
            x="65"
            y="45"
            width="80"
            height="110"
            rx="8"
            stroke="white"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />
          <rect
            x="160"
            y="45"
            width="80"
            height="110"
            rx="8"
            stroke="var(--accent)"
            strokeWidth="2"
          />
          <rect
            x="255"
            y="45"
            width="80"
            height="110"
            rx="8"
            stroke="white"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />
          <rect
            x="170"
            y="65"
            width="60"
            height="24"
            rx="4"
            fill="var(--accent)"
            fillOpacity="0.3"
          />
        </svg>
      );
  }
}

export const Projects: React.FC<ProjectsProps> = ({
  selectedProject,
  onSelectProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const filteredProjects =
    activeFilter === "all"
      ? siteConfig.projects
      : siteConfig.projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <section
        id="work"
        className="py-20 px-4 sm:px-6 max-w-6xl mx-auto w-full reveal"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="font-mono text-xs text-accent uppercase tracking-widest">
              {"// 02. Selected Work"}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
              Featured Projects
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`filter-btn px-4 py-1.5 rounded-full text-xs font-mono border border-white/10 text-zinc-300 transition-all hover:border-white/30 ${
                    isActive ? "active" : ""
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              className="glass-card rounded-2xl overflow-hidden cursor-pointer group flex flex-col justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <div>
                {/* Abstract SVG Preview Banner */}
                <div
                  className={`h-44 w-full bg-gradient-to-br ${project.visualGradient} relative overflow-hidden border-b border-white/5 flex items-center justify-center`}
                >
                  <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                    <ProjectSvgArt type={project.visualType} />
                  </div>
                  <span className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/60 border border-white/10 text-zinc-300 backdrop-blur-md">
                    {project.categoryLabel}
                  </span>
                  <span className="absolute top-3 right-3 text-[10px] font-mono text-zinc-400 bg-black/40 px-2 py-0.5 rounded">
                    {project.year}
                  </span>
                  {project.domain && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-black/70 border border-accent-subtle text-accent hover:bg-accent hover:text-[#070709] backdrop-blur-md transition-colors"
                    >
                      <Globe className="w-3 h-3" />
                      <span>{project.domain}</span>
                    </a>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6">
                  <h3 className="font-display font-bold text-xl text-white group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-zinc-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-mono text-accent opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                  View →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => onSelectProject(null)}
        >
          <div
            className="glass-card rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/15 shadow-2xl relative animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onSelectProject(null)}
              aria-label="Close Modal"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-white/10 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div
              className={`h-52 sm:h-60 w-full relative overflow-hidden border-b border-white/10 bg-gradient-to-br ${selectedProject.visualGradient} flex items-center justify-center`}
            >
              <ProjectSvgArt type={selectedProject.visualType} />
              {selectedProject.domain && (
                <span className="absolute bottom-4 left-6 inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-black/70 border border-accent-subtle text-accent backdrop-blur-md">
                  <Globe className="w-3.5 h-3.5" />
                  <span>{selectedProject.domain}</span>
                </span>
              )}
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <span className="text-xs font-mono text-accent uppercase tracking-widest">
                    {selectedProject.categoryLabel}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    {selectedProject.year}
                  </span>
                </div>
                <h3
                  id="modal-project-title"
                  className="font-display font-bold text-2xl sm:text-3xl text-white mt-2"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-black/40 border border-white/5">
                  <div className="text-xs font-mono text-zinc-500 uppercase mb-1">
                    The Problem
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {selectedProject.problem}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/5">
                  <div className="text-xs font-mono text-zinc-500 uppercase mb-1">
                    Architecture &amp; Solution
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div>
                <div className="text-xs font-mono text-zinc-500 uppercase mb-2">
                  Key Metrics
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="text-xs font-mono px-3 py-1 rounded-full bg-accent-soft border border-accent-subtle text-accent"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-mono text-zinc-500 uppercase mb-2">
                  Tech Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {selectedProject.demoUrl ? (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-[#070709] font-semibold text-sm hover:opacity-90 transition-all shadow-accent"
                  >
                    <span>
                      {selectedProject.domain
                        ? `Visit ${selectedProject.domain}`
                        : "Live Demo"}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <a
                    href="#contact"
                    onClick={() => onSelectProject(null)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-[#070709] font-semibold text-sm hover:opacity-90 transition-all shadow-accent"
                  >
                    <span>Discuss Architecture →</span>
                  </a>
                )}

                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-sm transition-all"
                  >
                    Source Code
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
