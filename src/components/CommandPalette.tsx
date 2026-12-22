"use client";

import React, { useEffect, useRef, useState } from "react";
import { siteConfig, AccentTheme, Project } from "@/config/site";
import { Search } from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenProject: (project: Project) => void;
  onCopyEmail: () => void;
  onSelectTheme: (theme: AccentTheme) => void;
}

interface PaletteAction {
  label: string;
  hint: string;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenProject,
  onCopyEmail,
  onSelectTheme,
}) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const tankech = siteConfig.projects.find((p) => p.id === "tankech");
  const zakitours = siteConfig.projects.find((p) => p.id === "zakitours");
  const whatsappUrl = `https://wa.me/${siteConfig.developer.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  const actions: PaletteAction[] = [
    {
      label: "Jump to Selected Work",
      hint: "#work",
      action: () => {
        window.location.hash = "#work";
      },
    },
    ...(tankech
      ? [
          {
            label: "Open Project: TANKECH (www.tankech.tech)",
            hint: "project",
            action: () => onOpenProject(tankech),
          },
        ]
      : []),
    ...(zakitours
      ? [
          {
            label: "Open Project: Zaki Tours (www.zakitours.com)",
            hint: "project",
            action: () => onOpenProject(zakitours),
          },
        ]
      : []),
    {
      label: "Jump to Stack & Telemetry",
      hint: "#about",
      action: () => {
        window.location.hash = "#about";
      },
    },
    {
      label: "Jump to Timeline",
      hint: "#timeline",
      action: () => {
        window.location.hash = "#timeline";
      },
    },
    {
      label: "Jump to Education",
      hint: "#education",
      action: () => {
        window.location.hash = "#education";
      },
    },
    {
      label: "Jump to Contact Form",
      hint: "#contact",
      action: () => {
        window.location.hash = "#contact";
      },
    },
    {
      label: `Copy Email (${siteConfig.developer.email})`,
      hint: "clipboard",
      action: () => onCopyEmail(),
    },
    {
      label: "Chat on WhatsApp",
      hint: "contact",
      action: () => window.open(whatsappUrl, "_blank", "noopener,noreferrer"),
    },
    {
      label: "Switch Theme: Electric Violet (Default)",
      hint: "theme",
      action: () => onSelectTheme("violet"),
    },
    {
      label: "Switch Theme: Cyber Cyan",
      hint: "theme",
      action: () => onSelectTheme("cyan"),
    },
    {
      label: "Switch Theme: Emerald Matrix",
      hint: "theme",
      action: () => onSelectTheme("emerald"),
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const handleExecute = (action: () => void) => {
    onClose();
    action();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] p-4 modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={onClose}
    >
      <div
        className="glass-card rounded-2xl max-w-lg w-full overflow-hidden border border-white/15 shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-4 h-4 text-accent shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-zinc-500 text-sm font-sans"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400 hover:text-white transition-colors"
          >
            ESC
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-4 text-center text-xs font-mono text-zinc-500">
              No matching commands.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleExecute(item.action)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/10 text-left text-sm text-zinc-200 hover:text-white transition-colors"
              >
                <span>{item.label}</span>
                <span className="text-[10px] font-mono text-zinc-500 px-1.5 py-0.5 rounded bg-black/40 border border-white/5 shrink-0 ml-2">
                  {item.hint}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
