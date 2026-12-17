import type { Metadata } from "next";
import { PlainShell, NewHerePage } from "@/components/sections/SinglePages";

export const metadata: Metadata = {
  title: "New to Life.Church? | Life.Church",
  description: "Tell us about yourself.",
};

export default function Page() {
  return (
    <PlainShell>
      <NewHerePage />
    </PlainShell>
  );
}
