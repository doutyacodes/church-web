import type { Metadata } from "next";
import { MatchesLocked } from "@/components/matrimony/Matches";
import { ParentShortlist } from "@/components/matrimony/Parent";
import { ParentShell } from "@/components/matrimony/Shells";
import { listShortlist } from "@/lib/matrimony/server/matches";

export const metadata: Metadata = {
  title: "Shortlist | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return (
    <ParentShell>
      {async (me) => {
        const matches = await listShortlist(me, "parent");
        return matches ? <ParentShortlist name={me.profile.firstName} matches={matches} /> : <MatchesLocked viewer="parent" name={me.profile.firstName} joined={!!me.profile.userId} />;
      }}
    </ParentShell>
  );
}
