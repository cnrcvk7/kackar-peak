import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AltitudeMeter from "@/components/AltitudeMeter";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Activities from "@/components/sections/Activities";
import Events from "@/components/sections/Events";
import SignatureExperience from "@/components/sections/SignatureExperience";
import Gallery from "@/components/sections/Gallery";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <div className="min-h-screen bg-glacier">
      <Navbar />
      <AltitudeMeter />
      <main>
        <Hero />
        <About />
        <Activities />
        <Events />
        <SignatureExperience />
        <Gallery />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}