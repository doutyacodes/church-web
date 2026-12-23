import type { Metadata } from "next";
import { DetailsStep } from "@/components/matrimony/Registration";
import { AuthShell } from "@/components/matrimony/Shells";
import { registrationStep, toDetails } from "@/lib/matrimony/server/accounts";

export const metadata: Metadata = {
  title: "Your Details | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page() {
  const me = await registrationStep("individual", "details");
  return (
    <AuthShell>
      <DetailsStep kind="individual" details={toDetails(me.profile)} />
    </AuthShell>
  );
}
