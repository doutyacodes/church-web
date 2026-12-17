import type { Metadata } from "next";
import { KidsShell, KidsExpect } from "@/components/sections/KidsPages";

export const metadata: Metadata = {
  title: "What to Expect in LifeKids | Life.Church",
  description: "Learn what happens when you visit LifeKids.",
};

export default function Page() {
  return (
    <KidsShell>
      <KidsExpect />
    </KidsShell>
  );
}
