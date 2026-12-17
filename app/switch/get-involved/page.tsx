import type { Metadata } from "next";
import { SwitchShell, SwitchInvolved } from "@/components/sections/SwitchPages";

export const metadata: Metadata = {
  title: "Get Involved at Switch | Life.Church",
  description: "Discover all the ways to get involved with Switch.",
};

export default function Page() {
  return (
    <SwitchShell>
      <SwitchInvolved />
    </SwitchShell>
  );
}
