import type { Metadata } from "next";
import { LifeGroupsShell, LifeGroupsSearch } from "@/components/sections/GroupsMissionsCareers";

export const metadata: Metadata = {
  title: "Find a LifeGroup | Life.Church",
  description: "Search for a LifeGroup.",
};

export default function Page() {
  return (
    <LifeGroupsShell>
      <LifeGroupsSearch />
    </LifeGroupsShell>
  );
}
