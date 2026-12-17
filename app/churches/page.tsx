import type { Metadata } from "next";
import { PlainShell, ChurchesPage } from "@/components/sections/SinglePages";

export const metadata: Metadata = {
  title: "Free Resources for Churches | Life.Church",
  description: "Created for churches, by churches.",
};

export default function Page() {
  return (
    <PlainShell>
      <ChurchesPage />
    </PlainShell>
  );
}
