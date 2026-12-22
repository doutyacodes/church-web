import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth";
import { listShortlistedProfiles, toggleShortlist } from "@/lib/coupled-store";

export async function GET() {
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json({ profiles: [] });
  }
  const profiles = await listShortlistedProfiles(user);
  return NextResponse.json({ profiles });
}

export async function POST(request: Request) {
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json(
      { error: "Please log in to shortlist profiles." },
      { status: 401 }
    );
  }
  const body = await request.json();
  const profileId = Number(body.profileId);
  if (!profileId) {
    return NextResponse.json({ error: "Profile id required." }, { status: 400 });
  }
  const res = await toggleShortlist(user, profileId);
  return NextResponse.json(res);
}
