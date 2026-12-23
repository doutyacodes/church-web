import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CommunityView } from "@/components/community/CommunityView";

export const metadata: Metadata = {
  title: "Community & Fellowships | Jacobite Syriac Orthodox Church",
  description:
    "Explore the Youth Association, Malankara Jacobite Syrian Sunday School Association (MJSSA), Martha Mariyam Vanitha Samajam, and the official Church Matrimony portal.",
};

export default function CommunityPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-white">
        <CommunityView />
      </main>
      <Footer />
    </>
  );
}
