import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { interactiveDb } from "@/lib/interactive/server/db";
import { interactiveUsers } from "@/lib/interactive/server/schema";
import { verifyPassword } from "@/lib/interactive/server/password";
import { createSession } from "@/lib/interactive/server/session";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
      kind?: "user" | "admin";
    };
    const email = body.email?.trim().toLowerCase() || "";
    const password = body.password || "";
    const kind = body.kind === "admin" ? "admin" : "user";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const rows = await interactiveDb()
      .select()
      .from(interactiveUsers)
      .where(eq(interactiveUsers.email, email))
      .limit(1);

    const user = rows[0];
    if (!user || !user.isActive || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    if (kind === "admin" && user.role !== "admin") {
      return NextResponse.json(
        { error: "This account does not have Interactive admin access." },
        { status: 403 }
      );
    }

    await createSession(user.id, kind);

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        dob: user.dob instanceof Date ? user.dob.toISOString().slice(0, 10) : user.dob,
        ageGroup: user.ageGroup,
        parish: user.parish,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Interactive login error:", err);
    return NextResponse.json(
      { error: "Unable to sign in right now. Please try again." },
      { status: 500 }
    );
  }
}
