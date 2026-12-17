import type { Metadata } from "next";
import { KidsShell, KidsParents } from "@/components/sections/KidsPages";

export const metadata: Metadata = {
  title: "Parents | Life.Church",
  description: "Resources and ways to connect on the parenting journey.",
};

export default function Page() {
  return (
    <KidsShell>
      <KidsParents />
    </KidsShell>
  );
}
