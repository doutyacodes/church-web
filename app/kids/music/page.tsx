import type { Metadata } from "next";
import { KidsShell, KidsMusic } from "@/components/sections/KidsPages";

export const metadata: Metadata = {
  title: "LifeKids Music | Life.Church",
  description: "Sing along with Mr. Music.",
};

export default function Page() {
  return (
    <KidsShell>
      <KidsMusic />
    </KidsShell>
  );
}
