import type { Metadata } from "next";
import { PlainShell, ChristmasPage } from "@/components/sections/SinglePages";

export const metadata: Metadata = {
  title: "Celebrate Christmas at Life.Church | Life.Church",
  description: "Find service times at your location.",
};

export default function Page() {
  return (
    <PlainShell>
      <ChristmasPage />
    </PlainShell>
  );
}
