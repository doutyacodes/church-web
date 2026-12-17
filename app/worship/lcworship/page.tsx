import type { Metadata } from "next";
import { WorshipShell } from "@/components/worship/WorshipShell";
import { LcWorshipPage } from "@/components/worship/WorshipPages";

export const metadata: Metadata = {
  title: "Listen to Music from Life.Church Worship | Life.Church",
  description: "Life.Church Worship’s latest album is here.",
};

export default function Page() {
  return (
    <WorshipShell>
      <LcWorshipPage />
    </WorshipShell>
  );
}
