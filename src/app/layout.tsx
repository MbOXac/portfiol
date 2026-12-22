import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.developer.name} — Développeur Web & Mobile Sur-Mesure au Maroc`,
  description:
    "Conception de sites web vitrines haute performance et d'applications mobiles Flutter & Firebase pour entreprises au Maroc (BTP, tourisme, hôtels, restaurants, cliniques, commerces).",
  keywords: [
    "Développeur Web Maroc",
    "Développeur Mobile Flutter",
    "Création site web Casablanca",
    "Site vitrine BTP Maroc",
    "Site web agence de voyage Maroc",
    "Next.js Maroc",
    "Firebase Flutter",
    "Devis site web professionnel Maroc",
  ],
  authors: [{ name: siteConfig.developer.name }],
  openGraph: {
    title: `${siteConfig.developer.name} | Développeur Web & Mobile — Maroc`,
    description:
      "Des sites web rapides et crédibles et des applications mobiles sur-mesure pour développer votre activité au Maroc.",
    locale: "fr_MA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${jakarta.variable} ${jetbrains.variable} font-sans bg-sand-100 text-ink antialiased selection:bg-terracotta selection:text-white min-h-screen flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
