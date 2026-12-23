import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JacobiteMediaHub } from "@/components/media/JacobiteMediaHub";

export const metadata: Metadata = {
  title: "Media, Live Broadcasts & Sacred Archives | Jacobite Syriac Orthodox Church",
  description:
    "Watch Holy Qurbana and Malankara Vision broadcasts, explore Syriac Orthodox prayers and devotional hymns, access the Peshitta Bible and Our Saints, and browse our ecclesiastical gallery.",
};

export default function MediaPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <JacobiteMediaHub />
      </main>
      <Footer />
    </div>
  );
}
