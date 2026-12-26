import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { interactiveDb } from "@/lib/interactive/server/db";
import {
  interactiveActivities,
  interactiveActivityRegistrations,
} from "@/lib/interactive/server/schema";
import { getSessionUser } from "@/lib/interactive/server/session";

export async function GET() {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });

  const db = interactiveDb();
  const [activities, registrations] = await Promise.all([
    db
      .select()
      .from(interactiveActivities)
      .orderBy(desc(interactiveActivities.createdAt), desc(interactiveActivities.id)),
    db
      .select({
        id: interactiveActivityRegistrations.id,
        activityId: interactiveActivityRegistrations.activityId,
        activityTitle: interactiveActivities.title,
        registrationNumber: interactiveActivityRegistrations.registrationNumber,
        name: interactiveActivityRegistrations.name,
        email: interactiveActivityRegistrations.email,
        phone: interactiveActivityRegistrations.phone,
        parish: interactiveActivityRegistrations.parish,
        attendeesCount: interactiveActivityRegistrations.attendeesCount,
        status: interactiveActivityRegistrations.status,
        createdAt: interactiveActivityRegistrations.createdAt,
      })
      .from(interactiveActivityRegistrations)
      .innerJoin(
        interactiveActivities,
        eq(interactiveActivityRegistrations.activityId, interactiveActivities.id)
      )
      .orderBy(desc(interactiveActivityRegistrations.createdAt)),
  ]);

  return NextResponse.json({ activities, registrations });
}

export async function POST(request: Request) {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });

  const body = (await request.json()) as {
    title?: string;
    subtitle?: string;
    description?: string;
    locationName?: string;
    eventDateText?: string;
    priceText?: string;
    isFree?: boolean;
    coverImage?: string;
    hostName?: string;
    hostTitle?: string;
    whatToExpect?: string[];
    registrationNotes?: string;
    maxParticipants?: number | null;
  };
  if (!body.title?.trim()) {
    return NextResponse.json({ error: "Title is required." }, { status: 400 });
  }

  const [res] = await interactiveDb().insert(interactiveActivities).values({
    title: body.title.trim(),
    subtitle: body.subtitle?.trim() || null,
    description: body.description?.trim() || null,
    locationName: body.locationName?.trim() || null,
    eventDateText: body.eventDateText?.trim() || null,
    priceText: body.priceText?.trim() || (body.isFree === false ? "Paid" : "Free"),
    isFree: body.isFree !== false,
    coverImage: body.coverImage?.trim() || "/images/jacobite/gallery-1.jpg",
    hostName: body.hostName?.trim() || null,
    hostTitle: body.hostTitle?.trim() || null,
    whatToExpect: Array.isArray(body.whatToExpect) ? body.whatToExpect : [],
    registrationNotes: body.registrationNotes?.trim() || null,
    maxParticipants: body.maxParticipants ? Number(body.maxParticipants) : null,
    isActive: true,
  });

  return NextResponse.json({ id: Number(res.insertId) }, { status: 201 });
}

export async function PATCH(request: Request) {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });
  const body = (await request.json()) as {
    id?: number;
    isActive?: boolean;
    title?: string;
    subtitle?: string;
    description?: string;
    locationName?: string;
    eventDateText?: string;
    priceText?: string;
    isFree?: boolean;
    coverImage?: string;
    hostName?: string;
    hostTitle?: string;
    whatToExpect?: string[];
    registrationNotes?: string;
    maxParticipants?: number | null;
  };
  if (!body.id) return NextResponse.json({ error: "Missing id." }, { status: 400 });

  const patch: Record<string, unknown> = {};
  if (typeof body.isActive === "boolean") patch.isActive = body.isActive;
  if (typeof body.title === "string" && body.title.trim()) patch.title = body.title.trim();
  if (body.subtitle !== undefined) patch.subtitle = body.subtitle?.trim() || null;
  if (body.description !== undefined) patch.description = body.description?.trim() || null;
  if (body.locationName !== undefined) patch.locationName = body.locationName?.trim() || null;
  if (body.eventDateText !== undefined) patch.eventDateText = body.eventDateText?.trim() || null;
  if (typeof body.isFree === "boolean") patch.isFree = body.isFree;
  if (body.priceText !== undefined) patch.priceText = body.priceText?.trim() || "Free";
  if (body.coverImage !== undefined) patch.coverImage = body.coverImage?.trim() || "/images/jacobite/gallery-1.jpg";
  if (body.hostName !== undefined) patch.hostName = body.hostName?.trim() || null;
  if (body.hostTitle !== undefined) patch.hostTitle = body.hostTitle?.trim() || null;
  if (Array.isArray(body.whatToExpect)) patch.whatToExpect = body.whatToExpect;
  if (body.registrationNotes !== undefined) patch.registrationNotes = body.registrationNotes?.trim() || null;
  if (body.maxParticipants !== undefined) {
    patch.maxParticipants = body.maxParticipants ? Number(body.maxParticipants) : null;
  }

  await interactiveDb()
    .update(interactiveActivities)
    .set(patch)
    .where(eq(interactiveActivities.id, body.id));
  return NextResponse.json({ success: true });
}

export async function DELETE(request: Request) {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });
  const url = new URL(request.url);
  const id = Number.parseInt(url.searchParams.get("id") || "", 10);
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  await interactiveDb()
    .delete(interactiveActivities)
    .where(eq(interactiveActivities.id, id));
  return NextResponse.json({ success: true });
}
