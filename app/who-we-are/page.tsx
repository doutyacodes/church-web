import type { Metadata } from "next";
import { AboutShell, WhoWeAre } from "@/components/sections/AboutPages";

export const metadata: Metadata = {
  title: "Who We Are | Life.Church",
  description: "Our mission is to lead people to become fully devoted followers of Christ.",
};

export default function Page() {
  return (
    <AboutShell>
      <WhoWeAre />
    </AboutShell>
  );
}
