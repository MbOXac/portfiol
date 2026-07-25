import React from "react";
import { siteConfig } from "@/config/site";
import { ZelligeStar } from "./ZelligeStar";
import { ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-ink text-sand-200 pt-16 pb-12 border-t border-sand-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-sand-800">
          {/* Brand Column */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-sand-900 border border-sand-800 flex items-center justify-center text-terracotta">
                <ZelligeStar size={18} />
              </div>
              <span className="font-serif font-bold text-xl text-white">
                {siteConfig.developer.name}
              </span>
            </div>
            <p className="text-xs font-mono text-sand-400 max-w-md leading-relaxed">
              Développement de sites vitrines Next.js & d&apos;applications mobiles Flutter & Firebase pour les entreprises et professionnels au Maroc.
            </p>
          </div>

          {/* Quick Nav Anchors */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-gold block">
              Navigation
            </span>
            <ul className="space-y-2 text-xs font-sans">
              <li>
                <a href="#services" className="text-sand-300 hover:text-terracotta transition-colors">
                  Services (Web & Mobile)
                </a>
              </li>
              <li>
                <a href="#realisations" className="text-sand-300 hover:text-terracotta transition-colors">
                  Réalisations Client
                </a>
              </li>
              <li>
                <a href="#contact" className="text-sand-300 hover:text-terracotta transition-colors">
                  Demande de devis
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Direct Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-gold block">
              Direct Contact
            </span>
            <ul className="space-y-2 text-xs font-mono text-sand-300">
              <li>WhatsApp : +{siteConfig.developer.whatsappNumber}</li>
              <li>Email : {siteConfig.developer.email}</li>
              <li>Localisation : Casablanca & Maroc</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-sand-400">
          <div className="flex items-center gap-2">
            <ZelligeStar size={14} className="text-terracotta" />
            <span>
              &copy; {new Date().getFullYear()} {siteConfig.developer.name}. Tous droits réservés.
            </span>
          </div>

          {/* Back to top button */}
          <a
            href="#"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sand-900 hover:bg-sand-800 text-sand-200 transition-colors"
          >
            <span>Haut de page</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
