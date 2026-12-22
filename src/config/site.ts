export type AccentTheme = "violet" | "cyan" | "emerald";

export type ProjectCategory = "all" | "fullstack" | "ai" | "systems" | "ui";

export type ProjectVisualType =
  | "tankech"
  | "zakitours"
  | "pulseflow"
  | "kinetik"
  | "sentinel"
  | "obsidian"
  | "documind"
  | "syncboard";

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  year: string;
  domain?: string;
  demoUrl?: string;
  githubUrl?: string;
  summary: string;
  problem: string;
  solution: string;
  metrics: string[];
  tech: string[];
  visualGradient: string;
  visualType: ProjectVisualType;
}

export interface TimelineItem {
  role: string;
  period: string;
  organization: string;
  summary: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  highlighted?: boolean;
  description: string;
  location: string;
}

export const siteConfig = {
  brand: {
    monogram: "M/",
    prefix: "mohammed",
    suffix: ".dev",
    title: "Mohammed Devs",
  },
  developer: {
    firstName: "Mohammed",
    fullName: "Ait Allal Mohammed",
    roleLine: "Full-Stack Engineer • AI Builder • Performance Obsessed",
    email: "aitallalmohamed293@gmail.com",
    whatsappNumber: "212654942493",
    whatsappDisplay: "+212 6 54 94 24 93",
    githubUrl: "https://github.com/mohammeddevs",
    linkedinUrl: "https://linkedin.com",
    city: "Meknes, Morocco",
    coordinates: "33.8935° N, 5.5473° W",
    timezone: "Africa/Casablanca",
  },
  whatsappDefaultMessage:
    "Hello Mohammed, I saw your portfolio and would love to discuss a project.",
  techStack: [
    "React 19",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "Go (Golang)",
    "PostgreSQL",
    "Docker",
    "AI / LLMs",
    "Tailwind CSS",
  ],
  currentlyBuilding: {
    title: "PulseFlow AI Studio",
    version: "v0.8",
    stage: "Private Beta",
    description:
      "A visual node-based orchestrator for multi-agent LLM workflows with real-time token telemetry and edge caching.",
  },
  projects: [
    {
      id: "tankech",
      title: "TANKECH",
      category: "fullstack",
      categoryLabel: "Full-Stack / SaaS",
      year: "2026",
      domain: "www.tankech.tech",
      demoUrl: "https://www.tankech.tech",
      githubUrl: "https://github.com/mohammeddevs",
      summary:
        "Modern digital platform & tech solutions hub engineered for speed, clarity, and scalable web delivery.",
      problem:
        "Businesses and creators needed a sharp, high-converting digital presence backed by reliable full-stack engineering.",
      solution:
        "Built a responsive, performance-first web architecture with modern UI patterns, SEO optimization, and fast edge deployment.",
      metrics: ["Live on www.tankech.tech", "Sub-second load times", "Responsive UI"],
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      visualGradient: "from-violet-600/25 via-fuchsia-600/10 to-transparent",
      visualType: "tankech",
    },
    {
      id: "zakitours",
      title: "Zaki Tours & Adventures",
      category: "fullstack",
      categoryLabel: "Full-Stack / Travel",
      year: "2025",
      domain: "www.zakitours.com",
      demoUrl: "https://www.zakitours.com",
      githubUrl: "https://github.com/mohammeddevs",
      summary:
        "Full-featured Moroccan desert tours & adventure booking platform with curated itineraries and instant inquiry flow.",
      problem:
        "Travelers booking Sahara excursions needed a trustworthy, visually immersive experience that works effortlessly on mobile.",
      solution:
        "Designed and developed a fast, SEO-friendly tourism platform with rich destination pages, structured packages, and direct booking.",
      metrics: ["Live on www.zakitours.com", "Mobile-first UX", "Direct booking flow"],
      tech: ["React", "Next.js", "Tailwind CSS", "Vercel"],
      visualGradient: "from-amber-500/20 via-purple-600/15 to-transparent",
      visualType: "zakitours",
    },
    {
      id: "pulseflow",
      title: "PulseFlow AI Orchestrator",
      category: "ai",
      categoryLabel: "AI & Automation",
      year: "2026",
      summary:
        "Visual node-based workflow builder for multi-agent LLM pipelines with streaming observability.",
      problem:
        "Engineering teams struggled to debug non-deterministic AI chains and monitor token costs across multiple providers.",
      solution:
        "Built a real-time graph engine in React Flow + Go edge workers with instant trace playback and semantic caching.",
      metrics: ["62% lower API latency", "$14k/mo saved in tokens", "1.8k active builders"],
      tech: ["Next.js", "TypeScript", "Go", "Redis", "OpenAI API"],
      visualGradient: "from-cyan-500/20 via-blue-600/10 to-transparent",
      visualType: "pulseflow",
    },
    {
      id: "kinetik-pay",
      title: "Kinetik Pay Ledger",
      category: "fullstack",
      categoryLabel: "Full-Stack",
      year: "2025",
      summary:
        "Multi-currency fintech dashboard and double-entry ledger engine processing real-time payouts.",
      problem:
        "Legacy payout platforms lacked instant reconciliation and clean developer webhooks.",
      solution:
        "Architected an idempotent PostgreSQL ledger with Next.js App Router, Stripe Connect, and live SSE event streams.",
      metrics: ["$4.2M processed", "99.99% uptime", "<85ms API p95"],
      tech: ["React", "Node.js", "PostgreSQL", "Docker", "Tailwind"],
      visualGradient: "from-violet-500/20 via-purple-600/10 to-transparent",
      visualType: "kinetik",
    },
    {
      id: "sentinel-gw",
      title: "Sentinel Edge Gateway",
      category: "systems",
      categoryLabel: "Systems/API",
      year: "2025",
      summary:
        "Ultra-lightweight API rate limiter and DDoS shield written in Go with sub-millisecond overhead.",
      problem:
        "High-traffic microservices suffered cascading failures during sudden bot spikes.",
      solution:
        "Developed a distributed sliding-window rate limiter backed by Redis Lua scripts and eBPF-inspired routing rules.",
      metrics: ["120k req/sec sustained", "0.4ms added latency", "Zero downtime deploys"],
      tech: ["Go", "Redis", "Docker", "Prometheus", "gRPC"],
      visualGradient: "from-emerald-500/20 via-teal-600/10 to-transparent",
      visualType: "sentinel",
    },
    {
      id: "obsidian-ui",
      title: "Obsidian Design System",
      category: "ui",
      categoryLabel: "Creative UI",
      year: "2025",
      summary:
        "Accessible, keyboard-first React component library featuring smooth spring physics and dark glass tokens.",
      problem:
        "Product teams wasted weeks rebuilding modals, command palettes, and focus traps from scratch.",
      solution:
        "Crafted 40+ headless, themeable primitives with full WAI-ARIA compliance and zero runtime CSS overhead.",
      metrics: ["950+ GitHub stars", "4.2k weekly downloads", "100 Lighthouse score"],
      tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      visualGradient: "from-cyan-500/20 via-zinc-500/10 to-transparent",
      visualType: "obsidian",
    },
    {
      id: "documind",
      title: "DocuMind RAG Engine",
      category: "ai",
      categoryLabel: "AI & Automation",
      year: "2024",
      summary:
        "Instant enterprise knowledge search powered by hybrid vector embeddings and citation verification.",
      problem:
        "Internal teams spent hours searching fragmented PDFs, Notion docs, and Slack threads.",
      solution:
        "Engineered a Python + pgvector ingestion pipeline with hybrid BM25 + dense retrieval and inline source citations.",
      metrics: ["94% answer accuracy", "10x faster onboarding", "500k+ indexed docs"],
      tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "React"],
      visualGradient: "from-sky-500/20 via-indigo-600/10 to-transparent",
      visualType: "documind",
    },
    {
      id: "syncboard",
      title: "SyncBoard Live",
      category: "fullstack",
      categoryLabel: "Full-Stack",
      year: "2024",
      summary:
        "Multiplayer engineering sprint board with live cursors, CRDT state sync, and offline-first speed.",
      problem:
        "Traditional project trackers felt sluggish and caused merge conflicts in remote standups.",
      solution:
        "Combined Yjs CRDTs over WebSockets with IndexedDB persistence for instant local mutations.",
      metrics: ["<20ms sync latency", "Offline-first PWA", "Zero state conflicts"],
      tech: ["TypeScript", "Next.js", "WebSockets", "Yjs", "PostgreSQL"],
      visualGradient: "from-amber-500/15 via-rose-500/10 to-transparent",
      visualType: "syncboard",
    },
  ] as Project[],
  timeline: [
    {
      role: "Full-Stack Engineer & Freelancer",
      period: "2024 — Present",
      organization: "Mohammed Devs • TANKECH (www.tankech.tech)",
      summary:
        "Building scalable web platforms, SaaS applications, and modern UI systems for clients including TANKECH (www.tankech.tech) and Zaki Tours & Adventures (www.zakitours.com).",
    },
  ] as TimelineItem[],
  education: [
    {
      degree: "Cycle d'Ingénieur (Engineering Cycle)",
      institution: "FSTE Errachidia",
      highlighted: true,
      description:
        "Faculty of Sciences & Techniques — Advanced software engineering, systems architecture, algorithms, and full-stack development.",
      location: "Errachidia, Morocco",
    },
    {
      degree: "Bachelor's Degree",
      institution: "FSTE Errachidia",
      highlighted: false,
      description:
        "Faculty of Sciences & Techniques — Core computer science foundations, data structures, databases, and web engineering.",
      location: "Errachidia, Morocco",
    },
  ] as EducationItem[],
};
