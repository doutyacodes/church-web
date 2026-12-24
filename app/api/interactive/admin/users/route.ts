import { NextResponse } from "next/server";
import { desc, eq, sql } from "drizzle-orm";
import { interactiveDb } from "@/lib/interactive/server/db";
import {
  interactiveChallengeProgress,
  interactiveUsers,
} from "@/lib/interactive/server/schema";
import { getSessionUser } from "@/lib/interactive/server/session";

export async function GET() {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });

  const rows = await interactiveDb()
    .select({
      id: interactiveUsers.id,
      name: interactiveUsers.name,
      email: interactiveUsers.email,
      dob: interactiveUsers.dob,
      ageGroup: interactiveUsers.ageGroup,
      parish: interactiveUsers.parish,
      role: interactiveUsers.role,
      createdAt: interactiveUsers.createdAt,
      totalPoints: sql<number>`COALESCE(SUM(${interactiveChallengeProgress.pointsEarned}), 0)`,
      completedChallenges: sql<number>`COALESCE(SUM(CASE WHEN ${interactiveChallengeProgress.status} = 'completed' THEN 1 ELSE 0 END), 0)`,
    })
    .from(interactiveUsers)
    .leftJoin(
      interactiveChallengeProgress,
      eq(interactiveUsers.id, interactiveChallengeProgress.userId)
    )
    .groupBy(interactiveUsers.id)
    .orderBy(desc(interactiveUsers.createdAt));

  return NextResponse.json({
    users: rows.map((r) => ({
      ...r,
      totalPoints: Number(r.totalPoints || 0),
      completedChallenges: Number(r.completedChallenges || 0),
    })),
  });
}
