import type { Metadata } from "next";
import { LifeGroupsShell, LifeGroupsAbout } from "@/components/sections/GroupsMissionsCareers";

export const metadata: Metadata = {
  title: "LifeGroups | Life.Church",
  description: "Find your people. Join a LifeGroup.",
};

export default function Page() {
  return (
    <LifeGroupsShell>
      <LifeGroupsAbout />
    </LifeGroupsShell>
  );
}
