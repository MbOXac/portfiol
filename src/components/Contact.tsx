"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import { ZelligeStar } from "./ZelligeStar";
import {
  MessageSquare,
  Mail,
  Send,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";

export const Contact: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    sector: "BTP & Immobilier",
    projectType: "Site Web Vitrine",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.developer.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard API is unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Bonjour Mohammed, je suis ${formData.name} (${formData.sector}).`,
      `Projet souhaité : ${formData.projectType}`,
      `WhatsApp / Tél : ${formData.whatsapp}`,
      formData.message ? `Détails : ${formData.message}` : "",
    ].filter(Boolean);

    const url = `https://wa.me/${siteConfig.developer.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-sand-100 relative overflow-hidden">
      {/* Subtle Background Ornament */}
      <div className="absolute bottom-0 right-0 opacity-[0.06] pointer-events-none translate-x-1/4 translate-y-1/4">
        <ZelligeStar size={420} className="text-terracotta" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sand-200 border border-sand-300 mb-4">
              <ZelligeStar size={13} className="text-terracotta" />
              <span className="text-[11px] font-mono font-medium text-ink-muted uppercase tracking-[0.14em]">
                Contact & Devis Gratuit
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-ink tracking-tight leading-tight mb-5">
              Parlons de votre{" "}
              <span className="font-serif-italic font-normal text-terracotta">
                prochain projet
              </span>{" "}
              digital.
            </h2>

            <p className="text-sm sm:text-base text-ink/75 leading-relaxed mb-8">
              Vous souhaitez lancer un site web professionnel ou une application mobile pour votre
              entreprise au Maroc ? Contactez-moi directement pour un échange rapide et un devis
              clair, sans engagement.
            </p>

            {/* Direct Action Cards */}
            <div className="space-y-3.5 mb-7">
              {/* WhatsApp Card */}
              <a
                href={`https://wa.me/${siteConfig.developer.whatsappNumber}?text=${siteConfig.whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 bg-white border border-sand-300 hover:border-zellige/50 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-zellige text-white flex items-center justify-center shadow-sm">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-semibold uppercase text-zellige tracking-wider block">
                      WhatsApp Direct
                    </span>
                    <span className="text-sm font-sans font-bold text-ink">
                      {siteConfig.developer.whatsappDisplay}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zellige group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Email Card with Copy Button */}
              <div className="flex items-center justify-between p-4 bg-white border border-sand-300 rounded-2xl shadow-sm gap-3">
                <a
                  href={`mailto:${siteConfig.developer.email}`}
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-terracotta text-white flex items-center justify-center shadow-sm shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-mono font-semibold uppercase text-ink-muted tracking-wider block">
                      Email Professionnel
                    </span>
                    <span className="text-sm font-sans font-bold text-ink group-hover:text-terracotta transition-colors truncate block">
                      {siteConfig.developer.email}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copier l'adresse email"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono font-medium text-ink-muted hover:text-ink bg-sand-100 hover:bg-sand-200 border border-sand-300 rounded-xl shrink-0 transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-zellige" />
                      <span className="text-zellige">Copié</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Copier</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Response Guarantee */}
            <div className="p-4 rounded-2xl bg-sand-200/70 border border-sand-300/90 flex items-center gap-3">
              <Clock className="w-5 h-5 text-terracotta shrink-0" />
              <span className="text-xs font-mono text-ink/85 leading-relaxed">
                <strong className="text-ink font-semibold">Réponse rapide sous 2 heures</strong> —
                Disponible du lundi au samedi.
              </span>
            </div>
          </div>

          {/* Right Column: Quote Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl p-6 sm:p-9 shadow-xl bg-white border border-sand-300/90">
              <div className="mb-7 pb-5 border-b border-sand-200">
                <h3 className="text-xl font-sans font-bold text-ink mb-1.5">
                  Demander un devis personnalisé
                </h3>
                <p className="text-xs font-mono text-ink-muted leading-relaxed">
                  Décrivez votre besoin en 30 secondes pour envoyer un récapitulatif directement sur
                  WhatsApp.
                </p>
              </div>

              {formSubmitted ? (
                <div className="py-12 px-6 text-center bg-sand-100 rounded-2xl border border-sand-300 animate-fade-in">
                  <CheckCircle2 className="w-12 h-12 text-zellige mx-auto mb-3" />
                  <h4 className="text-lg font-bold text-ink mb-1.5">
                    Demande prête sur WhatsApp
                  </h4>
                  <p className="text-xs font-mono text-ink-muted max-w-sm mx-auto leading-relaxed">
                    Votre fenêtre WhatsApp s&apos;est ouverte avec votre message pré-rempli. Je vous
                    répondrai très rapidement.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="mt-6 px-4 py-2 text-xs font-mono font-semibold text-terracotta hover:text-terracotta-dark underline underline-offset-4"
                  >
                    Modifier ou envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                      >
                        Votre Nom / Entreprise *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Ex. Karim — Société Atlas BTP"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 text-sm bg-sand-50 border border-sand-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta/80 focus:border-terracotta text-ink placeholder:text-ink-subtle transition-shadow"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                      >
                        WhatsApp / Téléphone *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="Ex. 06 12 34 56 78"
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        className="w-full px-4 py-3 text-sm bg-sand-50 border border-sand-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta/80 focus:border-terracotta text-ink placeholder:text-ink-subtle transition-shadow"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-sector"
                        className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                      >
                        Secteur d&apos;activité
                      </label>
                      <select
                        id="contact-sector"
                        value={formData.sector}
                        onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                        className="w-full px-4 py-3 text-sm bg-sand-50 border border-sand-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta/80 focus:border-terracotta text-ink"
                      >
                        <option value="BTP & Immobilier">BTP & Immobilier</option>
                        <option value="Tourisme & Voyages">Tourisme & Agence de Voyages</option>
                        <option value="Hôtel & Riad">Hôtel & Riad</option>
                        <option value="Restaurant & Café">Restaurant & Café</option>
                        <option value="Clinique & Santé">Clinique & Santé</option>
                        <option value="Commerce & Retail">Commerce & Retail</option>
                        <option value="Autre secteur">Autre secteur</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-project-type"
                        className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                      >
                        Type de projet
                      </label>
                      <select
                        id="contact-project-type"
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full px-4 py-3 text-sm bg-sand-50 border border-sand-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta/80 focus:border-terracotta text-ink"
                      >
                        <option value="Site Web Vitrine">Site Web Vitrine / Corporate</option>
                        <option value="Application Mobile Flutter">
                          Application Mobile (Flutter & Firebase)
                        </option>
                        <option value="Refonte & Optimisation">
                          Refonte / Optimisation de site existant
                        </option>
                        <option value="Maintenance & Évolution">Maintenance & Accompagnement</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                    >
                      Détails du projet (Optionnel)
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      placeholder="Ex. présentation des services, réservation en ligne, nom de domaine, délai souhaité..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-sand-50 border border-sand-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta/80 focus:border-terracotta text-ink placeholder:text-ink-subtle transition-shadow"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 text-xs sm:text-sm font-mono font-semibold text-white bg-terracotta hover:bg-terracotta-hover active:scale-[0.99] rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    <Send className="w-4 h-4" />
                    <span>Envoyer la demande sur WhatsApp</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
