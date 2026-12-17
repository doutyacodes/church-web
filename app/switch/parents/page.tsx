import type { Metadata } from "next";
import { SwitchShell, SwitchParents } from "@/components/sections/SwitchPages";

export const metadata: Metadata = {
  title: "Parents | Life.Church",
  description: "Resources for parents of students.",
};

export default function Page() {
  return (
    <SwitchShell>
      <SwitchParents />
    </SwitchShell>
  );
}
