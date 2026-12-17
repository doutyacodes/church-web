import type { Metadata } from "next";
import { CareersShell, CareersCulture } from "@/components/sections/GroupsMissionsCareers";

export const metadata: Metadata = {
  title: "Our Culture | Life.Church",
  description: "How we care for our team.",
};

export default function Page() {
  return (
    <CareersShell>
      <CareersCulture />
    </CareersShell>
  );
}
