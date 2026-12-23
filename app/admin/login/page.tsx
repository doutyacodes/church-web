import type { Metadata } from "next";
import { AdminLogin } from "@/components/matrimony/Login";
import { AuthShell } from "@/components/matrimony/Shells";
import { getAccount } from "@/lib/matrimony/server/session";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Admin Login | Jacobite Syriac Orthodox Church",
  robots: { index: false },
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page() {
  if ((await getAccount())?.role === "admin") redirect("/admin");
  return (
    <AuthShell>
      <AdminLogin />
    </AuthShell>
  );
}
