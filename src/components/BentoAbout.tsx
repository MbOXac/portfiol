"use client";

import React, { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { Copy, MapPin } from "lucide-react";

interface BentoAboutProps {
  onCopyEmail: () => void;
}

export const BentoAbout: React.FC<BentoAboutProps> = ({ onCopyEmail }) => {
  const [clockText, setClockText] = useState("--:--:--");
  const [dateText, setDateText] = useState(siteConfig.developer.city);
  const [yearsCount, setYearsCount] = useState(0);
  const [starsCount, setStarsCount] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const animatedRef = useRef(false);

  // Live Morocco Clock (GMT+1 / Africa/Casablanca)
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat("en-GB", {
        timeZone: siteConfig.developer.timezone,
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }).format(now);

      const dateStr = new Intl.DateTimeFormat("en-US", {
        timeZone: siteConfig.developer.timezone,
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(now);

      setClockText(timeStr);
      setDateText(`${siteConfig.developer.city} • ${dateStr}`);
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Animated Counters on Scroll Into View
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const animateValue = (
      target: number,
      setter: React.Dispatch<React.SetStateAction<number>>
    ) => {
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const interval = window.setInterval(() => {
        current += step;
        if (current >= target) {
          setter(target);
          window.clearInterval(interval);
        } else {
          setter(current);
        }
      }, 25);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true;
            animateValue(3, setYearsCount);
            animateValue(500, setStarsCount);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 max-w-6xl mx-auto w-full reveal"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
        <div>
          <span className="font-mono text-xs text-accent uppercase tracking-widest">
            {"// 01. Architecture & Telemetry"}
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
            Engineering Snapshot
          </h2>
        </div>
        <p className="text-sm text-zinc-400 max-w-md">
          Blending clean systems architecture with obsessive UI craft to ship software that feels
          instant.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Card 1: Engineering Stats Counter */}
        <div className="md:col-span-7 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            <div>
              <div className="font-display font-bold text-3xl sm:text-4xl text-white">
                {yearsCount}+
              </div>
              <div className="text-xs font-mono text-zinc-400 mt-1">Years Exp.</div>
            </div>
            <div>
              <div className="font-display font-bold text-3xl sm:text-4xl text-accent">
                {starsCount}+
              </div>
              <div className="text-xs font-mono text-zinc-400 mt-1">GitHub Stars</div>
            </div>
            <div>
              <div className="font-display font-bold text-3xl sm:text-4xl text-white">
                99.9<span className="text-accent text-xl">%</span>
              </div>
              <div className="text-xs font-mono text-zinc-400 mt-1">Prod Uptime</div>
            </div>
          </div>
          <p className="text-sm text-zinc-400 mt-8 leading-relaxed">
            Specialized in turning ambitious ideas into scalable, zero-friction production systems —
            from real-time collaborative apps to automated AI pipelines.
          </p>
        </div>

        {/* Card 2: Live Local Time (Morocco / GMT+1) */}
        <div className="md:col-span-5 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
              Local Time
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-accent bg-accent-soft px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              GMT+1
            </span>
          </div>
          <div className="my-4">
            <div className="font-mono font-bold text-4xl sm:text-5xl text-white tracking-tight">
              {clockText}
            </div>
            <div className="text-sm text-zinc-400 mt-2">{dateText}</div>
          </div>
          <div className="text-xs font-mono text-zinc-500 flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-accent" />
            <span>{siteConfig.developer.coordinates}</span>
          </div>
        </div>

        {/* Card 3: Core Tech Stack Marquee */}
        <div className="md:col-span-12 glass-card rounded-2xl p-6 overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
              Core Technology Stack
            </span>
            <span className="text-[11px] font-mono text-zinc-500">hover to pause</span>
          </div>
          <div className="relative overflow-hidden py-2">
            <div className="animate-marquee gap-3">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  className="flex gap-3 pr-3"
                  aria-hidden={dup === 1 ? true : undefined}
                >
                  {siteConfig.techStack.map((tech) => (
                    <span
                      key={`${dup}-${tech}`}
                      className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-mono text-zinc-200 hover:border-accent hover:text-accent transition-colors whitespace-nowrap"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card 4: Currently Building Spotlight */}
        <div className="md:col-span-7 glass-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono text-accent uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              Currently Building
            </span>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-white mt-2">
              {siteConfig.currentlyBuilding.title}
            </h3>
            <p className="text-sm text-zinc-400 mt-1.5 max-w-md leading-relaxed">
              {siteConfig.currentlyBuilding.description}
            </p>
          </div>
          <div className="shrink-0">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 font-mono text-xs text-zinc-300">
              <span className="text-accent">{siteConfig.currentlyBuilding.version}</span>
              {siteConfig.currentlyBuilding.stage}
            </span>
          </div>
        </div>

        {/* Card 5: One-Click Copy Email */}
        <div className="md:col-span-5 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
            Direct Line
          </span>
          <div className="my-3">
            <div className="font-mono text-base sm:text-lg text-white break-all">
              {siteConfig.developer.email}
            </div>
            <p className="text-xs text-zinc-500 mt-1">Average response time: &lt; 12 hours</p>
          </div>
          <button
            type="button"
            onClick={onCopyEmail}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-accent hover:text-[#070709] border border-white/10 hover:border-accent text-sm font-medium text-white transition-all"
          >
            <Copy className="w-4 h-4" />
            <span>Copy Email Address</span>
          </button>
        </div>
      </div>
    </section>
  );
};
