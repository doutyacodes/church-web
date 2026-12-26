import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { interactiveDb } from "@/lib/interactive/server/db";
import {
  interactiveChallengeOptions,
  interactiveChallengeQuestions,
  interactiveChallenges,
} from "@/lib/interactive/server/schema";
import { getSessionUser } from "@/lib/interactive/server/session";

export async function GET() {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });
  const rows = await interactiveDb()
    .select()
    .from(interactiveChallenges)
    .orderBy(desc(interactiveChallenges.createdAt), desc(interactiveChallenges.id));
  return NextResponse.json({ challenges: rows });
}

interface QuestionPayload {
  question: string;
  options: { text: string; isCorrect: boolean }[];
}

export async function POST(request: Request) {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });

  const body = (await request.json()) as {
    title?: string;
    description?: string;
    coverImage?: string;
    type?: "quiz" | "location" | "pedometer" | "photo";
    ageGroup?: "kids" | "youth" | "all";
    points?: number;
    pointsPerQuestion?: number;
    targetSteps?: number;
    locationName?: string;
    latitude?: string;
    longitude?: string;
    radiusMeters?: number;
    requirePhoto?: boolean;
    photoInstruction?: string;
    verificationPrompt?: string;
    questions?: QuestionPayload[];
  };

  if (!body.title?.trim()) {
    return NextResponse.json({ error: "Title is required." }, { status: 400 });
  }

  const type = body.type || "quiz";
  const ageGroup = body.ageGroup || "all";
  const db = interactiveDb();

  const [res] = await db.insert(interactiveChallenges).values({
    title: body.title.trim(),
    description: body.description?.trim() || null,
    coverImage: body.coverImage?.trim() || "/images/jacobite/gallery-4.jpg",
    type,
    ageGroup,
    points: Number(body.points) || 20,
    pointsPerQuestion: Number(body.pointsPerQuestion) || 5,
    targetSteps: Number(body.targetSteps) || 500,
    locationName: body.locationName?.trim() || null,
    latitude: body.latitude?.trim() || null,
    longitude: body.longitude?.trim() || null,
    radiusMeters: Number(body.radiusMeters) || 150,
    requirePhoto: Boolean(body.requirePhoto) || type === "photo",
    photoInstruction: body.photoInstruction?.trim() || null,
    verificationPrompt: body.verificationPrompt?.trim() || null,
    isActive: true,
  });

  const challengeId = Number(res.insertId);

  if (type === "quiz" && Array.isArray(body.questions)) {
    for (let i = 0; i < body.questions.length; i++) {
      const q = body.questions[i];
      if (!q?.question?.trim()) continue;
      const [qRes] = await db.insert(interactiveChallengeQuestions).values({
        challengeId,
        question: q.question.trim(),
        orderIndex: i,
      });
      const qId = Number(qRes.insertId);
      const opts = Array.isArray(q.options) ? q.options : [];
      for (let j = 0; j < opts.length; j++) {
        if (!opts[j]?.text?.trim()) continue;
        await db.insert(interactiveChallengeOptions).values({
          questionId: qId,
          optionText: opts[j].text.trim(),
          isCorrect: Boolean(opts[j].isCorrect),
          orderIndex: j,
        });
      }
    }
  }

  return NextResponse.json({ id: challengeId }, { status: 201 });
}

export async function PATCH(request: Request) {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });
  const body = (await request.json()) as {
    id?: number;
    isActive?: boolean;
    title?: string;
    description?: string;
    coverImage?: string;
    type?: "quiz" | "location" | "pedometer" | "photo";
    ageGroup?: "kids" | "youth" | "all";
    points?: number;
    pointsPerQuestion?: number;
    targetSteps?: number;
    locationName?: string;
    latitude?: string;
    longitude?: string;
    radiusMeters?: number;
    requirePhoto?: boolean;
    photoInstruction?: string;
    verificationPrompt?: string;
  };
  if (!body.id) return NextResponse.json({ error: "Missing id." }, { status: 400 });

  const patch: Record<string, unknown> = {};
  if (typeof body.isActive === "boolean") patch.isActive = body.isActive;
  if (typeof body.title === "string" && body.title.trim()) patch.title = body.title.trim();
  if (body.description !== undefined) patch.description = body.description?.trim() || null;
  if (body.coverImage !== undefined) patch.coverImage = body.coverImage?.trim() || "/images/jacobite/gallery-4.jpg";
  if (body.type) patch.type = body.type;
  if (body.ageGroup) patch.ageGroup = body.ageGroup;
  if (body.points !== undefined) patch.points = Number(body.points) || 20;
  if (body.pointsPerQuestion !== undefined) patch.pointsPerQuestion = Number(body.pointsPerQuestion) || 5;
  if (body.targetSteps !== undefined) patch.targetSteps = Number(body.targetSteps) || 500;
  if (body.locationName !== undefined) patch.locationName = body.locationName?.trim() || null;
  if (body.latitude !== undefined) patch.latitude = body.latitude?.trim() || null;
  if (body.longitude !== undefined) patch.longitude = body.longitude?.trim() || null;
  if (body.radiusMeters !== undefined) patch.radiusMeters = Number(body.radiusMeters) || 150;
  if (typeof body.requirePhoto === "boolean") patch.requirePhoto = body.requirePhoto;
  if (body.photoInstruction !== undefined) patch.photoInstruction = body.photoInstruction?.trim() || null;
  if (body.verificationPrompt !== undefined) patch.verificationPrompt = body.verificationPrompt?.trim() || null;

  await interactiveDb()
    .update(interactiveChallenges)
    .set(patch)
    .where(eq(interactiveChallenges.id, body.id));
  return NextResponse.json({ success: true });
}

export async function DELETE(request: Request) {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });
  const url = new URL(request.url);
  const id = Number.parseInt(url.searchParams.get("id") || "", 10);
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  await interactiveDb()
    .delete(interactiveChallenges)
    .where(eq(interactiveChallenges.id, id));
  return NextResponse.json({ success: true });
}
