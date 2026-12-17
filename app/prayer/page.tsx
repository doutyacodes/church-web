import type { Metadata } from "next";
import { PlainShell, PrayerPage } from "@/components/sections/SinglePages";

export const metadata: Metadata = {
  title: "Ask for Prayer | Life.Church",
  description: "We’d love to pray with you.",
};

export default function Page() {
  return (
    <PlainShell>
      <PrayerPage />
    </PlainShell>
  );
}
