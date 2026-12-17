import type { Metadata } from "next";
import { KidsShell, KidsWatch } from "@/components/sections/KidsPages";

export const metadata: Metadata = {
  title: "Watch LifeKids Media | Life.Church",
  description: "Explore the lessons your kids watch every weekend.",
};

export default function Page() {
  return (
    <KidsShell>
      <KidsWatch />
    </KidsShell>
  );
}
