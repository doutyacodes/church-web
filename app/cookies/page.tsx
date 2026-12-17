import type { Metadata } from "next";
import { PlainShell, LegalPage } from "@/components/sections/SinglePages";

export const metadata: Metadata = {
  title: "Cookie Preferences | Life.Church",
  description: "Choose how we use cookies on this site.",
};

const blocks = [
    { heading: "Essential", body: "Required for the site to work. These are always on." },
    { heading: "Analytics", body: "Help us understand how the site is used so we can improve it." },
    { heading: "Personalization", body: "Remember your preferences, such as your preferred campus." },
];

export default function Page() {
  return (
    <PlainShell>
      <LegalPage title="Cookie Preferences" subtitle="Choose how we use cookies on this site." blocks={blocks} />
    </PlainShell>
  );
}
