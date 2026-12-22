import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth";
import { createProfileReport } from "@/lib/coupled-store";

export async function POST(request: Request) {
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json({ error: "Please log in to report a profile." }, { status: 401 });
  }
  const body = await request.json();
  const profileId = Number(body.profileId);
  const reason = String(body.reason || "").trim();
  const details = String(body.details || "").trim();
  if (!profileId || !reason) {
    return NextResponse.json(
      { error: "Profile id and reason are required." },
      { status: 400 }
    );
  }

  const report = await createProfileReport(user, profileId, reason, details || reason);
  return NextResponse.json({ report }, { status: 201 });
}
