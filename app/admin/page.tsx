import type { Metadata } from "next";
import { AdminDashboard } from "@/components/matrimony/Admin";
import { AdminShell } from "@/components/matrimony/Shells";
import { countByStatus, listByStatus } from "@/lib/matrimony/server/admin";

export const metadata: Metadata = {
  title: "Matrimony Admin | Jacobite Syriac Orthodox Church",
  robots: { index: false },
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return (
    <AdminShell>
      {async () => {
        const [counts, waiting] = await Promise.all([countByStatus(), listByStatus("pending", 5)]);
        return <AdminDashboard counts={counts} waiting={waiting} />;
      }}
    </AdminShell>
  );
}
