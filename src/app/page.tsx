import React from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Process } from "@/components/Process";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-sand-100 selection:bg-terracotta selection:text-white">
      <Header />

      <main className="flex-grow">
        <Hero />
        <Marquee />
        <Services />
        <Projects />
        <Process />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
