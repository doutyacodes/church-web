import type { Metadata } from "next";
import { MatrimonyLogin } from "@/components/matrimony/Login";
import { AuthShell } from "@/components/matrimony/Shells";
import { nextStep } from "@/lib/matrimony/server/accounts";
import { getAccount } from "@/lib/matrimony/server/session";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Log In | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page() {
  const account = await getAccount();
  if (account && account.role !== "admin") redirect(nextStep(account));
  return (
    <AuthShell>
      <MatrimonyLogin />
    </AuthShell>
  );
}
