import type { Metadata } from "next";
import { MissionsShell, MissionsAbout } from "@/components/sections/GroupsMissionsCareers";

export const metadata: Metadata = {
  title: "Missions | Life.Church",
  description: "Bringing hope and healing to people everywhere.",
};

export default function Page() {
  return (
    <MissionsShell>
      <MissionsAbout />
    </MissionsShell>
  );
}
