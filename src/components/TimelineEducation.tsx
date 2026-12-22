import React from "react";
import { siteConfig } from "@/config/site";

export const TimelineEducation: React.FC = () => {
  return (
    <>
      {/* 5. Engineering Experience Timeline */}
      <section
        id="timeline"
        className="py-20 px-4 sm:px-6 max-w-4xl mx-auto w-full reveal"
      >
        <div className="text-center mb-14">
          <span className="font-mono text-xs text-accent uppercase tracking-widest">
            {"// 03. Trajectory"}
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
            Experience Timeline
          </h2>
        </div>

        <div className="relative border-l border-white/10 ml-3 sm:ml-6 space-y-10">
          {siteConfig.timeline.map((item) => (
            <div key={item.role} className="relative pl-8 sm:pl-10 group">
              <span className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-obsidian border-2 border-accent shadow-accent transition-transform group-hover:scale-125" />
              <div className="glass-card rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h3 className="font-display font-bold text-lg text-white">
                    {item.role}
                  </h3>
                  <span className="text-xs font-mono text-accent bg-accent-soft px-2.5 py-1 rounded-full w-fit">
                    {item.period}
                  </span>
                </div>
                <div className="text-sm font-medium text-zinc-400 mb-3">
                  {item.organization}
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5.5 Academic Background / Education */}
      <section
        id="education"
        className="py-12 px-4 sm:px-6 max-w-4xl mx-auto w-full reveal"
      >
        <div className="text-center mb-10">
          <span className="font-mono text-xs text-accent uppercase tracking-widest">
            {"// 03.5 Academic Background"}
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
            Education
          </h2>
        </div>

        <div className="space-y-4">
          {siteConfig.education.map((edu) => (
            <div
              key={edu.degree}
              className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="font-display font-bold text-xl text-white">
                    {edu.degree}
                  </h3>
                  <span
                    className={`text-xs font-mono px-2.5 py-1 rounded-full ${
                      edu.highlighted
                        ? "text-accent bg-accent-soft"
                        : "text-zinc-300 bg-white/5 border border-white/10"
                    }`}
                  >
                    {edu.institution}
                  </span>
                </div>
                <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                  {edu.description}
                </p>
              </div>
              <div className="shrink-0 text-xs font-mono text-zinc-400 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg w-fit">
                {edu.location}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
