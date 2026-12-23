import type { Metadata } from "next";
import { PaymentStep } from "@/components/matrimony/Registration";
import { AuthShell } from "@/components/matrimony/Shells";
import { registrationStep } from "@/lib/matrimony/server/accounts";

export const metadata: Metadata = {
  title: "Payment | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page() {
  await registrationStep("individual", "payment");
  return (
    <AuthShell>
      <PaymentStep kind="individual" />
    </AuthShell>
  );
}
