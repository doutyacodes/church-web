import { readNewMessages } from "@/lib/matrimony/server/connections";
import { respond } from "@/lib/matrimony/server/upload";

/** The open chat asks this every few seconds for messages after the last one it has. */
export async function GET(request: Request, { params }: RouteContext<"/api/matrimony/messages/[id]">) {
  const { id } = await params;
  const after = Number(new URL(request.url).searchParams.get("after")) || 0;
  return respond(async () => {
    const news = await readNewMessages(id, after);
    return news ? { closed: false, ...news } : { closed: true, messages: [], wasUnread: false };
  });
}
