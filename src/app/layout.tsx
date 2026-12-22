import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.brand.title} — Engineering Digital Experiences`,
  description:
    "Full-stack software engineer & systems architect crafting ultra-fast web applications, resilient APIs, and AI-powered products from Morocco to the world. Creator of TANKECH (www.tankech.tech) and Zaki Tours (www.zakitours.com).",
  keywords: [
    "Mohammed Devs",
    "Ait Allal Mohammed",
    "Full-Stack Engineer Morocco",
    "Next.js Developer",
    "TypeScript",
    "TANKECH",
    "Zaki Tours",
    "AI Engineering",
  ],
  authors: [{ name: siteConfig.developer.fullName }],
  openGraph: {
    title: `${siteConfig.brand.title} — Engineering Digital Experiences`,
    description:
      "Full-stack software engineer & systems architect building high-performance platforms including TANKECH and Zaki Tours.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans bg-obsidian text-zinc-200 antialiased min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
