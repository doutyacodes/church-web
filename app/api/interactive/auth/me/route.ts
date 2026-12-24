import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/interactive/server/session";
import { getUserPointsSummary } from "@/lib/interactive/server/queries";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const kind = url.searchParams.get("kind") === "admin" ? "admin" : "user";
  const user = await getSessionUser(kind);
  if (!user) {
    return NextResponse.json({ user: null });
  }
  const summary = kind === "user" ? await getUserPointsSummary(user.id) : null;
  return NextResponse.json({ user, summary });
}
