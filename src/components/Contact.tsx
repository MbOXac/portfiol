"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import { Check, MessageSquare } from "lucide-react";

interface ContactProps {
  onCopyEmail: () => void;
  onShowToast: (msg: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onCopyEmail, onShowToast }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const whatsappBaseUrl = `https://wa.me/${siteConfig.developer.whatsappNumber}`;
  const defaultWhatsappUrl = `${whatsappBaseUrl}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  const submittedWhatsappUrl = `${whatsappBaseUrl}?text=${encodeURIComponent(
    `Hello Mohammed, I'm ${formData.name} (${formData.email}).\nSubject: ${formData.subject}\n\n${formData.message}`
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    onShowToast("Message sent successfully!");
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", subject: "", message: "" });
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 max-w-6xl mx-auto w-full reveal"
    >
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/10 relative overflow-hidden">
        {/* Subtle Accent Orb */}
        <div
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: "var(--accent)" }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">
          {/* Left Copy & Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs text-accent uppercase tracking-widest">
                {"// 04. Initiate Contact"}
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3 leading-tight">
                Let&apos;s build something unforgettable.
              </h2>
              <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
                Have a product idea, need a technical architect, or want to level up your
                engineering team? Drop a message and I&apos;ll reply directly.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap gap-3">
                <a
                  href={defaultWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 hover:text-[#070709] border border-emerald-500/40 text-sm text-emerald-400 transition-all flex items-center gap-2"
                >
                  WhatsApp
                </a>
                <a
                  href={siteConfig.developer.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-zinc-300 hover:text-white transition-all flex items-center gap-2"
                >
                  GitHub
                </a>
                <a
                  href={siteConfig.developer.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-zinc-300 hover:text-white transition-all flex items-center gap-2"
                >
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="px-4 py-2 rounded-xl bg-accent-soft border border-accent-subtle text-sm text-accent hover:bg-accent hover:text-[#070709] transition-all"
                >
                  Email
                </button>
              </div>
              <p className="text-xs font-mono text-zinc-500">
                WhatsApp: {siteConfig.developer.whatsappDisplay}
              </p>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="py-12 text-center space-y-3 animate-modal-in">
                <div className="w-14 h-14 mx-auto rounded-full bg-accent-soft border border-accent flex items-center justify-center text-accent">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white">
                  Transmission Received!
                </h3>
                <p className="text-sm text-zinc-400 max-w-sm mx-auto">
                  Thanks for reaching out. Mohammed will review your message and respond within 12
                  hours.
                </p>
                <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={submittedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500 hover:text-[#070709] border border-emerald-500/40 text-xs font-mono text-emerald-300 transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Also send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono text-zinc-400 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Alex Rivera"
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:border-accent transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono text-zinc-400 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:border-accent transition-colors text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono text-zinc-400 mb-1.5"
                  >
                    Project Scope / Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="Full-Stack SaaS MVP / AI Integration"
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:border-accent transition-colors text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono text-zinc-400 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell me about your timeline, goals, and what we're building..."
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:border-accent transition-colors text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-accent text-[#070709] font-semibold text-sm hover:opacity-90 transition-all shadow-accent"
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
