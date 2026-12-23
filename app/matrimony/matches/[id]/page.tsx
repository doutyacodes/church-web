import type { Metadata } from "next";
import { MatchProfile, MatchesLocked, NoSuchMatch } from "@/components/matrimony/Matches";
import { IndividualShell } from "@/components/matrimony/Shells";
import { getMatch } from "@/lib/matrimony/server/matches";

export const metadata: Metadata = {
  title: "Match Profile | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page({ params }: PageProps<"/matrimony/matches/[id]">) {
  const { id } = await params;
  return (
    <IndividualShell>
      {async (me) => {
        const person = await getMatch(me, id);
        if (person === "locked") return <MatchesLocked viewer="individual" name={me.profile.firstName} joined={!!me.profile.userId} />;
        return person ? <MatchProfile person={person} viewer="individual" name={me.profile.firstName} /> : <NoSuchMatch viewer="individual" />;
      }}
    </IndividualShell>
  );
}
