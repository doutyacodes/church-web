import type { Metadata } from "next";
import { IndividualShell } from "@/components/matrimony/Shells";
import { TestsComplete } from "@/components/matrimony/Tests";
import { listParents, testsDone } from "@/lib/matrimony/server/accounts";
import { countMatches } from "@/lib/matrimony/server/matches";
import { getOwnDealbreakers, getPersonality } from "@/lib/matrimony/server/tests";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Tests Finished | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return (
    <IndividualShell tests>
      {async (me) => {
        const personality = getPersonality(me);
        if (!personality || !testsDone(me.profile)) redirect("/matrimony/tests");
        const [matches, dealbreakers, parents] = await Promise.all([countMatches(me), getOwnDealbreakers(me), listParents(me)]);
        return <TestsComplete name={me.profile.firstName} personality={personality.title} dealbreakers={dealbreakers} matches={matches} hasParents={parents.some((p) => p.joined)} />;
      }}
    </IndividualShell>
  );
}
