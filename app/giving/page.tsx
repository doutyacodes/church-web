import type { Metadata } from "next";
import { GivingShell } from "@/components/giving/GivingShell";
import { WhyGive } from "@/components/giving/WhyGive";

export const metadata: Metadata = {
  title: "Giving | Life.Church",
  description:
    "You can support the work Life.Church is doing in your community and around the world.",
};

export default function GivingPage() {
  return (
    <GivingShell>
      <WhyGive />
    </GivingShell>
  );
}
