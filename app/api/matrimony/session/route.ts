import { NextResponse } from "next/server";
import { getAccount } from "@/lib/matrimony/server/session";

export async function GET() {
  try {
    const account = await getAccount();
    if (!account) {
      return NextResponse.json({ account: null });
    }
    return NextResponse.json({
      account: {
        name: account.name,
        email: account.email,
        role: account.role,
      },
    });
  } catch {
    return NextResponse.json({ account: null });
  }
}
