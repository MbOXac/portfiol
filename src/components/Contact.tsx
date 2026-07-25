"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import { ZelligeStar } from "./ZelligeStar";
import { MessageSquare, Mail, Send, CheckCircle2, PhoneCall, Clock } from "lucide-react";

export const Contact: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    sector: "BTP & Services",
    projectType: "Site Web Vitrine",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate pre-filled WhatsApp link with the form responses
    const text = `Bonjour, je suis ${formData.name} (${formData.sector}).\nProjet : ${formData.projectType}\nWhatsApp : ${formData.whatsapp}\nMessage : ${formData.message}`;
    const url = `https://wa.me/${siteConfig.developer.whatsappNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-sand-100 relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 translate-y-1/4">
        <ZelligeStar size={400} className="text-terracotta" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Hook & Direct Quick Buttons */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sand-200 border border-sand-300 mb-4">
              <ZelligeStar size={14} className="text-terracotta" />
              <span className="text-xs font-mono font-medium text-ink-muted uppercase tracking-wider">
                Contact & Devis Gratuit
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-ink tracking-tight mb-6">
              Parlons de votre{" "}
              <span className="font-serif-italic font-normal text-terracotta">prochain projet</span> digital.
            </h2>

            <p className="text-base text-ink/80 leading-relaxed mb-8 font-sans">
              Vous êtes une entreprise basée au Maroc (BTP, restaurant, clinique, hôtel, commerce) ? 
              Contactez-moi directement sur WhatsApp pour échanger sur vos besoins ou obtenir une estimation rapide sans engagement.
            </p>

            {/* Direct Action Cards */}
            <div className="space-y-4 mb-8">
              {/* WhatsApp Card */}
              <a
                href={`https://wa.me/${siteConfig.developer.whatsappNumber}?text=${siteConfig.whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 bg-emerald-900/10 border border-emerald-800/30 rounded-2xl hover:bg-emerald-900/20 transition-all duration-200"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-semibold uppercase text-emerald-800 tracking-wider block">
                      Discuter sur WhatsApp
                    </span>
                    <span className="text-sm font-sans font-bold text-ink">
                      +{siteConfig.developer.whatsappNumber}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono text-emerald-800 font-semibold group-hover:translate-x-1 transition-transform">
                  Ouvrir chat &rarr;
                </span>
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${siteConfig.developer.email}`}
                className="group flex items-center justify-between p-4 bg-sand-200/80 border border-sand-300 rounded-2xl hover:bg-sand-200 transition-all duration-200"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-terracotta text-white flex items-center justify-center shadow-sm">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-semibold uppercase text-ink-muted tracking-wider block">
                      Envoyer un Email
                    </span>
                    <span className="text-sm font-sans font-bold text-ink">
                      {siteConfig.developer.email}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono text-terracotta font-semibold group-hover:translate-x-1 transition-transform">
                  Écrire &rarr;
                </span>
              </a>
            </div>

            {/* Response Promise */}
            <div className="p-4 rounded-xl bg-sand-200/60 border border-sand-300/80 flex items-center gap-3">
              <Clock className="w-5 h-5 text-terracotta shrink-0" />
              <span className="text-xs font-mono text-ink/80">
                <strong className="text-ink font-semibold">Réponse garantie sous 2 heures</strong> (Du lundi au samedi).
              </span>
            </div>
          </div>

          {/* Right Column: Quick Quote Request Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8 shadow-xl bg-white/90">
              <div className="mb-6">
                <h3 className="text-xl font-sans font-bold text-ink mb-1">
                  Demander un devis rapide
                </h3>
                <p className="text-xs font-mono text-ink-muted">
                  Remplissez ce court formulaire pour m&apos;envoyer directement un message pré-rédigé sur WhatsApp.
                </p>
              </div>

              {formSubmitted ? (
                <div className="py-12 text-center bg-sand-100 rounded-xl border border-sand-300 animate-in fade-in">
                  <CheckCircle2 className="w-12 h-12 text-zellige mx-auto mb-3" />
                  <h4 className="text-lg font-bold text-ink mb-1">
                    Merci pour votre message !
                  </h4>
                  <p className="text-xs font-mono text-ink-muted max-w-sm mx-auto">
                    Votre application WhatsApp s&apos;est ouverte avec vos informations. Je vous réponds dans les plus brefs délais.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="mt-6 px-4 py-2 text-xs font-mono text-terracotta underline"
                  >
                    Renvoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono font-semibold uppercase text-ink-muted mb-1.5">
                        Votre Nom / Entreprise *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex. Yassine - Restaurant Le Palais"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-sand-50 border border-sand-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta text-ink"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-semibold uppercase text-ink-muted mb-1.5">
                        Numéro WhatsApp / Téléphone *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Ex. 06 12 34 56 78"
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-sand-50 border border-sand-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta text-ink"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono font-semibold uppercase text-ink-muted mb-1.5">
                        Secteur d&apos;activité
                      </label>
                      <select
                        value={formData.sector}
                        onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-sand-50 border border-sand-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta text-ink"
                      >
                        <option value="BTP & Services">BTP & Services</option>
                        <option value="Restaurant & Café">Restaurant & Café</option>
                        <option value="Clinique & Santé">Clinique & Santé</option>
                        <option value="Hôtel & Riad">Hôtel & Riad</option>
                        <option value="Commerce & Boutiques">Commerce & Boutiques</option>
                        <option value="Autre secteur">Autre secteur</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-semibold uppercase text-ink-muted mb-1.5">
                        Type de projet souhaité
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-sand-50 border border-sand-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta text-ink"
                      >
                        <option value="Site Web Vitrine">Site Web Vitrine sur-mesure</option>
                        <option value="Application Mobile Flutter">Application Mobile (Flutter/Firebase)</option>
                        <option value="Maintenance & Refonte">Maintenance / Refonte d&apos;existant</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold uppercase text-ink-muted mb-1.5">
                      Détails de votre projet (Optionnel)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Expliquez brièvement vos besoins (ex. création de catalogue, réservation en ligne, visibilité Google Maps...)"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-sand-50 border border-sand-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta text-ink"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 text-sm font-mono font-semibold text-white bg-terracotta hover:bg-terracotta-hover active:scale-[0.99] rounded-xl shadow-md transition-all duration-200"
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
