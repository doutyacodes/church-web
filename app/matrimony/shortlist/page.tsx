import type { Metadata } from "next";
import { IndividualShortlist } from "@/components/matrimony/Individual";
import { MatchesLocked } from "@/components/matrimony/Matches";
import { IndividualShell } from "@/components/matrimony/Shells";
import { listShortlist } from "@/lib/matrimony/server/matches";

export const metadata: Metadata = {
  title: "Shortlist | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return (
    <IndividualShell>
      {async (me) => {
        const [mine, parents] = await Promise.all([listShortlist(me, "individual"), listShortlist(me, "parent")]);
        return mine && parents ? <IndividualShortlist mine={mine} parents={parents} /> : <MatchesLocked viewer="individual" name={me.profile.firstName} joined />;
      }}
    </IndividualShell>
  );
}
