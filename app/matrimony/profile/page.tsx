import type { Metadata } from "next";
import { MyProfile } from "@/components/matrimony/Individual";
import { IndividualShell } from "@/components/matrimony/Shells";
import { formatHeight, formatPlace, getAge } from "@/lib/matrimony/options";
import { getMembership, listParents } from "@/lib/matrimony/server/accounts";
import { fullName } from "@/lib/matrimony/server/matches";
import { MAX_PHOTOS, listPhotos } from "@/lib/matrimony/server/photos";
import { getPersonality } from "@/lib/matrimony/server/tests";

export const metadata: Metadata = {
  title: "My Profile | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return (
    <IndividualShell>
      {async (me) => {
        const p = me.profile;
        const [photos, parents, membership] = await Promise.all([listPhotos(p.id), listParents(me), getMembership(me)]);
        const facts: [string, string][] = [
          ["Personality", getPersonality(me)?.title ?? "Take the test first"], ["Profession", p.profession], ["Works at", p.employer], ["Denomination", p.denomination], ["Home church", p.church], ["Lives in", formatPlace(p)],
          ["Mother tongue", p.motherTongue], ["Height", p.heightCm ? formatHeight(p.heightCm) : ""], ["Education", p.education], ["Family", p.family], ["Interests", p.interests],
        ];
        return (
          <MyProfile
            name={fullName(p)}
            age={p.dob ? getAge(p.dob) : 0}
            about={p.about}
            facts={facts}
            photos={photos}
            maxPhotos={MAX_PHOTOS}
            verification={p.verification}
            parents={parents.length}
            membership={membership}
          />
        );
      }}
    </IndividualShell>
  );
}
