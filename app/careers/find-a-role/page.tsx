import type { Metadata } from "next";
import { CareersShell, CareersRoles } from "@/components/sections/GroupsMissionsCareers";

export const metadata: Metadata = {
  title: "Find Your Role | Life.Church",
  description: "Explore open roles.",
};

export default function Page() {
  return (
    <CareersShell>
      <CareersRoles />
    </CareersShell>
  );
}
