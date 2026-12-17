import type { Metadata } from "next";
import { WorshipShell } from "@/components/worship/WorshipShell";
import { SwitchPage } from "@/components/worship/WorshipPages";

export const metadata: Metadata = {
  title: "Listen to Music from Life.Church Switch | Life.Church",
  description: "Life.Church Switch is a collective of worship pastors creating modern music.",
};

export default function Page() {
  return (
    <WorshipShell>
      <SwitchPage />
    </WorshipShell>
  );
}
