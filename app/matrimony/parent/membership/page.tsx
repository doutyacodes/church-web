import type { Metadata } from "next";
import { MembershipPage } from "@/components/matrimony/Individual";
import { ParentShell } from "@/components/matrimony/Shells";
import { getMembership } from "@/lib/matrimony/server/accounts";

export const metadata: Metadata = {
  title: "Membership | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return (
    <ParentShell>
      {async (me) => {
        const membership = await getMembership(me);
        return membership && <MembershipPage kind="parent" name={me.profile.firstName} membership={membership} />;
      }}
    </ParentShell>
  );
}
