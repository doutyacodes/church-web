import type { Metadata } from "next";
import { Chat, NoChat } from "@/components/matrimony/Individual";
import { IndividualShell } from "@/components/matrimony/Shells";
import { getChat } from "@/lib/matrimony/server/connections";

export const metadata: Metadata = {
  title: "Messages | Jacobite Syriac Orthodox Church",
};

// Depends on who is logged in, so it is built for each visit.
export const instant = false;

export default async function Page({ params }: PageProps<"/matrimony/messages/[id]">) {
  const { id } = await params;
  return (
    <IndividualShell>
      {async (me) => {
        const chat = await getChat(me, id);
        return chat ? <Chat key={id} person={chat.person} messages={chat.messages} /> : <NoChat />;
      }}
    </IndividualShell>
  );
}
