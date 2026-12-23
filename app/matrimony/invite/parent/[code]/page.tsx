import type { Metadata } from "next";
import { InviteProblem } from "@/components/matrimony/InviteProblem";
import { ParentActivation } from "@/components/matrimony/Registration";
import { AuthShell } from "@/components/matrimony/Shells";
import { getParentInvite } from "@/lib/matrimony/server/accounts";

export const metadata: Metadata = {
  title: "Your Invitation | Jacobite Syriac Orthodox Church",
  robots: { index: false },
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page({ params }: PageProps<"/matrimony/invite/parent/[code]">) {
  const { code } = await params;
  const invite = await getParentInvite(code);
  return (
    <AuthShell>
      {invite.state === "open"
        ? <ParentActivation code={code} parentName={invite.parentName} email={invite.email} firstName={invite.firstName} />
        : <InviteProblem used={invite.state === "used"} />}
    </AuthShell>
  );
}
