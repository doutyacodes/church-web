import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth";
import {
  getMessagesForInterest,
  listUserInterests,
  sendMessageOnConnection,
} from "@/lib/coupled-store";

export async function GET(request: Request) {
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const interestId = Number(searchParams.get("interestId") || 0);

  const connections = (await listUserInterests(user)).filter(
    (i) => i.status === "accepted"
  );

  if (interestId > 0) {
    const messages = await getMessagesForInterest(user, interestId);
    return NextResponse.json({ connections, messages });
  }

  const firstId = connections[0]?.id;
  const messages = firstId ? await getMessagesForInterest(user, firstId) : [];
  return NextResponse.json({ connections, messages });
}

export async function POST(request: Request) {
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const body = await request.json();
  const interestId = Number(body.interestId);
  if (!interestId) {
    return NextResponse.json({ error: "Connection id is required." }, { status: 400 });
  }
  const result = await sendMessageOnConnection(
    user,
    interestId,
    String(body.body || "")
  );
  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }
  return NextResponse.json({ message: result.message }, { status: 201 });
}
