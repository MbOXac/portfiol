import React from "react";
import { siteConfig } from "@/config/site";
import { ZelligeStar } from "./ZelligeStar";

export const Process: React.FC = () => {
  return (
    <section
      id="methode"
      className="py-24 bg-sand-200/50 border-y border-sand-300/80 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-sand-300 mb-4 shadow-sm">
              <ZelligeStar size={13} className="text-terracotta" />
              <span className="text-[11px] font-mono font-medium text-ink-muted uppercase tracking-[0.14em]">
                Méthode de Travail
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-ink tracking-tight leading-tight">
              Un processus clair, de l&apos;idée à la{" "}
              <span className="font-serif-italic font-normal text-terracotta">
                mise en ligne
              </span>
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md leading-relaxed">
            Transparence sur les délais, validations à chaque étape et livraison clé en main sur
            votre propre nom de domaine.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {siteConfig.processSteps.map((item) => (
            <div
              key={item.step}
              className="relative bg-white rounded-2xl p-7 border border-sand-300/90 shadow-sm hover:shadow-md hover:border-terracotta/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-ink text-gold font-mono text-sm font-bold">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zellige bg-zellige-light px-2.5 py-1 rounded-full font-semibold">
                    {item.duration}
                  </span>
                </div>

                <h3 className="text-lg font-sans font-bold text-ink mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-ink/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
