import React from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { HomeSections } from "@/components/HomeSections";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 w-full">
        <HeroSection />
        <HomeSections />
      </main>
      <Footer />
    </div>
  );
}
