import type { Metadata } from "next";
import { ParentsAccess } from "@/components/matrimony/Individual";
import { IndividualShell } from "@/components/matrimony/Shells";
import { listParents } from "@/lib/matrimony/server/accounts";

export const metadata: Metadata = {
  title: "Parents’ Access | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return <IndividualShell>{async (me) => <ParentsAccess parents={await listParents(me)} />}</IndividualShell>;
}
