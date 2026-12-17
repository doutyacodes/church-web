import type { Metadata } from "next";
import { MissionsShell, MissionsUpdate } from "@/components/sections/GroupsMissionsCareers";

export const metadata: Metadata = {
  title: "Missions Update | Life.Church",
  description: "See what God is doing through your generosity.",
};

export default function Page() {
  return (
    <MissionsShell>
      <MissionsUpdate />
    </MissionsShell>
  );
}
