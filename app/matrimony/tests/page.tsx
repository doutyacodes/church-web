import type { Metadata } from "next";
import { IndividualShell } from "@/components/matrimony/Shells";
import { TestsOverview } from "@/components/matrimony/Tests";
import { getProgress } from "@/lib/matrimony/server/tests";

export const metadata: Metadata = {
  title: "Your Two Tests | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return <IndividualShell tests>{async (me) => <TestsOverview {...await getProgress(me)} />}</IndividualShell>;
}
