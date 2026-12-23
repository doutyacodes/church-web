import type { Metadata } from "next";
import { VerificationPage } from "@/components/matrimony/Individual";
import { IndividualShell } from "@/components/matrimony/Shells";
import { listDocuments } from "@/lib/matrimony/server/documents";

export const metadata: Metadata = {
  title: "Verification | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return <IndividualShell>{async ({ profile }) => <VerificationPage status={profile.verification} note={profile.verificationNote} sent={await listDocuments(profile.id)} />}</IndividualShell>;
}
