import type { Metadata } from "next";
import { WorshipShell } from "@/components/worship/WorshipShell";
import { WhatIsWorship } from "@/components/worship/WorshipPages";

export const metadata: Metadata = {
  title: "What Is Worship? | Life.Church",
  description: "Worship isn’t just the songs we sing. It’s our way of life.",
};

export default function Page() {
  return (
    <WorshipShell>
      <WhatIsWorship />
    </WorshipShell>
  );
}
