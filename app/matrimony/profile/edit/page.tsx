import type { Metadata } from "next";
import { EditProfile } from "@/components/matrimony/Individual";
import { IndividualShell } from "@/components/matrimony/Shells";
import { toDetails } from "@/lib/matrimony/server/accounts";

export const metadata: Metadata = {
  title: "Edit Your Details | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return <IndividualShell>{(me) => <EditProfile details={toDetails(me.profile)} verified={me.profile.verification === "verified"} />}</IndividualShell>;
}
