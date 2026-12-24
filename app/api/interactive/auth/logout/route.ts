import { NextResponse } from "next/server";
import { destroySession } from "@/lib/interactive/server/session";

export async function POST(request: Request) {
  let kind: "user" | "admin" = "user";
  try {
    const body = (await request.json()) as { kind?: "user" | "admin" };
    if (body?.kind === "admin") kind = "admin";
  } catch {
    // default user
  }
  await destroySession(kind);
  return NextResponse.json({ success: true });
}
