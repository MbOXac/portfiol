import React from "react";
import { siteConfig } from "@/config/site";
import { ZelligeStar } from "./ZelligeStar";
import { Globe, Smartphone, ShieldCheck, CheckCircle2, ArrowRight, Layers } from "lucide-react";

export const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Globe":
        return <Globe className="w-6 h-6 text-terracotta" />;
      case "Smartphone":
        return <Smartphone className="w-6 h-6 text-zellige" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-gold" />;
      default:
        return <Layers className="w-6 h-6 text-terracotta" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-sand-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-sand-300 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sand-200 border border-sand-300 mb-3">
              <ZelligeStar size={14} className="text-terracotta" />
              <span className="text-xs font-mono font-medium text-ink-muted uppercase tracking-wider">
                Services & Offres Sur-Mesure
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-ink tracking-tight">
              Des solutions digitales conçues pour{" "}
              <span className="font-serif-italic font-normal text-terracotta">générer des clients</span>
            </h2>
          </div>
          <p className="text-sm font-mono text-ink-muted max-w-md">
            Pas de fonctionnalités inutiles. Un développement axé sur la performance, l&apos;expérience utilisateur et les conversions locales au Maroc.
          </p>
        </div>

        {/* Services Grid (3 numbered blocks) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {siteConfig.services.map((service) => (
            <div
              key={service.number}
              className="group relative glass-card rounded-2xl p-8 flex flex-col justify-between hover:shadow-xl hover:border-terracotta/40 transition-all duration-300 hover:-translate-y-1 bg-white/70"
            >
              <div>
                {/* Top Bar: Number & Icon */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-sand-200">
                  <span className="text-3xl font-mono font-bold text-terracotta group-hover:scale-110 transition-transform">
                    {service.number}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-sand-100 border border-sand-300 flex items-center justify-center shadow-2xs group-hover:bg-sand-200 transition-colors">
                    {getIcon(service.icon)}
                  </div>
                </div>

                {/* Subtitle & Title */}
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zellige mb-1 block">
                  {service.subtitle}
                </span>
                <h3 className="text-xl font-sans font-bold text-ink mb-4 group-hover:text-terracotta transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-ink/80 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Highlights List */}
                <ul className="space-y-2.5 mb-8">
                  {service.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-ink/90 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-zellige shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {/* Tech Tags */}
                <div className="pt-4 border-t border-sand-200/80 mb-6 flex flex-wrap gap-1.5">
                  {service.techs.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] font-mono font-medium text-ink-muted bg-sand-100 border border-sand-300/80 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Service CTA Link */}
                <a
                  href={`https://wa.me/${siteConfig.developer.whatsappNumber}?text=${encodeURIComponent(
                    `Bonjour, je suis intéressé par votre service "${service.title}". Pouvons-nous échanger ?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-mono font-semibold text-terracotta bg-terracotta/10 hover:bg-terracotta hover:text-white rounded-xl transition-all duration-200"
                >
                  <span>Demander un devis pour ce service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
