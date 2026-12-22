import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth";
import { respondToInterest } from "@/lib/coupled-store";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const { id } = await context.params;
  const body = await request.json();
  const action = body.action;
  if (!["accept", "decline", "toggle_share_contact"].includes(action)) {
    return NextResponse.json({ error: "Invalid action." }, { status: 400 });
  }

  const result = await respondToInterest(user, Number(id), action, body.shareValue);
  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }
  return NextResponse.json({ interest: result.interest });
}
