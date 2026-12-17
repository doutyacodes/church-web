import type { Metadata } from "next";
import { CareersShell, CareersInternships } from "@/components/sections/GroupsMissionsCareers";

export const metadata: Metadata = {
  title: "Internships | Life.Church",
  description: "Life.Church internships.",
};

export default function Page() {
  return (
    <CareersShell>
      <CareersInternships />
    </CareersShell>
  );
}
