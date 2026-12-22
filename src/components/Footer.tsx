import React from "react";
import { siteConfig } from "@/config/site";
import { ZelligeStar } from "./ZelligeStar";
import { ArrowUp, ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-ink text-sand-200 pt-16 pb-12 border-t border-stone-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-center">
                <ZelligeStar size={18} className="text-gold" />
              </div>
              <div>
                <span className="font-serif font-bold text-xl text-white block leading-none">
                  {siteConfig.developer.name}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-stone-400">
                  {siteConfig.developer.title}
                </span>
              </div>
            </div>
            <p className="text-xs font-mono text-stone-400 max-w-md leading-relaxed">
              Conception de sites web sur-mesure Next.js et d&apos;applications mobiles Flutter &
              Firebase pour les entreprises ambitieuses au Maroc.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2 space-y-3">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-gold block">
              Navigation
            </span>
            <ul className="space-y-2 text-xs font-sans">
              <li>
                <a href="#services" className="text-stone-300 hover:text-terracotta transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#realisations"
                  className="text-stone-300 hover:text-terracotta transition-colors"
                >
                  Réalisations
                </a>
              </li>
              <li>
                <a href="#methode" className="text-stone-300 hover:text-terracotta transition-colors">
                  Méthode
                </a>
              </li>
              <li>
                <a href="#contact" className="text-stone-300 hover:text-terracotta transition-colors">
                  Contact & Devis
                </a>
              </li>
            </ul>
          </div>

          {/* Live Projects Column */}
          <div className="md:col-span-2 space-y-3">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-gold block">
              Projets Live
            </span>
            <ul className="space-y-2 text-xs font-mono">
              {siteConfig.projects.map((project) => (
                <li key={project.id}>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-stone-300 hover:text-terracotta transition-colors"
                  >
                    <span>{project.domain}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-70" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-gold block">
              Contact Direct
            </span>
            <ul className="space-y-2 text-xs font-mono text-stone-300">
              <li>
                <a
                  href={`https://wa.me/${siteConfig.developer.whatsappNumber}?text=${siteConfig.whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta transition-colors"
                >
                  WhatsApp : {siteConfig.developer.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.developer.email}`}
                  className="hover:text-terracotta transition-colors break-all"
                >
                  {siteConfig.developer.email}
                </a>
              </li>
              <li className="text-stone-400">{siteConfig.developer.location}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stone-400">
          <div className="flex items-center gap-2">
            <ZelligeStar size={14} className="text-terracotta" />
            <span>
              &copy; {new Date().getFullYear()} {siteConfig.developer.name}. Tous droits réservés.
            </span>
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-200 transition-colors"
          >
            <span>Haut de page</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
