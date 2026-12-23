import type { Metadata } from "next";
import { InviteStep } from "@/components/matrimony/Registration";
import { AuthShell } from "@/components/matrimony/Shells";
import { registrationStep } from "@/lib/matrimony/server/accounts";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Share the Invitation | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page() {
  const { profile } = await registrationStep("parent", "after");
  if (profile.userId || !profile.inviteCode) redirect("/matrimony/parent");
  return (
    <AuthShell>
      <InviteStep name={profile.firstName} code={profile.inviteCode} />
    </AuthShell>
  );
}
