import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth";
import { toggleBlockProfile } from "@/lib/coupled-store";

export async function POST(request: Request) {
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json({ error: "Please log in first." }, { status: 401 });
  }
  const body = await request.json();
  const profileId = Number(body.profileId);
  if (!profileId) {
    return NextResponse.json({ error: "Profile id is required." }, { status: 400 });
  }
  const res = await toggleBlockProfile(user, profileId, body.reason);
  return NextResponse.json(res);
}
