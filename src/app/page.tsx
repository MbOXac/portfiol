import React from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-sand-100 selection:bg-terracotta selection:text-white">
      {/* Fixed Sticky Header */}
      <Header />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: Marquee scrolling keywords */}
        <Marquee />

        {/* Section 3: Services (3 numbered blocks 01, 02, 03) */}
        <Services />

        {/* Section 4: Réalisations (Dark contrast section: TANKECH & App Touristique) */}
        <Projects />

        {/* Section 5: Contact & WhatsApp Lead Generator */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
