"use client";

import React, { useState } from "react";
import { siteConfig, AccentTheme } from "@/config/site";
import { Menu, Search, X } from "lucide-react";

interface HeaderProps {
  theme: AccentTheme;
  onSelectTheme: (theme: AccentTheme) => void;
  onOpenPalette: () => void;
}

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#about" },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact", href: "#contact" },
];

const themes: { id: AccentTheme; label: string; colorClass: string }[] = [
  { id: "violet", label: "Electric Violet Theme", colorClass: "bg-[#8b5cf6]" },
  { id: "cyan", label: "Cyber Cyan Theme", colorClass: "bg-[#06b6d4]" },
  { id: "emerald", label: "Emerald Matrix Theme", colorClass: "bg-[#10b981]" },
];

export const Header: React.FC<HeaderProps> = ({
  theme,
  onSelectTheme,
  onOpenPalette,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6">
      <nav className="max-w-6xl mx-auto glass-card rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between shadow-2xl">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-accent-soft border border-accent-subtle flex items-center justify-center font-mono font-bold text-accent text-sm transition-transform group-hover:scale-105">
            {siteConfig.brand.monogram}
          </div>
          <span className="font-display font-bold text-white tracking-tight text-base sm:text-lg">
            {siteConfig.brand.prefix}
            <span className="text-accent">{siteConfig.brand.suffix}</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 text-sm text-zinc-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Controls: Theme Switcher + Cmd+K + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Accent Color Switcher Pill */}
          <div
            className="flex items-center gap-1.5 bg-black/40 border border-white/10 rounded-full p-1"
            title="Switch Accent Theme"
          >
            {themes.map((t) => {
              const isActive = theme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTheme(t.id)}
                  aria-label={t.label}
                  className={`w-4 h-4 rounded-full ${t.colorClass} transition-transform hover:scale-110 ${
                    isActive
                      ? "ring-2 ring-white/80 opacity-100"
                      : "opacity-60 hover:opacity-100"
                  }`}
                />
              );
            })}
          </div>

          {/* Cmd+K Command Palette Button */}
          <button
            type="button"
            onClick={onOpenPalette}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 transition-all hover:border-accent-subtle"
          >
            <Search className="w-3.5 h-3.5 text-accent" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] rounded bg-black/60 border border-white/10 text-zinc-400">
              ⌘K
            </kbd>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
            className="md:hidden p-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 glass-card rounded-2xl p-3 border border-white/10 shadow-2xl animate-modal-in">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
