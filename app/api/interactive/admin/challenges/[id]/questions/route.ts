import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { interactiveDb } from "@/lib/interactive/server/db";
import {
  interactiveChallengeOptions,
  interactiveChallengeQuestions,
} from "@/lib/interactive/server/schema";
import { getSessionUser } from "@/lib/interactive/server/session";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });

  const { id } = await params;
  const challengeId = Number.parseInt(id, 10);
  if (!challengeId) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  const db = interactiveDb();
  const qRows = await db
    .select()
    .from(interactiveChallengeQuestions)
    .where(eq(interactiveChallengeQuestions.challengeId, challengeId))
    .orderBy(asc(interactiveChallengeQuestions.orderIndex), asc(interactiveChallengeQuestions.id));

  const opts = await db
    .select()
    .from(interactiveChallengeOptions)
    .innerJoin(
      interactiveChallengeQuestions,
      eq(interactiveChallengeOptions.questionId, interactiveChallengeQuestions.id)
    )
    .where(eq(interactiveChallengeQuestions.challengeId, challengeId))
    .orderBy(asc(interactiveChallengeOptions.orderIndex), asc(interactiveChallengeOptions.id));

  return NextResponse.json({
    questions: qRows.map((q) => ({
      id: q.id,
      question: q.question,
      options: opts
        .filter((o) => o.interactive_challenge_options.questionId === q.id)
        .map((o) => ({
          id: o.interactive_challenge_options.id,
          optionText: o.interactive_challenge_options.optionText,
          isCorrect: o.interactive_challenge_options.isCorrect,
        })),
    })),
  });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });

  const { id } = await params;
  const challengeId = Number.parseInt(id, 10);
  if (!challengeId) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  const body = (await request.json()) as {
    question?: string;
    options?: { text: string; isCorrect: boolean }[];
  };

  if (!body.question?.trim() || !Array.isArray(body.options) || body.options.length < 2) {
    return NextResponse.json(
      { error: "Question and at least 2 options are required." },
      { status: 400 }
    );
  }

  const db = interactiveDb();
  const [qRes] = await db.insert(interactiveChallengeQuestions).values({
    challengeId,
    question: body.question.trim(),
    orderIndex: 0,
  });
  const qId = Number(qRes.insertId);
  for (let i = 0; i < body.options.length; i++) {
    const opt = body.options[i];
    if (!opt.text.trim()) continue;
    await db.insert(interactiveChallengeOptions).values({
      questionId: qId,
      optionText: opt.text.trim(),
      isCorrect: Boolean(opt.isCorrect),
      orderIndex: i,
    });
  }
  return NextResponse.json({ id: qId }, { status: 201 });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });
  await params;
  const url = new URL(request.url);
  const questionId = Number.parseInt(url.searchParams.get("questionId") || "", 10);
  if (!questionId) return NextResponse.json({ error: "Missing questionId" }, { status: 400 });

  await interactiveDb()
    .delete(interactiveChallengeQuestions)
    .where(eq(interactiveChallengeQuestions.id, questionId));
  return NextResponse.json({ success: true });
}
