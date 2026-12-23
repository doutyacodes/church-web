import type { Metadata } from "next";
import { MessageList } from "@/components/matrimony/Individual";
import { IndividualShell } from "@/components/matrimony/Shells";
import { listChats } from "@/lib/matrimony/server/connections";

export const metadata: Metadata = {
  title: "Messages | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default function Page() {
  return <IndividualShell>{async (me) => <MessageList chats={await listChats(me)} />}</IndividualShell>;
}
