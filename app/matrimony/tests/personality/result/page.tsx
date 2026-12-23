import type { Metadata } from "next";
import { IndividualShell } from "@/components/matrimony/Shells";
import { PersonalityResult } from "@/components/matrimony/Tests";
import { getPersonality } from "@/lib/matrimony/server/tests";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Your Personality Result | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return (
    <IndividualShell tests>
      {(me) => {
        const personality = getPersonality(me);
        if (!personality) redirect("/matrimony/tests");
        return <PersonalityResult title={personality.title} summary={personality.summary} finished={!!me.profile.compatibilityPoints} />;
      }}
    </IndividualShell>
  );
}
