import type { Metadata } from "next";
import { AdminProfiles } from "@/components/matrimony/Admin";
import { AdminShell } from "@/components/matrimony/Shells";
import { searchPeople } from "@/lib/matrimony/server/admin";

export const metadata: Metadata = {
  title: "All Profiles | Jacobite Syriac Orthodox Church",
  robots: { index: false },
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page({ searchParams }: PageProps<"/admin/profiles">) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q : "";
  return <AdminShell>{async () => <AdminProfiles query={query} {...await searchPeople(query)} />}</AdminShell>;
}
