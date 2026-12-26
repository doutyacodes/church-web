import { NextResponse } from "next/server";
import { endSession } from "@/lib/matrimony/server/session";

export async function POST() {
  try {
    await endSession();
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Unable to sign out." }, { status: 500 });
  }
}
