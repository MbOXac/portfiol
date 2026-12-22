"use client";

import React from "react";
import { siteConfig } from "@/config/site";

interface FooterProps {
  onOpenPalette: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPalette }) => {
  return (
    <footer className="mt-auto py-8 px-4 sm:px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
        <div>
          © {new Date().getFullYear()} {siteConfig.brand.title}. Engineered with precision.
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenPalette}
            className="flex items-center gap-1.5 hover:text-zinc-300 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>Press</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300">
              ⌘K
            </kbd>
            <span>anytime</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
