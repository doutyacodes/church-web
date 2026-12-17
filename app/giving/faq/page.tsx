import type { Metadata } from "next";
import { GivingShell } from "@/components/giving/GivingShell";
import { GivingFaq } from "@/components/giving/GivingFaq";

export const metadata: Metadata = {
  title: "Giving FAQs | Life.Church",
  description: "Giving is more than a transaction. It’s a spiritual practice.",
};

export default function GivingFaqPage() {
  return (
    <GivingShell>
      <GivingFaq />
    </GivingShell>
  );
}
