import type { Metadata } from "next";
import { PlainShell, ToolsPage } from "@/components/sections/SinglePages";

export const metadata: Metadata = {
  title: "Tools for Growth | Life.Church",
  description: "Apps and resources to help you seek God during the week.",
};

export default function Page() {
  return (
    <PlainShell>
      <ToolsPage />
    </PlainShell>
  );
}
