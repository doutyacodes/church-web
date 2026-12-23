import type { Metadata } from "next";
import { VerificationQueue } from "@/components/matrimony/Admin";
import { AdminShell } from "@/components/matrimony/Shells";
import { countByStatus, listByStatus } from "@/lib/matrimony/server/admin";

export const metadata: Metadata = {
  title: "Verifications | Jacobite Syriac Orthodox Church",
  robots: { index: false },
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page({ searchParams }: PageProps<"/admin/verifications">) {
  const { show } = await searchParams;
  const status = (["changes", "unverified", "verified"] as const).find((s) => s === show) ?? "pending";
  return (
    <AdminShell>
      {async () => {
        const [counts, people] = await Promise.all([countByStatus(), listByStatus(status)]);
        return <VerificationQueue status={status} counts={counts} people={people} />;
      }}
    </AdminShell>
  );
}
