import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#FDFBF7",
          100: "#FBF9F5",
          200: "#F4EFE6",
          300: "#E6DDCF",
          400: "#D3C5B1",
          800: "#24201E",
          900: "#1A1716",
        },
        ink: {
          DEFAULT: "#1A1817",
          card: "#221F1E",
          muted: "#6B6561",
          subtle: "#9E9690",
        },
        terracotta: {
          DEFAULT: "#C85A32",
          hover: "#B64E28",
          light: "#F9EFEA",
          dark: "#9E3C1B",
        },
        zellige: {
          DEFAULT: "#0D5C46",
          hover: "#0A4937",
          light: "#E6F3EF",
          dark: "#063629",
        },
        gold: {
          DEFAULT: "#C5A059",
          light: "#F8F4EA",
          dark: "#967533",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-jakarta)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        "marquee-reverse": "marquee-reverse 35s linear infinite",
        "pulse-subtle": "pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
