import type { Metadata } from "next";
import { MatchSearch, MatchesLocked } from "@/components/matrimony/Matches";
import { IndividualShell } from "@/components/matrimony/Shells";
import { PAGE_SIZE, readFilters, searchMatches } from "@/lib/matrimony/server/matches";

export const metadata: Metadata = {
  title: "Your Matches | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page({ searchParams }: PageProps<"/matrimony/matches">) {
  const params = await searchParams;
  const filters = readFilters(params);
  const limit = Math.min(Math.max(Number(params.show) || PAGE_SIZE, PAGE_SIZE), 500);
  return (
    <IndividualShell>
      {async (me) => {
        const found = await searchMatches(me, filters, limit);
        return found
          ? <MatchSearch viewer="individual" name={me.profile.firstName} filters={filters} pageSize={PAGE_SIZE} {...found} />
          : <MatchesLocked viewer="individual" name={me.profile.firstName} joined={!!me.profile.userId} />;
      }}
    </IndividualShell>
  );
}
