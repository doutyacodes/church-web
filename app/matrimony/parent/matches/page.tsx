import type { Metadata } from "next";
import { MatchSearch, MatchesLocked } from "@/components/matrimony/Matches";
import { ParentShell } from "@/components/matrimony/Shells";
import { PAGE_SIZE, readFilters, searchMatches } from "@/lib/matrimony/server/matches";

export const metadata: Metadata = {
  title: "Matches | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page({ searchParams }: PageProps<"/matrimony/parent/matches">) {
  const params = await searchParams;
  const filters = readFilters(params);
  const limit = Math.min(Math.max(Number(params.show) || PAGE_SIZE, PAGE_SIZE), 500);
  return (
    <ParentShell>
      {async (me) => {
        const found = await searchMatches(me, filters, limit);
        return found
          ? <MatchSearch viewer="parent" name={me.profile.firstName} filters={filters} pageSize={PAGE_SIZE} {...found} />
          : <MatchesLocked viewer="parent" name={me.profile.firstName} joined={!!me.profile.userId} />;
      }}
    </ParentShell>
  );
}
