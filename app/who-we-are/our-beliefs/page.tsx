import type { Metadata } from "next";
import { AboutShell, OurBeliefs } from "@/components/sections/AboutPages";

export const metadata: Metadata = {
  title: "Our Beliefs | Life.Church",
  description: "What Life.Church believes.",
};

export default function Page() {
  return (
    <AboutShell>
      <OurBeliefs />
    </AboutShell>
  );
}
