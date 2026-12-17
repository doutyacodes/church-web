import type { Metadata } from "next";
import { PlainShell, ServingPage } from "@/components/sections/SinglePages";

export const metadata: Metadata = {
  title: "Serving | Life.Church",
  description: "Explore in-person or digital serving opportunities.",
};

export default function Page() {
  return (
    <PlainShell>
      <ServingPage />
    </PlainShell>
  );
}
