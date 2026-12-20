import React from "react";
import Navbar from "@/app/_components/Navbar";
import HeroSection from "@/app/_components/HeroSection";
import Showcase from "@/app/_components/Showcase";
import Philosophy from "@/app/_components/Philosophy";
import Pricing from "@/app/_components/Pricing";
import Footer from "@/app/_components/Footer";

export default function HomePage() {
  return (
    <div className="bg-nox-black text-nox-white antialiased min-h-screen overflow-x-clip">
      <div className="fixed top-0 left-[8%] w-[1px] h-screen bg-gradient-to-b from-white/10 via-transparent to-transparent z-10 pointer-events-none" />
      <div className="fixed top-0 right-[8%] w-[1px] h-screen bg-gradient-to-b from-white/10 via-transparent to-transparent z-10 pointer-events-none" />

      <Navbar />
      <HeroSection />
      <Showcase />
      <Philosophy />
      <Pricing />
      <Footer />
    </div>
  );
}
