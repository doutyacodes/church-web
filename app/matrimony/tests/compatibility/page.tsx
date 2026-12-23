import type { Metadata } from "next";
import { IndividualShell } from "@/components/matrimony/Shells";
import { QuestionRunner, TestFinished } from "@/components/matrimony/Tests";
import { getSavedAnswers } from "@/lib/matrimony/server/tests";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Compatibility Test | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return (
    <IndividualShell tests>
      {async (me) => {
        if (!me.profile.personalityType) redirect("/matrimony/tests");
        if (me.profile.compatibilityPoints) return <TestFinished href="/matrimony/matches" label="See My Matches" />;
        const { answers, dealbreakers } = await getSavedAnswers(me, "compatibility");
        return <QuestionRunner test="compatibility" saved={answers} flagged={dealbreakers} />;
      }}
    </IndividualShell>
  );
}
