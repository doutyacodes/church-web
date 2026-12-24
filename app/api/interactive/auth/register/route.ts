import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { interactiveDb } from "@/lib/interactive/server/db";
import { interactiveUsers } from "@/lib/interactive/server/schema";
import { hashPassword } from "@/lib/interactive/server/password";
import { createSession } from "@/lib/interactive/server/session";
import { resolveAgeGroup } from "@/lib/interactive/constants";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      password?: string;
      phone?: string;
      dob?: string;
      parish?: string;
    };

    const name = body.name?.trim() || "";
    const email = body.email?.trim().toLowerCase() || "";
    const password = body.password || "";
    const dob = body.dob?.trim() || "";
    const phone = body.phone?.trim() || null;
    const parish = body.parish?.trim() || null;

    if (!name || !email || !password || !dob) {
      return NextResponse.json(
        { error: "Name, email, password, and date of birth are required." },
        { status: 400 }
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    const dobDate = new Date(dob);
    if (Number.isNaN(dobDate.getTime())) {
      return NextResponse.json(
        { error: "Please enter a valid date of birth." },
        { status: 400 }
      );
    }

    const ageGroup = resolveAgeGroup(dobDate);
    const db = interactiveDb();
    const existing = await db
      .select({ id: interactiveUsers.id })
      .from(interactiveUsers)
      .where(eq(interactiveUsers.email, email))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const [inserted] = await db.insert(interactiveUsers).values({
      name,
      email,
      passwordHash: hashPassword(password),
      phone,
      dob: dobDate,
      ageGroup,
      parish,
      role: "user",
      isActive: true,
    });

    const userId = Number(inserted.insertId);
    await createSession(userId, "user");

    return NextResponse.json({
      user: { id: userId, name, email, phone, dob, ageGroup, parish, role: "user" },
    });
  } catch (err) {
    console.error("Interactive register error:", err);
    return NextResponse.json(
      { error: "Unable to create account right now. Please try again." },
      { status: 500 }
    );
  }
}
