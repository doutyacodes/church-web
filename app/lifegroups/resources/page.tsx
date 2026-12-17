import type { Metadata } from "next";
import { LifeGroupsShell, LifeGroupsResources } from "@/components/sections/GroupsMissionsCareers";

export const metadata: Metadata = {
  title: "Resources for LifeGroups | Life.Church",
  description: "Everything your group needs to go deeper.",
};

export default function Page() {
  return (
    <LifeGroupsShell>
      <LifeGroupsResources />
    </LifeGroupsShell>
  );
}
