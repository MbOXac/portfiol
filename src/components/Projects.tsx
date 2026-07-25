"use client";

import React, { useState } from "react";
import { siteConfig, Project } from "@/config/site";
import { ZelligeStar } from "./ZelligeStar";
import { ExternalLink, Smartphone, Globe, Sparkles, X, Check, Eye } from "lucide-react";

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="realisations" className="py-24 bg-stone-950 text-sand-100 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-terracotta/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-zellige/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-stone-800 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-900 border border-stone-800 mb-3">
              <ZelligeStar size={14} className="text-gold" />
              <span className="text-xs font-mono font-medium text-gold uppercase tracking-wider">
                Réalisations Client & Portfolio
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
              Projets récents &{" "}
              <span className="font-serif-italic font-normal text-terracotta">applications concrètes</span>
            </h2>
          </div>
          <p className="text-sm font-mono text-stone-400 max-w-md">
            Des produits en production, testés et optimisés pour offrir des résultats tangibles à nos clients au Maroc.
          </p>
        </div>

        {/* 2 Featured Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {siteConfig.projects.map((project) => (
            <div
              key={project.id}
              className="group dark-glass-card rounded-2xl overflow-hidden flex flex-col justify-between hover:border-terracotta/50 transition-all duration-300 hover:-translate-y-1 shadow-2xl"
            >
              {/* Project Card Header Visual Banner */}
              <div className={`h-52 bg-gradient-to-br ${project.imageBg} p-6 flex flex-col justify-between relative overflow-hidden border-b border-stone-800`}>
                {/* Decorative Zellige watermark pattern */}
                <div className="absolute -right-8 -bottom-8 opacity-15 pointer-events-none group-hover:scale-110 transition-transform duration-500">
                  <ZelligeStar size={180} className="text-white" />
                </div>

                <div className="flex items-center justify-between relative z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-medium text-white bg-black/40 backdrop-blur-md border border-white/10 rounded-full">
                    {project.id === "tankech" ? (
                      <Globe className="w-3.5 h-3.5 text-terracotta" />
                    ) : (
                      <Smartphone className="w-3.5 h-3.5 text-zellige-light" />
                    )}
                    {project.badge}
                  </span>

                  <span className="text-xs font-mono text-stone-400 uppercase tracking-widest">
                    {project.category}
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-sans font-bold text-white tracking-tight group-hover:text-gold transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Project Body */}
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm text-stone-300 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Key Stats if available */}
                  {project.stats && (
                    <div className="grid grid-cols-2 gap-4 mb-6 p-4 rounded-xl bg-stone-900/90 border border-stone-800">
                      {project.stats.map((stat, idx) => (
                        <div key={idx}>
                          <span className="text-[10px] font-mono text-stone-400 uppercase block">
                            {stat.label}
                          </span>
                          <span className="text-base font-mono font-bold text-white">
                            {stat.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-6 pt-4 border-t border-stone-800">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-mono text-stone-300 bg-stone-900 border border-stone-800 rounded-md"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions / Links */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    {project.link?.startsWith("http") && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono font-semibold text-white bg-terracotta hover:bg-terracotta-hover rounded-xl shadow transition-colors"
                      >
                        <span>{project.linkText || "Visiter le projet"}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono font-semibold text-stone-300 hover:text-white bg-stone-900 hover:bg-stone-800 border border-stone-800 rounded-xl transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Détails & Fiche</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal for App Touristique / Custom Previews */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-stone-900 border border-stone-800 text-stone-100 rounded-2xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white rounded-lg bg-stone-800/80 hover:bg-stone-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <ZelligeStar size={20} className="text-gold" />
              <span className="text-xs font-mono text-gold uppercase tracking-widest">
                Détails de l&apos;application
              </span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">
              {selectedProject.title}
            </h3>
            <p className="text-xs font-mono text-terracotta mb-6">
              {selectedProject.category}
            </p>

            <p className="text-sm text-stone-300 leading-relaxed mb-6">
              {selectedProject.fullDescription || selectedProject.description}
            </p>

            <div className="space-y-3 mb-8 p-4 rounded-xl bg-stone-950 border border-stone-800">
              <h4 className="text-xs font-mono font-semibold uppercase text-stone-400">
                Fonctionnalités intégrées :
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-200 font-medium">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-zellige-light" />
                  <span>Interface Flutter Android & iOS</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-zellige-light" />
                  <span>Base de données Firebase en temps réel</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-zellige-light" />
                  <span>Assistant Touristique Gemini AI</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-zellige-light" />
                  <span>Géolocalisation & Carte interactive</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {selectedProject.link?.startsWith("http") && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-mono font-semibold text-white bg-terracotta hover:bg-terracotta-hover rounded-xl shadow"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Ouvrir l&apos;application en direct</span>
                </a>
              )}
              <a
                href={`https://wa.me/${siteConfig.developer.whatsappNumber}?text=${encodeURIComponent(
                  `Bonjour, je souhaite échanger à propos de votre projet "${selectedProject.title}".`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-mono font-semibold text-stone-200 bg-stone-800 hover:bg-stone-700 border border-stone-700 rounded-xl shadow"
              >
                <Sparkles className="w-4 h-4 text-gold" />
                <span>Discuter du projet</span>
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="py-3 px-4 text-xs font-mono text-stone-400 hover:text-white bg-stone-900 rounded-xl"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
