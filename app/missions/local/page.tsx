import type { Metadata } from "next";
import { MissionsShell, MissionsLocal } from "@/components/sections/GroupsMissionsCareers";

export const metadata: Metadata = {
  title: "Local Missions | Life.Church",
  description: "Transforming our cities.",
};

export default function Page() {
  return (
    <MissionsShell>
      <MissionsLocal />
    </MissionsShell>
  );
}
