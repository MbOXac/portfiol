"use client";

import React, { useState, useEffect } from "react";
import { siteConfig } from "@/config/site";
import { ZelligeStar } from "./ZelligeStar";
import { MessageSquare, Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "Réalisations", href: "#realisations" },
  { name: "Méthode", href: "#methode" },
  { name: "Contact", href: "#contact" },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      if (window.scrollY < 160) {
        setActiveSection("");
        return;
      }

      const sections = ["services", "realisations", "methode", "contact"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-header border-b border-sand-300/70 shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Identity */}
        <a
          href="#"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-xl p-1 -ml-1"
        >
          <div className="w-10 h-10 rounded-xl bg-ink text-sand-100 border border-ink/10 flex items-center justify-center shadow-sm group-hover:bg-terracotta transition-colors duration-300">
            <ZelligeStar size={20} className="w-5 h-5 text-gold group-hover:text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-base sm:text-lg text-ink tracking-tight leading-none flex items-center gap-2">
              {siteConfig.developer.name}
              {siteConfig.developer.availableForHire && (
                <span
                  className="w-2 h-2 rounded-full bg-zellige inline-block ring-4 ring-zellige/15"
                  title="Disponible pour nouveaux projets"
                />
              )}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-ink-muted mt-1">
              Web & Mobile • Maroc
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-sand-200/70 border border-sand-300/80 rounded-full px-2 py-1.5 backdrop-blur-sm">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-ink text-sand-100 shadow-sm"
                    : "text-ink/80 hover:text-ink hover:bg-sand-300/50"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Primary CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${siteConfig.developer.whatsappNumber}?text=${siteConfig.whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-semibold tracking-wide text-white bg-terracotta hover:bg-terracotta-hover active:scale-[0.98] rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Démarrer un projet</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-sand-200 border border-sand-300 text-ink hover:text-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta transition-colors"
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-sand-100/98 backdrop-blur-xl border-b border-sand-300 px-4 pt-4 pb-6 shadow-xl animate-slide-down">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-medium px-3.5 py-2.5 rounded-xl transition-colors ${
                    isActive
                      ? "bg-ink text-sand-100"
                      : "text-ink hover:text-terracotta hover:bg-sand-200/70"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-sand-300">
              <a
                href={`https://wa.me/${siteConfig.developer.whatsappNumber}?text=${siteConfig.whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono font-semibold text-white bg-terracotta hover:bg-terracotta-hover rounded-xl shadow-sm transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Discuter sur WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
