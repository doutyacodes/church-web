import type { Metadata } from "next";
import { IndividualShell } from "@/components/matrimony/Shells";
import { QuestionRunner, TestFinished } from "@/components/matrimony/Tests";
import { getSavedAnswers } from "@/lib/matrimony/server/tests";

export const metadata: Metadata = {
  title: "Personality Test | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return (
    <IndividualShell tests>
      {async (me) => {
        if (me.profile.personalityType) return <TestFinished href="/matrimony/tests/personality/result" label="See My Result" />;
        const { answers } = await getSavedAnswers(me, "personality");
        return <QuestionRunner test="personality" saved={answers} />;
      }}
    </IndividualShell>
  );
}
