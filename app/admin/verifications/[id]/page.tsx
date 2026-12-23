import type { Metadata } from "next";
import { NoSuchPerson, ReviewProfile } from "@/components/matrimony/Admin";
import { AdminShell } from "@/components/matrimony/Shells";
import { getPerson } from "@/lib/matrimony/server/admin";

export const metadata: Metadata = {
  title: "Review a Profile | Jacobite Syriac Orthodox Church",
  robots: { index: false },
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page({ params }: PageProps<"/admin/verifications/[id]">) {
  const { id } = await params;
  return (
    <AdminShell>
      {async () => {
        const person = await getPerson(id);
        return person ? <ReviewProfile key={id} person={person} /> : <NoSuchPerson />;
      }}
    </AdminShell>
  );
}
