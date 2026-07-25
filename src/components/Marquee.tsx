import React from "react";
import { siteConfig } from "@/config/site";
import { ZelligeStar } from "./ZelligeStar";

export const Marquee: React.FC = () => {
  const keywords = siteConfig.marqueeKeywords;

  return (
    <section className="py-4 bg-ink text-sand-100 overflow-hidden border-y border-sand-900 relative z-20 shadow-sm">
      <div className="overflow-hidden whitespace-nowrap flex">
        <div className="animate-marquee items-center gap-8 py-1">
          {keywords.concat(keywords).concat(keywords).map((keyword, index) => (
            <div key={`${keyword}-${index}`} className="inline-flex items-center gap-6">
              <span className="text-xs sm:text-sm font-mono tracking-widest uppercase text-sand-200/90 font-medium">
                {keyword}
              </span>
              <ZelligeStar size={14} className="text-terracotta" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
