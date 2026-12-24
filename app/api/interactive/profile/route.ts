import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { interactiveDb } from "@/lib/interactive/server/db";
import {
  interactiveActivities,
  interactiveActivityRegistrations,
  interactiveChallengeProgress,
  interactiveChallenges,
} from "@/lib/interactive/server/schema";
import { getSessionUser } from "@/lib/interactive/server/session";
import { getUserPointsSummary } from "@/lib/interactive/server/queries";

export async function GET() {
  const user = await getSessionUser("user");
  if (!user) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  try {
    const db = interactiveDb();
    const [summary, progressRows, registrationRows] = await Promise.all([
      getUserPointsSummary(user.id),
      db
        .select({
          id: interactiveChallengeProgress.id,
          challengeId: interactiveChallengeProgress.challengeId,
          title: interactiveChallenges.title,
          type: interactiveChallenges.type,
          ageGroup: interactiveChallenges.ageGroup,
          status: interactiveChallengeProgress.status,
          pointsEarned: interactiveChallengeProgress.pointsEarned,
          maxPoints: interactiveChallenges.points,
          currentStep: interactiveChallengeProgress.currentStep,
          targetSteps: interactiveChallenges.targetSteps,
          completedAt: interactiveChallengeProgress.completedAt,
          updatedAt: interactiveChallengeProgress.updatedAt,
        })
        .from(interactiveChallengeProgress)
        .innerJoin(
          interactiveChallenges,
          eq(interactiveChallengeProgress.challengeId, interactiveChallenges.id)
        )
        .where(eq(interactiveChallengeProgress.userId, user.id))
        .orderBy(desc(interactiveChallengeProgress.updatedAt)),
      db
        .select({
          id: interactiveActivityRegistrations.id,
          activityId: interactiveActivityRegistrations.activityId,
          activityTitle: interactiveActivities.title,
          eventDateText: interactiveActivities.eventDateText,
          locationName: interactiveActivities.locationName,
          registrationNumber:
            interactiveActivityRegistrations.registrationNumber,
          attendeesCount: interactiveActivityRegistrations.attendeesCount,
          status: interactiveActivityRegistrations.status,
          createdAt: interactiveActivityRegistrations.createdAt,
        })
        .from(interactiveActivityRegistrations)
        .innerJoin(
          interactiveActivities,
          eq(interactiveActivityRegistrations.activityId, interactiveActivities.id)
        )
        .where(eq(interactiveActivityRegistrations.userId, user.id))
        .orderBy(desc(interactiveActivityRegistrations.createdAt)),
    ]);

    return NextResponse.json({
      user,
      summary,
      progress: progressRows,
      registrations: registrationRows,
    });
  } catch (err) {
    console.error("Interactive profile error:", err);
    return NextResponse.json(
      { error: "Unable to load profile." },
      { status: 500 }
    );
  }
}
