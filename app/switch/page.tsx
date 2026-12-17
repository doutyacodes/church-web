import type { Metadata } from "next";
import { SwitchShell, SwitchAbout } from "@/components/sections/SwitchPages";

export const metadata: Metadata = {
  title: "Switch Youth | Life.Church",
  description: "Switch is the youth ministry of Life.Church for 6th–12th grade students.",
};

export default function Page() {
  return (
    <SwitchShell>
      <SwitchAbout />
    </SwitchShell>
  );
}
