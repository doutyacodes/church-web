import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth";
import { getProfileById, updateOwnVisibility } from "@/lib/coupled-store";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const numericId = Number(id);
  if (Number.isNaN(numericId)) {
    return NextResponse.json({ error: "Invalid profile id." }, { status: 400 });
  }

  const viewer = await getServerUser();
  const profile = await getProfileById(numericId, viewer);
  if (!profile) {
    return NextResponse.json({ error: "Profile not found." }, { status: 404 });
  }
  return NextResponse.json({ profile });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const profile = await getProfileById(Number(id), user);
  if (!profile || profile.userId !== user.id) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const body = await request.json();
  const visibility = body.visibilityStatus;
  if (!["active", "hidden", "deactivated", "married"].includes(visibility)) {
    return NextResponse.json(
      { error: "Invalid visibility status." },
      { status: 400 }
    );
  }

  const updated = await updateOwnVisibility(user.id, visibility);
  return NextResponse.json({ profile: updated });
}
