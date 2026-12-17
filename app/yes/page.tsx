import type { Metadata } from "next";
import { PlainShell, YesPage } from "@/components/sections/SinglePages";

export const metadata: Metadata = {
  title: "You Said Yes | Life.Church",
  description: "If you recently said yes to following Jesus, we have free resources just for you.",
};

export default function Page() {
  return (
    <PlainShell>
      <YesPage />
    </PlainShell>
  );
}
