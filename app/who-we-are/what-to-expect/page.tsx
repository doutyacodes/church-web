import type { Metadata } from "next";
import { AboutShell, WhatToExpect } from "@/components/sections/AboutPages";

export const metadata: Metadata = {
  title: "What to Expect | Life.Church",
  description: "Everyone’s invited! Here’s what to expect at Life.Church.",
};

export default function Page() {
  return (
    <AboutShell>
      <WhatToExpect />
    </AboutShell>
  );
}
