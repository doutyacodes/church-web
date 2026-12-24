import { NextResponse } from "next/server";
import { and, eq, sql } from "drizzle-orm";
import { interactiveDb } from "@/lib/interactive/server/db";
import {
  interactiveChallengeOptions,
  interactiveChallengeProgress,
  interactiveChallengeQuestions,
  interactiveChallenges,
  type StoredQuizAnswer,
} from "@/lib/interactive/server/schema";
import { getSessionUser } from "@/lib/interactive/server/session";
import { verifyChallengePhoto } from "@/lib/interactive/server/verify-photo";
import { haversineDistanceMeters } from "@/lib/interactive/constants";

export const maxDuration = 60;

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser("user");
  if (!user) {
    return NextResponse.json(
      { error: "Please sign in to your Interactive account to submit progress." },
      { status: 401 }
    );
  }

  try {
    const { id } = await params;
    const challengeId = Number.parseInt(id, 10);
    if (!Number.isFinite(challengeId) || challengeId <= 0) {
      return NextResponse.json(
        { error: "Invalid challenge ID." },
        { status: 400 }
      );
    }

    const db = interactiveDb();
    const [challenge] = await db
      .select()
      .from(interactiveChallenges)
      .where(eq(interactiveChallenges.id, challengeId))
      .limit(1);

    if (!challenge || !challenge.isActive) {
      return NextResponse.json(
        { error: "Challenge not found." },
        { status: 404 }
      );
    }

    const [existing] = await db
      .select()
      .from(interactiveChallengeProgress)
      .where(
        and(
          eq(interactiveChallengeProgress.userId, user.id),
          eq(interactiveChallengeProgress.challengeId, challengeId)
        )
      )
      .limit(1);

    const contentType = request.headers.get("content-type") || "";

    // ── Multipart photo submission (Photo challenge or Location proof photo) ──
    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("photo") || formData.get("image");
      if (!(file instanceof File) || file.size === 0) {
        return NextResponse.json(
          { error: "Please select an image to upload." },
          { status: 400 }
        );
      }
      if (file.size > 8 * 1024 * 1024) {
        return NextResponse.json(
          { error: "Image must be smaller than 8 MB." },
          { status: 400 }
        );
      }

      const arrayBuffer = await file.arrayBuffer();
      const base64Image = Buffer.from(arrayBuffer).toString("base64");
      const mimeType = file.type || "image/jpeg";

      const instruction =
        challenge.verificationPrompt ||
        challenge.photoInstruction ||
        challenge.description ||
        challenge.title;

      const verdict = await verifyChallengePhoto({
        base64Image,
        mimeType,
        instruction,
        ageGroup: challenge.ageGroup,
      });

      const now = new Date();
      if (verdict.isValid) {
        const pointsToAward = challenge.points || 20;
        if (existing) {
          await db
            .update(interactiveChallengeProgress)
            .set({
              status: "completed",
              currentStep: 1,
              pointsEarned: pointsToAward,
              lastAttemptAt: now,
              lastFeedback: verdict.feedback,
              completedAt: existing.completedAt ?? now,
            })
            .where(eq(interactiveChallengeProgress.id, existing.id));
        } else {
          await db.insert(interactiveChallengeProgress).values({
            userId: user.id,
            challengeId,
            status: "completed",
            currentStep: 1,
            pointsEarned: pointsToAward,
            lastAttemptAt: now,
            lastFeedback: verdict.feedback,
            completedAt: now,
          });
        }
        return NextResponse.json({
          isValid: true,
          isCompleted: true,
          pointsEarned: pointsToAward,
          feedback: verdict.feedback,
        });
      }

      if (existing) {
        await db
          .update(interactiveChallengeProgress)
          .set({
            status: existing.status === "completed" ? "completed" : "in_progress",
            lastAttemptAt: now,
            lastFeedback: verdict.feedback,
          })
          .where(eq(interactiveChallengeProgress.id, existing.id));
      } else {
        await db.insert(interactiveChallengeProgress).values({
          userId: user.id,
          challengeId,
          status: "in_progress",
          currentStep: 0,
          pointsEarned: 0,
          lastAttemptAt: now,
          lastFeedback: verdict.feedback,
        });
      }
      return NextResponse.json({
        isValid: false,
        isCompleted: false,
        pointsEarned: 0,
        feedback: verdict.feedback,
      });
    }

    // ── JSON actions: Quiz, Pedometer, Location Check-in ──
    const body = (await request.json()) as {
      action?: string;
      questionId?: number;
      optionId?: number;
      questionIndex?: number;
      steps?: number;
      latitude?: number;
      longitude?: number;
      manualCheckIn?: boolean;
    };

    // 1. Quiz answer
    if (body.action === "quiz_answer") {
      const qId = Number(body.questionId);
      const optId = Number(body.optionId);
      if (!qId || !optId) {
        return NextResponse.json(
          { error: "questionId and optionId are required." },
          { status: 400 }
        );
      }

      const [options, totalResult] = await Promise.all([
        db
          .select({
            id: interactiveChallengeOptions.id,
            isCorrect: interactiveChallengeOptions.isCorrect,
          })
          .from(interactiveChallengeOptions)
          .where(eq(interactiveChallengeOptions.questionId, qId)),
        db
          .select({ count: sql<number>`COUNT(*)` })
          .from(interactiveChallengeQuestions)
          .where(eq(interactiveChallengeQuestions.challengeId, challengeId)),
      ]);

      const selectedOpt = options.find((o) => o.id === optId);
      const correctOpt = options.find((o) => o.isCorrect);
      const isCorrect = Boolean(selectedOpt?.isCorrect);
      const pointsPerQ = challenge.pointsPerQuestion || 5;
      const totalQuestions = Number(totalResult[0]?.count || 1);

      const previousAnswers: StoredQuizAnswer[] = Array.isArray(
        existing?.quizAnswers
      )
        ? existing.quizAnswers
        : [];
      const updatedAnswers: StoredQuizAnswer[] = [
        ...previousAnswers.filter((a) => a.questionId !== qId),
        {
          questionId: qId,
          optionId: optId,
          isCorrect,
          pointsEarned: isCorrect ? pointsPerQ : 0,
        },
      ];

      const totalCorrect = updatedAnswers.filter((a) => a.isCorrect).length;
      const totalPointsEarned = totalCorrect * pointsPerQ;
      const nextStep = Math.min(totalQuestions, (body.questionIndex ?? 0) + 1);
      const isCompleted =
        updatedAnswers.length >= totalQuestions || nextStep >= totalQuestions;
      const now = new Date();

      if (existing) {
        await db
          .update(interactiveChallengeProgress)
          .set({
            currentStep: nextStep,
            pointsEarned: Math.max(existing.pointsEarned, totalPointsEarned),
            quizAnswers: updatedAnswers,
            status:
              isCompleted || existing.status === "completed"
                ? "completed"
                : "in_progress",
            completedAt:
              isCompleted && !existing.completedAt
                ? now
                : existing.completedAt,
          })
          .where(eq(interactiveChallengeProgress.id, existing.id));
      } else {
        await db.insert(interactiveChallengeProgress).values({
          userId: user.id,
          challengeId,
          currentStep: nextStep,
          pointsEarned: totalPointsEarned,
          quizAnswers: updatedAnswers,
          status: isCompleted ? "completed" : "in_progress",
          completedAt: isCompleted ? now : null,
        });
      }

      return NextResponse.json({
        isCorrect,
        correctOptionId: correctOpt?.id ?? null,
        pointsEarnedThisQuestion: isCorrect ? pointsPerQ : 0,
        totalPointsEarned,
        correctCount: totalCorrect,
        totalQuestions,
        isCompleted,
      });
    }

    // 2. Step counter (pedometer)
    if (
      body.action === "pedometer_update" ||
      body.action === "pedometer_complete"
    ) {
      const steps = Math.max(0, Math.round(Number(body.steps) || 0));
      const targetSteps = challenge.targetSteps || 500;
      const isCompleted =
        steps >= targetSteps || body.action === "pedometer_complete";
      const pointsAward = isCompleted ? challenge.points || 20 : 0;
      const now = new Date();

      if (existing) {
        const finalCompleted = isCompleted || existing.status === "completed";
        await db
          .update(interactiveChallengeProgress)
          .set({
            currentStep: Math.max(existing.currentStep, steps),
            status: finalCompleted ? "completed" : "in_progress",
            pointsEarned: finalCompleted
              ? Math.max(existing.pointsEarned, challenge.points || 20)
              : existing.pointsEarned,
            completedAt:
              finalCompleted && !existing.completedAt
                ? now
                : existing.completedAt,
          })
          .where(eq(interactiveChallengeProgress.id, existing.id));
      } else {
        await db.insert(interactiveChallengeProgress).values({
          userId: user.id,
          challengeId,
          currentStep: steps,
          status: isCompleted ? "completed" : "in_progress",
          pointsEarned: pointsAward,
          completedAt: isCompleted ? now : null,
        });
      }

      return NextResponse.json({
        currentStep: steps,
        targetSteps,
        isCompleted,
        pointsEarned: isCompleted ? challenge.points || 20 : 0,
      });
    }

    // 3. Location check-in (Strict GPS Haversine radius verification)
    if (body.action === "location_verify") {
      const targetLat = challenge.latitude ? Number(challenge.latitude) : null;
      const targetLng = challenge.longitude ? Number(challenge.longitude) : null;
      const radius = challenge.radiusMeters || 150;

      if (
        typeof body.latitude !== "number" ||
        typeof body.longitude !== "number" ||
        !Number.isFinite(body.latitude) ||
        !Number.isFinite(body.longitude)
      ) {
        return NextResponse.json(
          {
            isValid: false,
            isCompleted: false,
            error:
              "Location access is required. Please enable GPS location in your browser to verify your visit.",
          },
          { status: 400 }
        );
      }

      if (targetLat === null || targetLng === null) {
        return NextResponse.json(
          {
            isValid: false,
            isCompleted: false,
            error:
              "This location challenge is missing target coordinates. Please contact an administrator.",
          },
          { status: 400 }
        );
      }

      const distanceMeters = haversineDistanceMeters(
        body.latitude,
        body.longitude,
        targetLat,
        targetLng
      );

      if (distanceMeters > radius) {
        return NextResponse.json({
          isValid: false,
          isCompleted: false,
          distanceMeters,
          radiusMeters: radius,
          feedback: `You are currently ${distanceMeters.toLocaleString()} meters away from ${
            challenge.locationName || "the target location"
          }. Move within ${radius} m of the location to complete this challenge.`,
        });
      }

      const now = new Date();
      const pointsAward = challenge.points || 30;
      const feedback = `Location verified! You checked in ${distanceMeters} m from ${
        challenge.locationName || "the target location"
      }. Well done!`;

      if (existing) {
        await db
          .update(interactiveChallengeProgress)
          .set({
            status: "completed",
            currentStep: 1,
            pointsEarned: Math.max(existing.pointsEarned, pointsAward),
            lastAttemptAt: now,
            lastFeedback: feedback,
            completedAt: existing.completedAt ?? now,
          })
          .where(eq(interactiveChallengeProgress.id, existing.id));
      } else {
        await db.insert(interactiveChallengeProgress).values({
          userId: user.id,
          challengeId,
          status: "completed",
          currentStep: 1,
          pointsEarned: pointsAward,
          lastAttemptAt: now,
          lastFeedback: feedback,
          completedAt: now,
        });
      }

      return NextResponse.json({
        isValid: true,
        isCompleted: true,
        distanceMeters,
        pointsEarned: pointsAward,
        feedback,
      });
    }

    return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
  } catch (err) {
    console.error("Interactive progress error:", err);
    return NextResponse.json(
      { error: "Unable to save progress right now." },
      { status: 500 }
    );
  }
}
