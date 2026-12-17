import type { Metadata } from "next";
import { WorshipShell } from "@/components/worship/WorshipShell";
import { AlbumsPage } from "@/components/worship/WorshipPages";

export const metadata: Metadata = {
  title: "Albums | Life.Church",
  description: "Browse every release from Life.Church Worship and Switch.",
};

export default function Page() {
  return (
    <WorshipShell>
      <AlbumsPage />
    </WorshipShell>
  );
}
