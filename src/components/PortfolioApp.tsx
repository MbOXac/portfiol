"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig, AccentTheme, Project } from "@/config/site";
import { BackgroundEffects } from "./BackgroundEffects";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { BentoAbout } from "./BentoAbout";
import { Projects } from "./Projects";
import { TimelineEducation } from "./TimelineEducation";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { CommandPalette } from "./CommandPalette";

export const PortfolioApp: React.FC = () => {
  const [theme, setTheme] = useState<AccentTheme>("violet");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2600);
  }, []);

  const handleSelectTheme = useCallback(
    (nextTheme: AccentTheme) => {
      setTheme(nextTheme);
      if (nextTheme === "violet") {
        document.documentElement.removeAttribute("data-theme");
      } else {
        document.documentElement.setAttribute("data-theme", nextTheme);
      }
      showToast(`Theme switched to ${nextTheme.toUpperCase()}`);
    },
    [showToast]
  );

  const handleCopyEmail = useCallback(async () => {
    const email = siteConfig.developer.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    showToast(`Email copied: ${email}`);
  }, [showToast]);

  // Global keyboard shortcuts (Cmd+K / Ctrl+K and Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock body scroll when modal or palette is open
  useEffect(() => {
    if (selectedProject || paletteOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject, paletteOpen]);

  // Scroll Reveal Observer
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <BackgroundEffects />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header
          theme={theme}
          onSelectTheme={handleSelectTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main className="flex-grow">
          <Hero onSelectTheme={handleSelectTheme} />
          <BentoAbout onCopyEmail={handleCopyEmail} />
          <Projects
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
          />
          <TimelineEducation />
          <Contact onCopyEmail={handleCopyEmail} onShowToast={showToast} />
        </main>

        <Footer onOpenPalette={() => setPaletteOpen(true)} />
      </div>

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenProject={setSelectedProject}
        onCopyEmail={handleCopyEmail}
        onSelectTheme={handleSelectTheme}
      />

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-full glass-card border border-accent-subtle text-sm font-mono text-white shadow-2xl animate-modal-in"
        >
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span>{toastMsg}</span>
        </div>
      )}
    </>
  );
};
