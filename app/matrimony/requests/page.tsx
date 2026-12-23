import type { Metadata } from "next";
import { Requests } from "@/components/matrimony/Individual";
import { IndividualShell } from "@/components/matrimony/Shells";
import { listRequests } from "@/lib/matrimony/server/connections";

export const metadata: Metadata = {
  title: "Requests | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return <IndividualShell>{async (me) => <Requests requests={await listRequests(me)} />}</IndividualShell>;
}
