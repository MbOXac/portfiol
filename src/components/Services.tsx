import React from "react";
import { siteConfig } from "@/config/site";
import { ZelligeStar } from "./ZelligeStar";
import { Globe, Smartphone, ShieldCheck, CheckCircle2, ArrowRight, Layers } from "lucide-react";

export const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Globe":
        return <Globe className="w-5 h-5 text-terracotta" />;
      case "Smartphone":
        return <Smartphone className="w-5 h-5 text-zellige" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5 text-gold-dark" />;
      default:
        return <Layers className="w-5 h-5 text-terracotta" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-sand-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-sand-300/90 pb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sand-200 border border-sand-300 mb-4">
              <ZelligeStar size={13} className="text-terracotta" />
              <span className="text-[11px] font-mono font-medium text-ink-muted uppercase tracking-[0.14em]">
                Services & Expertise
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-ink tracking-tight leading-tight">
              Des solutions digitales conçues pour{" "}
              <span className="font-serif-italic font-normal text-terracotta">
                développer votre activité
              </span>
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md leading-relaxed">
            Chaque projet est pensé autour de vos objectifs commerciaux : crédibilité visuelle,
            vitesse d&apos;exécution et conversion directe de vos visiteurs en clients.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {siteConfig.services.map((service) => (
            <article
              key={service.number}
              className="group relative rounded-2xl p-8 flex flex-col justify-between bg-white border border-sand-300/90 shadow-sm hover:shadow-xl hover:border-terracotta/40 transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                {/* Top Bar: Number & Icon */}
                <div className="flex items-center justify-between mb-6 pb-5 border-b border-sand-200">
                  <span className="text-2xl font-mono font-bold text-terracotta tracking-tight">
                    {service.number}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-sand-100 border border-sand-300/80 flex items-center justify-center group-hover:bg-sand-200 transition-colors">
                    {getIcon(service.icon)}
                  </div>
                </div>

                {/* Subtitle & Title */}
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-zellige mb-2 block">
                  {service.subtitle}
                </span>
                <h3 className="text-xl font-sans font-bold text-ink mb-3.5 group-hover:text-terracotta transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-ink/75 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Highlights List */}
                <ul className="space-y-2.5 mb-8">
                  {service.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-ink/90 font-medium leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-zellige shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {/* Tech Tags */}
                <div className="pt-4 border-t border-sand-200 mb-5 flex flex-wrap gap-1.5">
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
                    `Bonjour Mohammed, je suis intéressé par votre service "${service.title}". Pouvons-nous en discuter ?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-mono font-semibold text-ink bg-sand-200/80 hover:bg-terracotta hover:text-white rounded-xl transition-all duration-200 group/btn"
                >
                  <span>Demander un devis</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
