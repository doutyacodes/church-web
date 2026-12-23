import type { Metadata } from "next";
import { AddParentsStep } from "@/components/matrimony/Registration";
import { AuthShell } from "@/components/matrimony/Shells";
import { listParents, registrationStep } from "@/lib/matrimony/server/accounts";

export const metadata: Metadata = {
  title: "Add Your Parents | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page() {
  const me = await registrationStep("individual", "after");
  return (
    <AuthShell>
      <AddParentsStep parents={await listParents(me)} />
    </AuthShell>
  );
}
