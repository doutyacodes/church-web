import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth";
import { listUserInterests, sendInterest } from "@/lib/coupled-store";

export async function GET() {
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const interests = await listUserInterests(user);
  return NextResponse.json({ interests });
}

export async function POST(request: Request) {
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json(
      { error: "Please log in to send an interest." },
      { status: 401 }
    );
  }
  const body = await request.json();
  const profileId = Number(body.profileId);
  if (!profileId) {
    return NextResponse.json({ error: "Target profile is required." }, { status: 400 });
  }

  const result = await sendInterest(user, profileId, String(body.message || ""));
  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }
  return NextResponse.json({ interest: result.interest }, { status: 201 });
}
