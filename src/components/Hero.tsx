import React from "react";
import { siteConfig } from "@/config/site";
import { ZelligeStar } from "./ZelligeStar";
import { MessageSquare, ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-sand-100">
      {/* Background Decorative Pattern & Gradients */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none opacity-40">
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-terracotta/10 blur-3xl" />
        <div className="absolute top-20 right-10 w-80 h-80 rounded-full bg-zellige/10 blur-3xl" />
      </div>

      {/* Subtle Moroccan geometric background accent */}
      <div className="absolute top-20 right-8 md:right-24 opacity-10 pointer-events-none">
        <ZelligeStar size={240} className="text-terracotta animate-pulse-subtle" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          {/* Top Tag / Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-200 border border-sand-300/80 mb-6 shadow-sm">
            <ZelligeStar size={14} className="text-terracotta" />
            <span className="text-xs font-mono font-medium text-ink-muted uppercase tracking-wider">
              Développement Web & Mobile • Entreprises du Maroc
            </span>
          </div>

          {/* Main Title with Serif Italic Accent */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-bold text-ink tracking-tight leading-[1.15] mb-6">
            Développeur Web & Mobile sur-mesure pour les{" "}
            <span className="font-serif-italic font-normal text-terracotta underline decoration-gold/40 decoration-wavy underline-offset-8">
              entreprises locales
            </span>{" "}
            au Maroc.
          </h1>

          {/* Subtitle / Value Proposition */}
          <p className="text-lg sm:text-xl text-ink/80 leading-relaxed mb-8 font-sans font-normal max-w-2xl">
            J&apos;aide les entreprises (BTP, restaurants, cliniques, hôtels, commerces) à numériser leur activité avec des{" "}
            <strong className="font-semibold text-ink">sites vitrines ultra-rapides</strong> et des{" "}
            <strong className="font-semibold text-ink">applications mobiles Flutter & Firebase</strong> performantes pour attirer plus de clients et générer des devis.
          </p>

          {/* Target Sectors Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            <span className="text-xs font-mono text-ink-muted uppercase tracking-wider mr-2">
              Secteurs accompagnés :
            </span>
            {siteConfig.targetSectors.map((sector) => (
              <span
                key={sector.name}
                className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-ink/90 bg-sand-200/80 border border-sand-300 rounded-md shadow-2xs hover:border-terracotta/40 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                {sector.name}
              </span>
            ))}
          </div>

          {/* Action CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
            {/* Primary CTA */}
            <a
              href={`https://wa.me/${siteConfig.developer.whatsappNumber}?text=${siteConfig.whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-mono font-semibold tracking-wide text-white bg-terracotta hover:bg-terracotta-hover active:scale-[0.98] rounded-xl shadow-md hover:shadow-lg transition-all duration-200 group"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Discuter de votre projet</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Secondary CTA */}
            <a
              href="#realisations"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-mono font-semibold text-ink bg-sand-200/80 hover:bg-sand-300/80 border border-sand-300 active:scale-[0.98] rounded-xl shadow-2xs transition-all duration-200"
            >
              <span>Voir un exemple</span>
              <Sparkles className="w-4 h-4 text-gold" />
            </a>
          </div>

          {/* Trust Guarantees */}
          <div className="pt-6 border-t border-sand-300/70 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-zellige shrink-0" />
              <span className="text-xs font-mono text-ink/80">Code 100% propre & rapide</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-zellige shrink-0" />
              <span className="text-xs font-mono text-ink/80">Code unique iOS & Android</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ZelligeStar size={16} className="text-gold shrink-0" />
              <span className="text-xs font-mono text-ink/80">Support local réactif</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
