import type { Metadata } from "next";
import { PlainShell, ContactPage } from "@/components/sections/SinglePages";

export const metadata: Metadata = {
  title: "Contact Us | Life.Church",
  description: "How can we help?",
};

export default function Page() {
  return (
    <PlainShell>
      <ContactPage />
    </PlainShell>
  );
}
