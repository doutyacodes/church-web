import type { Metadata } from "next";
import { MissionsShell, MissionsGlobal } from "@/components/sections/GroupsMissionsCareers";

export const metadata: Metadata = {
  title: "Global Missions | Life.Church",
  description: "Partnering around the world.",
};

export default function Page() {
  return (
    <MissionsShell>
      <MissionsGlobal />
    </MissionsShell>
  );
}
