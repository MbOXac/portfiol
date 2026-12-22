"use client";

import React, { useState, useEffect } from "react";
import { siteConfig, Project } from "@/config/site";
import { ZelligeStar } from "./ZelligeStar";
import {
  ExternalLink,
  Globe,
  Lock,
  X,
  Check,
  Eye,
  Building2,
  Compass,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="realisations"
      className="py-24 bg-stone-950 bg-dark-grid text-sand-100 relative overflow-hidden"
    >
      {/* Subtle Ambient Lighting */}
      <div className="absolute top-0 left-1/4 w-[28rem] h-[28rem] rounded-full bg-terracotta/12 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] rounded-full bg-zellige/12 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-stone-800 pb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-stone-900 border border-stone-800 mb-4">
              <ZelligeStar size={13} className="text-gold" />
              <span className="text-[11px] font-mono font-medium text-gold uppercase tracking-[0.16em]">
                Réalisations en Production
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight leading-tight">
              Projets livrés &{" "}
              <span className="font-serif-italic font-normal text-terracotta">
                plateformes en ligne
              </span>
            </h2>
          </div>
          <p className="text-sm text-stone-400 max-w-md leading-relaxed">
            Des sites web déployés sur leurs domaines officiels, conçus pour la performance, la
            crédibilité et l&apos;acquisition de clients réels.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {siteConfig.projects.map((project) => {
            const isZellige = project.accentColor === "zellige";

            return (
              <article
                key={project.id}
                className="group dark-glass-card rounded-3xl overflow-hidden flex flex-col justify-between hover:border-terracotta/50 transition-all duration-300 hover:-translate-y-1 shadow-2xl"
              >
                {/* Browser Frame + Visual Showcase Banner */}
                <div className="border-b border-stone-800">
                  {/* Mock Browser Top Bar */}
                  <div className="px-5 py-3 bg-stone-900/95 border-b border-stone-800/90 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-stone-700" />
                      <span className="w-2.5 h-2.5 rounded-full bg-stone-700" />
                      <span className="w-2.5 h-2.5 rounded-full bg-stone-700" />
                    </div>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-stone-950 border border-stone-800 hover:border-stone-700 text-[11px] font-mono text-stone-300 hover:text-white transition-colors truncate max-w-[240px] sm:max-w-xs"
                    >
                      <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span className="truncate">{project.domain}</span>
                    </a>

                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-400 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live
                    </span>
                  </div>

                  {/* Visual Banner */}
                  <div
                    className={`h-56 bg-gradient-to-br ${project.imageBg} p-7 flex flex-col justify-between relative overflow-hidden`}
                  >
                    {/* Geometric Zellige Watermark */}
                    <div className="absolute -right-10 -bottom-10 opacity-[0.12] pointer-events-none group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                      <ZelligeStar size={200} className="text-white" />
                    </div>

                    <div className="flex items-center justify-between gap-3 relative z-10">
                      <span className="inline-flex items-center gap-2 px-3 py-1 text-[11px] font-mono font-medium text-white bg-black/45 backdrop-blur-md border border-white/15 rounded-full">
                        {isZellige ? (
                          <Compass className="w-3.5 h-3.5 text-emerald-300" />
                        ) : (
                          <Building2 className="w-3.5 h-3.5 text-amber-300" />
                        )}
                        <span>{project.badge}</span>
                      </span>

                      <span className="text-[11px] font-mono text-stone-300/90 uppercase tracking-[0.14em]">
                        {project.year}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-gold block mb-1.5">
                        {project.category}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-sans font-bold text-white tracking-tight group-hover:text-gold transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-300 mt-1">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-sm text-stone-300 leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 gap-3.5 mb-6">
                      {project.stats.map((stat, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-stone-900/90 border border-stone-800/90"
                        >
                          <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block mb-1">
                            {stat.label}
                          </span>
                          <span className="text-sm sm:text-base font-mono font-bold text-white">
                            {stat.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 mb-6 pt-5 border-t border-stone-800/90">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-[11px] font-mono text-stone-300 bg-stone-900 border border-stone-800 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono font-semibold text-white bg-terracotta hover:bg-terracotta-hover rounded-xl shadow-md transition-all duration-200 group/link"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>{project.linkText}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono font-semibold text-stone-200 hover:text-white bg-stone-900 hover:bg-stone-800 border border-stone-800 hover:border-stone-700 rounded-xl transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5 text-gold" />
                        <span>Étude de cas</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Dynamic Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-stone-900 border border-stone-800 text-stone-100 rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Fermer les détails du projet"
              className="absolute top-5 right-5 p-2 text-stone-400 hover:text-white rounded-xl bg-stone-800/80 hover:bg-stone-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2.5 mb-4 pr-10">
              <ZelligeStar size={16} className="text-gold" />
              <span className="text-[11px] font-mono text-gold uppercase tracking-[0.16em]">
                Étude de cas • {selectedProject.year}
              </span>
              <span className="text-stone-600">•</span>
              <span className="text-[11px] font-mono text-emerald-400">
                {selectedProject.domain}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-bold text-white mb-1"
            >
              {selectedProject.title}
            </h3>
            <p className="text-xs font-mono text-terracotta mb-5">
              {selectedProject.client} — {selectedProject.category}
            </p>

            <p className="text-sm text-stone-300 leading-relaxed mb-5">
              {selectedProject.fullDescription}
            </p>

            {/* Challenge Block */}
            <div className="p-4 rounded-2xl bg-stone-950/90 border border-stone-800 mb-5">
              <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-gold mb-1.5">
                Enjeu & Objectif
              </h4>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {selectedProject.challenge}
              </p>
            </div>

            {/* Dynamic Features List */}
            <div className="space-y-3 mb-7 p-4 rounded-2xl bg-stone-950/90 border border-stone-800">
              <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-stone-400">
                Points clés & Livrables :
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-200 font-medium">
                {selectedProject.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-4 text-xs font-mono font-semibold text-white bg-terracotta hover:bg-terracotta-hover rounded-xl shadow transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Ouvrir {selectedProject.domain}</span>
              </a>
              <a
                href={`https://wa.me/${siteConfig.developer.whatsappNumber}?text=${encodeURIComponent(
                  `Bonjour Mohammed, j'ai vu votre réalisation ${selectedProject.title} (${selectedProject.domain}) et j'aimerais un projet similaire.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-4 text-xs font-mono font-semibold text-stone-200 bg-stone-800 hover:bg-stone-700 border border-stone-700 rounded-xl transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-gold" />
                <span>Un projet similaire ?</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
