import type { Metadata } from "next";
import { CareersShell, CareersHome } from "@/components/sections/GroupsMissionsCareers";

export const metadata: Metadata = {
  title: "Explore Open Roles | Life.Church Careers | Life.Church",
  description: "Turn your passion into purpose.",
};

export default function Page() {
  return (
    <CareersShell>
      <CareersHome />
    </CareersShell>
  );
}
