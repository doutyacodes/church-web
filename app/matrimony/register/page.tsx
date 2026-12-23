import type { Metadata } from "next";
import { RegisterChoice } from "@/components/matrimony/Registration";
import { AuthShell } from "@/components/matrimony/Shells";

export const metadata: Metadata = {
  title: "Register | Jacobite Syriac Orthodox Church",
};

export default function Page() {
  return (
    <AuthShell>
      <RegisterChoice />
    </AuthShell>
  );
}
