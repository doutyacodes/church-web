import type { Metadata } from "next";
import { GivingShell } from "@/components/giving/GivingShell";
import { WaysToGive } from "@/components/giving/WaysToGive";

export const metadata: Metadata = {
  title: "Ways to Give | Life.Church",
  description:
    "With the Life.Church app, giving is easier than ever. Make your gift recurring, use Apple Pay, and more.",
};

export default function WaysToGivePage() {
  return (
    <GivingShell>
      <WaysToGive />
    </GivingShell>
  );
}
