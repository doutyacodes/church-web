import type { Metadata } from "next";
import { InviteProblem } from "@/components/matrimony/InviteProblem";
import { ChildActivation } from "@/components/matrimony/Registration";
import { AuthShell } from "@/components/matrimony/Shells";
import { getChildInvite } from "@/lib/matrimony/server/accounts";

export const metadata: Metadata = {
  title: "Your Invitation | Jacobite Syriac Orthodox Church",
  robots: { index: false },
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page({ params }: PageProps<"/matrimony/invite/[code]">) {
  const { code } = await params;
  const invite = await getChildInvite(code);
  return (
    <AuthShell>
      {invite.state === "open"
        ? <ChildActivation code={code} firstName={invite.firstName} parentName={invite.parentName} facts={invite.facts} />
        : <InviteProblem used={invite.state === "used"} />}
    </AuthShell>
  );
}
