import React from "react";
import { siteConfig } from "@/config/site";
import { ZelligeStar } from "./ZelligeStar";
import {
  MessageSquare,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Globe,
  MapPin,
} from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-sand-100 bg-architectural-dots">
      {/* Subtle Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-terracotta/8 blur-3xl" />
        <div className="absolute top-32 right-0 w-[28rem] h-[28rem] rounded-full bg-zellige/8 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Positioning & CTA */}
          <div className="lg:col-span-7">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 border border-sand-300/90 mb-7 shadow-sm backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zellige opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-zellige" />
              </span>
              <span className="text-[11px] font-mono font-medium text-ink uppercase tracking-[0.14em]">
                Développeur Web & Mobile • Maroc
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-sans font-bold text-ink tracking-tight leading-[1.1] mb-6 text-balance">
              Des sites web & applications{" "}
              <span className="font-serif-italic font-normal text-terracotta">
                sur-mesure
              </span>{" "}
              qui élèvent votre entreprise.
            </h1>

            {/* Value Proposition */}
            <p className="text-base sm:text-lg text-ink/75 leading-relaxed mb-8 max-w-2xl">
              J&apos;accompagne les entreprises au Maroc — BTP, agences de voyages, hôtels,
              restaurants et cliniques — dans la création de{" "}
              <strong className="font-semibold text-ink">plateformes web rapides</strong> et
              d&apos;<strong className="font-semibold text-ink">applications mobiles Flutter</strong>{" "}
              conçues pour inspirer confiance et générer des clients.
            </p>

            {/* Target Sectors */}
            <div className="flex flex-wrap items-center gap-2 mb-9">
              {siteConfig.targetSectors.map((sector) => (
                <span
                  key={sector.name}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink/85 bg-white/80 border border-sand-300/90 rounded-lg shadow-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                  {sector.name}
                </span>
              ))}
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
              <a
                href={`https://wa.me/${siteConfig.developer.whatsappNumber}?text=${siteConfig.whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs sm:text-sm font-mono font-semibold tracking-wide text-white bg-terracotta hover:bg-terracotta-hover active:scale-[0.98] rounded-xl shadow-md hover:shadow-lg transition-all duration-200 group"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Discuter de votre projet</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#realisations"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-xs sm:text-sm font-mono font-semibold text-ink bg-white/85 hover:bg-sand-200 border border-sand-300 active:scale-[0.98] rounded-xl shadow-sm transition-all duration-200"
              >
                <span>Découvrir mes réalisations</span>
                <ArrowUpRight className="w-4 h-4 text-terracotta" />
              </a>
            </div>

            {/* Trust Guarantees */}
            <div className="pt-6 border-t border-sand-300/80 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-zellige shrink-0" />
                <span className="text-xs font-mono text-ink/80">Architecture moderne & rapide</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-zellige shrink-0" />
                <span className="text-xs font-mono text-ink/80">Qualité code & SEO local</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-terracotta shrink-0" />
                <span className="text-xs font-mono text-ink/80">Basé au Maroc • Suivi direct</span>
              </div>
            </div>
          </div>

          {/* Right Column: Executive Studio Card with Live Production Domains */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-ink text-sand-100 p-6 sm:p-8 shadow-2xl border border-stone-800 overflow-hidden">
              {/* Decorative Zellige Watermark */}
              <div className="absolute -right-12 -top-12 opacity-[0.07] pointer-events-none">
                <ZelligeStar size={220} className="text-gold" />
              </div>

              {/* Card Top Meta */}
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-stone-800 relative z-10">
                <div className="flex items-center gap-2.5">
                  <ZelligeStar size={16} className="text-gold" />
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-stone-300">
                    Portfolio Live
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zellige/20 border border-zellige/40 text-[10px] font-mono text-emerald-300 uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Disponible
                </span>
              </div>

              {/* Live Client Domains Preview */}
              <div className="space-y-3.5 mb-7 relative z-10">
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-stone-400 block">
                  Derniers projets en production
                </span>

                {siteConfig.projects.map((project) => (
                  <a
                    key={project.id}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-stone-900/90 hover:bg-stone-800/90 border border-stone-800 hover:border-terracotta/50 transition-all duration-200"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-sans font-bold text-white group-hover:text-gold transition-colors truncate">
                          {project.title}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-800 text-stone-300 border border-stone-700">
                          {project.year}
                        </span>
                      </div>
                      <p className="text-xs text-stone-400 truncate mb-1.5">
                        {project.subtitle}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-terracotta">
                        <Globe className="w-3 h-3 shrink-0" />
                        <span>{project.domain}</span>
                      </span>
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-stone-950 border border-stone-800 group-hover:bg-terracotta group-hover:border-terracotta text-stone-300 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </a>
                ))}
              </div>

              {/* Executive Metrics */}
              <div className="grid grid-cols-3 gap-3 pt-5 border-t border-stone-800 relative z-10">
                {siteConfig.heroMetrics.map((metric) => (
                  <div key={metric.label} className="text-left">
                    <div className="text-lg sm:text-xl font-mono font-bold text-white tracking-tight">
                      {metric.value}
                    </div>
                    <div className="text-[10px] font-mono text-stone-400 leading-snug mt-0.5">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
