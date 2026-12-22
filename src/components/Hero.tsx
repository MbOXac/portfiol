"use client";

import React, { useState, useRef, useEffect } from "react";
import { siteConfig, AccentTheme } from "@/config/site";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onSelectTheme: (theme: AccentTheme) => void;
}

interface TerminalEntry {
  id: number;
  command: string;
  output: React.ReactNode;
}

const quickCommands = ["tankech", "zakitours", "about", "stack", "contact", "matrix"];

export const Hero: React.FC<HeroProps> = ({ onSelectTheme }) => {
  const [inputValue, setInputValue] = useState("");
  const [cleared, setCleared] = useState(false);
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 0,
      command: "whoami",
      output: <span>{siteConfig.developer.roleLine}</span>,
    },
  ]);

  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries, cleared]);

  const whatsappHref = `https://wa.me/${siteConfig.developer.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setEntries([]);
      setCleared(true);
      return;
    }

    let output: React.ReactNode;

    switch (cmd) {
      case "help":
        output = (
          <span>
            Available commands:{" "}
            <span className="text-accent">about</span>,{" "}
            <span className="text-accent">projects</span>,{" "}
            <span className="text-accent">tankech</span>,{" "}
            <span className="text-accent">zakitours</span>,{" "}
            <span className="text-accent">stack</span>,{" "}
            <span className="text-accent">contact</span>,{" "}
            <span className="text-accent">matrix</span>,{" "}
            <span className="text-accent">clear</span>
          </span>
        );
        break;
      case "whoami":
        output = <span>{siteConfig.developer.roleLine}</span>;
        break;
      case "about":
        output = (
          <span>
            Mohammed Devs — Full-Stack &amp; AI Engineer based in Morocco. Obsessed with sub-100ms
            web apps, resilient APIs, and crisp design systems.
          </span>
        );
        break;
      case "projects":
        output = (
          <div className="space-y-1">
            <div>Featured Live Work:</div>
            <div>
              1. <span className="text-accent">TANKECH</span> →{" "}
              <a
                href="https://www.tankech.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white"
              >
                www.tankech.tech
              </a>
            </div>
            <div>
              2. <span className="text-accent">Zaki Tours &amp; Adventures</span> →{" "}
              <a
                href="https://www.zakitours.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white"
              >
                www.zakitours.com
              </a>
            </div>
            <div>
              3. PulseFlow AI, Kinetik Pay, Sentinel GW, Obsidian UI, DocuMind, SyncBoard
            </div>
          </div>
        );
        break;
      case "tankech":
        output = (
          <div className="space-y-0.5">
            <div>TANKECH — Modern digital platform &amp; tech solutions hub.</div>
            <div>
              Live:{" "}
              <a
                href="https://www.tankech.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline"
              >
                https://www.tankech.tech
              </a>
            </div>
          </div>
        );
        break;
      case "zakitours":
        output = (
          <div className="space-y-0.5">
            <div>
              Zaki Tours &amp; Adventures — Moroccan desert tours &amp; adventure booking platform.
            </div>
            <div>
              Live:{" "}
              <a
                href="https://www.zakitours.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline"
              >
                https://www.zakitours.com
              </a>
            </div>
          </div>
        );
        break;
      case "stack":
        output = (
          <div className="space-y-0.5">
            <div>Frontend: React, Next.js, TypeScript, Tailwind CSS</div>
            <div>Backend: Node.js, Go, Python, PostgreSQL, Redis</div>
            <div>Infra/AI: Docker, Linux, LLMs, RAG Pipelines</div>
          </div>
        );
        break;
      case "contact":
        output = (
          <div className="space-y-0.5">
            <div>
              Email: <span className="text-accent">{siteConfig.developer.email}</span>
            </div>
            <div>
              WhatsApp:{" "}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 underline"
              >
                {siteConfig.developer.whatsappDisplay}
              </a>
            </div>
            <div>GitHub: github.com/mohammeddevs</div>
          </div>
        );
        break;
      case "matrix":
        onSelectTheme("emerald");
        output = (
          <span className="text-emerald-400">
            Wake up, Neo... Emerald Matrix theme activated.
          </span>
        );
        break;
      case "violet":
      case "purple":
        onSelectTheme("violet");
        output = <span className="text-accent">Electric Violet theme activated.</span>;
        break;
      default:
        output = (
          <span>
            <span className="text-red-400">Command not found:</span> &quot;{cmd}&quot;. Try{" "}
            <span className="text-accent">help</span>.
          </span>
        );
    }

    const id = nextIdRef.current++;
    setEntries((prev) => [...prev, { id, command: cmd, output }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(inputValue);
    setInputValue("");
  };

  return (
    <section className="relative pt-32 pb-20 sm:pt-44 sm:pb-28 px-4 sm:px-6 max-w-6xl mx-auto w-full flex flex-col justify-center min-h-[92vh]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Copy & CTAs */}
        <div className="lg:col-span-7 space-y-7">
          {/* Live Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-card border border-white/10 text-xs font-mono text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            Available for high-impact projects
          </div>

          {/* Massive Kinetic Headline */}
          <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-[4.25rem] leading-[1.06] tracking-tight gradient-text">
            Engineering Digital Experiences That Defy Gravity
          </h1>

          {/* Concise Bio */}
          <p className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed">
            I&apos;m <span className="text-white font-medium">{siteConfig.developer.firstName}</span>{" "}
            — a full-stack software engineer &amp; systems architect crafting ultra-fast web
            applications, resilient APIs, and AI-powered products from Morocco to the world.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#work"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-accent text-[#070709] font-semibold text-sm transition-all hover:opacity-90 shadow-accent hover:-translate-y-0.5"
            >
              <span>Explore Selected Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-card text-white font-medium text-sm hover:bg-white/5 transition-all hover:-translate-y-0.5"
            >
              Start a Project
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Mini-Terminal */}
        <div className="lg:col-span-5">
          <div className="glass-card rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            {/* Terminal Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-black/50 border-b border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs font-mono text-zinc-500">mohammed@devs:~</span>
              <span className="text-[10px] font-mono text-accent px-1.5 py-0.5 rounded bg-accent-soft">
                zsh
              </span>
            </div>

            {/* Terminal Output Body */}
            <div
              ref={outputRef}
              onClick={() => inputRef.current?.focus()}
              className="p-4 h-64 sm:h-72 overflow-y-auto font-mono text-xs sm:text-[13px] leading-relaxed space-y-2 text-zinc-300 cursor-text"
            >
              {cleared ? (
                <div className="text-zinc-500">
                  Terminal cleared. Type <span className="text-accent">help</span> for commands.
                </div>
              ) : (
                <>
                  <div className="text-zinc-500">Welcome to MohammedOS v3.2.0</div>
                  <div>
                    Type <span className="text-accent font-semibold">help</span> to explore
                    available commands.
                  </div>
                </>
              )}

              {entries.map((entry) => (
                <div key={entry.id} className="pt-1">
                  <div>
                    <span className="text-accent">➜</span>{" "}
                    <span className="text-white">{entry.command}</span>
                  </div>
                  <div className="pl-3 mt-1 text-zinc-300">{entry.output}</div>
                </div>
              ))}
            </div>

            {/* Terminal Input Line */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-4 py-3 bg-black/40 border-t border-white/10 font-mono text-xs sm:text-[13px]"
            >
              <span className="text-accent font-bold">➜</span>
              <span className="text-zinc-500">~</span>
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                autoComplete="off"
                spellCheck={false}
                placeholder="type 'help', 'stack', 'matrix'..."
                className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-zinc-600"
              />
            </form>
          </div>

          {/* Quick Command Hints */}
          <div className="flex flex-wrap gap-2 mt-3 justify-center lg:justify-start">
            {quickCommands.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-400 hover:text-accent transition-colors"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
