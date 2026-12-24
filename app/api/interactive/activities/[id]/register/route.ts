import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { eq } from "drizzle-orm";
import { interactiveDb } from "@/lib/interactive/server/db";
import {
  interactiveActivities,
  interactiveActivityRegistrations,
} from "@/lib/interactive/server/schema";
import { getSessionUser } from "@/lib/interactive/server/session";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const activityId = Number.parseInt(id, 10);
    if (!Number.isFinite(activityId) || activityId <= 0) {
      return NextResponse.json(
        { error: "Invalid activity ID." },
        { status: 400 }
      );
    }

    const db = interactiveDb();
    const [activity] = await db
      .select()
      .from(interactiveActivities)
      .where(eq(interactiveActivities.id, activityId))
      .limit(1);

    if (!activity || !activity.isActive) {
      return NextResponse.json(
        { error: "Activity not found or registration is closed." },
        { status: 404 }
      );
    }

    const body = (await request.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      parish?: string;
      attendeesCount?: number;
      participantNames?: string[];
      notes?: string;
    };

    const name = body.name?.trim() || "";
    const email = body.email?.trim().toLowerCase() || "";
    const phone = body.phone?.trim() || null;
    const parish = body.parish?.trim() || null;
    const attendeesCount = Math.max(
      1,
      Math.min(20, Number(body.attendeesCount) || 1)
    );
    const participantNames = Array.isArray(body.participantNames)
      ? body.participantNames.map((n) => String(n).trim()).filter(Boolean)
      : [];
    const notes = body.notes?.trim() || null;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required to register." },
        { status: 400 }
      );
    }

    const sessionUser = await getSessionUser("user");
    const regNum = `JSC-${activityId}-${randomBytes(3)
      .toString("hex")
      .toUpperCase()}`;

    await db.insert(interactiveActivityRegistrations).values({
      activityId,
      userId: sessionUser?.id ?? null,
      registrationNumber: regNum,
      name,
      email,
      phone,
      parish,
      attendeesCount,
      participantNames,
      notes,
      status: "confirmed",
    });

    return NextResponse.json({
      success: true,
      registrationNumber: regNum,
      activityTitle: activity.title,
    });
  } catch (err) {
    console.error("Activity registration error:", err);
    return NextResponse.json(
      { error: "Unable to complete registration right now." },
      { status: 500 }
    );
  }
}
