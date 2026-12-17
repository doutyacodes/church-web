import type { Metadata } from "next";
import { KidsShell, KidsAbout } from "@/components/sections/KidsPages";

export const metadata: Metadata = {
  title: "LifeKids | Life.Church",
  description: "LifeKids is the children’s ministry of Life.Church for kids from birth–6th grade.",
};

export default function Page() {
  return (
    <KidsShell>
      <KidsAbout />
    </KidsShell>
  );
}
