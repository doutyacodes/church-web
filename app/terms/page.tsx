import type { Metadata } from "next";
import { PlainShell, LegalPage } from "@/components/sections/SinglePages";

export const metadata: Metadata = {
  title: "Terms of Use | Life.Church",
  description: "Please read these terms before using this website.",
};

const blocks = [
    { heading: "Acceptance", body: "By using this website you agree to these terms and to any policies referenced here." },
    { heading: "Use of content", body: "Content is provided for personal, non-commercial use. Please do not copy or redistribute it without permission." },
    { heading: "Disclaimers", body: "The site is provided as is, and we make no warranties about availability or accuracy." },
    { heading: "Changes", body: "We may update these terms from time to time. Continued use means you accept the updated terms." },
];

export default function Page() {
  return (
    <PlainShell>
      <LegalPage title="Terms of Use" subtitle="Please read these terms before using this website." blocks={blocks} />
    </PlainShell>
  );
}
