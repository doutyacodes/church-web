import type { Metadata } from "next";
import { PlainShell, LegalPage } from "@/components/sections/SinglePages";

export const metadata: Metadata = {
  title: "Privacy Policy | Life.Church",
  description: "How we collect, use, and protect your information.",
};

const blocks = [
    { heading: "Information we collect", body: "We collect information you give us directly, such as your name and email when you contact us, along with basic usage data when you visit the site." },
    { heading: "How we use it", body: "We use your information to respond to you, improve our services, and share updates you have asked to receive." },
    { heading: "Sharing", body: "We do not sell personal information. We share it only with service providers who help us operate, and as required by law." },
    { heading: "Your choices", body: "You may ask to access, correct, or delete your information at any time by contacting us." },
];

export default function Page() {
  return (
    <PlainShell>
      <LegalPage title="Privacy Policy" subtitle="How we collect, use, and protect your information." blocks={blocks} />
    </PlainShell>
  );
}
