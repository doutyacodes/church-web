import type { Metadata } from "next";
import { AccountStep } from "@/components/matrimony/Registration";
import { AuthShell } from "@/components/matrimony/Shells";

export const metadata: Metadata = {
  title: "Create Your Parent Account | Jacobite Syriac Orthodox Church",
};

export default function Page() {
  return (
    <AuthShell>
      <AccountStep kind="parent" />
    </AuthShell>
  );
}
