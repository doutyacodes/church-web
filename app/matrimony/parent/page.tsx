import type { Metadata } from "next";
import { ParentOverview } from "@/components/matrimony/Parent";
import { ParentShell } from "@/components/matrimony/Shells";
import { formatPlace, getAge } from "@/lib/matrimony/options";
import { fullName } from "@/lib/matrimony/server/matches";

export const metadata: Metadata = {
  title: "Parent Overview | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return (
    <ParentShell>
      {({ profile: p }) => (
        <ParentOverview
          name={p.firstName}
          joined={!!p.userId}
          personalityDone={!!p.personalityType}
          compatibilityDone={!!p.compatibilityPoints}
          inviteCode={p.inviteCode}
          facts={[["Name", fullName(p)], ["Age", p.dob ? String(getAge(p.dob)) : ""], ["Denomination", p.denomination], ["Home church", p.church], ["Lives in", formatPlace(p)], ["Profession", p.profession]]}
        />
      )}
    </ParentShell>
  );
}
