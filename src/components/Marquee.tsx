import React from "react";
import { siteConfig } from "@/config/site";
import { ZelligeStar } from "./ZelligeStar";

export const Marquee: React.FC = () => {
  const keywords = siteConfig.marqueeKeywords;

  return (
    <section
      aria-label="Expertises clés"
      className="py-4 bg-ink text-sand-100 overflow-hidden border-y border-stone-800 relative z-20"
    >
      <div className="overflow-hidden whitespace-nowrap flex">
        <div className="animate-marquee-track items-center gap-8 py-0.5">
          {[...keywords, ...keywords].map((keyword, index) => (
            <div key={`${keyword}-${index}`} className="inline-flex items-center gap-8">
              <span className="text-xs font-mono tracking-[0.18em] uppercase text-sand-200/90 font-medium">
                {keyword}
              </span>
              <ZelligeStar size={12} className="text-gold/80" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
