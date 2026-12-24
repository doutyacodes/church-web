import "server-only";
import { and, asc, desc, eq, or, sql } from "drizzle-orm";
import { interactiveDb } from "./db";
import {
  interactiveActivities,
  interactiveActivityRegistrations,
  interactiveChallengeOptions,
  interactiveChallengeProgress,
  interactiveChallengeQuestions,
  interactiveChallenges,
  interactiveHeroSlides,
} from "./schema";

export interface HeroSlideDto {
  id: number;
  title: string;
  subtitle: string | null;
  imageUrl: string;
  ctaLabel: string | null;
  ctaHref: string | null;
}

export interface ActivityDto {
  id: number;
  title: string;
  subtitle: string | null;
  description: string | null;
  locationName: string | null;
  eventDateText: string | null;
  priceText: string | null;
  isFree: boolean;
  coverImage: string | null;
  hostName: string | null;
  hostTitle: string | null;
  whatToExpect: string[];
  registrationNotes: string | null;
  maxParticipants: number | null;
  isActive: boolean;
}

export interface ChallengeDto {
  id: number;
  title: string;
  description: string | null;
  coverImage: string | null;
  type: "quiz" | "location" | "pedometer" | "photo";
  ageGroup: "kids" | "youth" | "all";
  points: number;
  pointsPerQuestion: number;
  targetSteps: number | null;
  locationName: string | null;
  latitude: string | null;
  longitude: string | null;
  radiusMeters: number | null;
  requirePhoto: boolean;
  photoInstruction: string | null;
  isActive: boolean;
  userStatus?: "in_progress" | "completed" | null;
  userPoints?: number;
}

export async function getActiveHeroSlides(): Promise<HeroSlideDto[]> {
  try {
    const rows = await interactiveDb()
      .select({
        id: interactiveHeroSlides.id,
        title: interactiveHeroSlides.title,
        subtitle: interactiveHeroSlides.subtitle,
        imageUrl: interactiveHeroSlides.imageUrl,
        ctaLabel: interactiveHeroSlides.ctaLabel,
        ctaHref: interactiveHeroSlides.ctaHref,
      })
      .from(interactiveHeroSlides)
      .where(eq(interactiveHeroSlides.isActive, true))
      .orderBy(asc(interactiveHeroSlides.displayOrder), asc(interactiveHeroSlides.id));
    return rows;
  } catch {
    return [];
  }
}

export async function getActiveActivities(): Promise<ActivityDto[]> {
  try {
    const rows = await interactiveDb()
      .select()
      .from(interactiveActivities)
      .where(eq(interactiveActivities.isActive, true))
      .orderBy(desc(interactiveActivities.createdAt), desc(interactiveActivities.id));
    return rows.map((r) => ({
      id: r.id,
      title: r.title,
      subtitle: r.subtitle,
      description: r.description,
      locationName: r.locationName,
      eventDateText: r.eventDateText,
      priceText: r.priceText,
      isFree: r.isFree,
      coverImage: r.coverImage,
      hostName: r.hostName,
      hostTitle: r.hostTitle,
      whatToExpect: Array.isArray(r.whatToExpect) ? r.whatToExpect : [],
      registrationNotes: r.registrationNotes,
      maxParticipants: r.maxParticipants,
      isActive: r.isActive,
    }));
  } catch {
    return [];
  }
}

export async function getActivityById(id: number): Promise<ActivityDto | null> {
  try {
    const rows = await interactiveDb()
      .select()
      .from(interactiveActivities)
      .where(eq(interactiveActivities.id, id))
      .limit(1);
    const r = rows[0];
    if (!r) return null;
    return {
      id: r.id,
      title: r.title,
      subtitle: r.subtitle,
      description: r.description,
      locationName: r.locationName,
      eventDateText: r.eventDateText,
      priceText: r.priceText,
      isFree: r.isFree,
      coverImage: r.coverImage,
      hostName: r.hostName,
      hostTitle: r.hostTitle,
      whatToExpect: Array.isArray(r.whatToExpect) ? r.whatToExpect : [],
      registrationNotes: r.registrationNotes,
      maxParticipants: r.maxParticipants,
      isActive: r.isActive,
    };
  } catch {
    return null;
  }
}

export async function getActiveChallenges(options?: {
  ageGroup?: "kids" | "youth" | "all";
  type?: "quiz" | "location" | "pedometer" | "photo";
  userId?: number | null;
}): Promise<ChallengeDto[]> {
  try {
    const conditions = [eq(interactiveChallenges.isActive, true)];
    if (options?.ageGroup === "kids" || options?.ageGroup === "youth") {
      conditions.push(
        or(
          eq(interactiveChallenges.ageGroup, options.ageGroup),
          eq(interactiveChallenges.ageGroup, "all")
        )!
      );
    }
    if (options?.type) {
      conditions.push(eq(interactiveChallenges.type, options.type));
    }

    const rows = await interactiveDb()
      .select({
        id: interactiveChallenges.id,
        title: interactiveChallenges.title,
        description: interactiveChallenges.description,
        coverImage: interactiveChallenges.coverImage,
        type: interactiveChallenges.type,
        ageGroup: interactiveChallenges.ageGroup,
        points: interactiveChallenges.points,
        pointsPerQuestion: interactiveChallenges.pointsPerQuestion,
        targetSteps: interactiveChallenges.targetSteps,
        locationName: interactiveChallenges.locationName,
        latitude: interactiveChallenges.latitude,
        longitude: interactiveChallenges.longitude,
        radiusMeters: interactiveChallenges.radiusMeters,
        requirePhoto: interactiveChallenges.requirePhoto,
        photoInstruction: interactiveChallenges.photoInstruction,
        isActive: interactiveChallenges.isActive,
      })
      .from(interactiveChallenges)
      .where(and(...conditions))
      .orderBy(desc(interactiveChallenges.createdAt), desc(interactiveChallenges.id));

    const progressMap = new Map<
      number,
      { status: "in_progress" | "completed"; pointsEarned: number }
    >();
    if (options?.userId) {
      const progRows = await interactiveDb()
        .select({
          challengeId: interactiveChallengeProgress.challengeId,
          status: interactiveChallengeProgress.status,
          pointsEarned: interactiveChallengeProgress.pointsEarned,
        })
        .from(interactiveChallengeProgress)
        .where(eq(interactiveChallengeProgress.userId, options.userId));
      for (const p of progRows) {
        progressMap.set(p.challengeId, {
          status: p.status,
          pointsEarned: p.pointsEarned,
        });
      }
    }

    return rows.map((r) => {
      const prog = progressMap.get(r.id);
      return {
        ...r,
        userStatus: prog?.status ?? null,
        userPoints: prog?.pointsEarned ?? 0,
      };
    });
  } catch {
    return [];
  }
}

export async function getChallengeDetail(
  id: number,
  userId?: number | null
) {
  try {
    const [challenge] = await interactiveDb()
      .select({
        id: interactiveChallenges.id,
        title: interactiveChallenges.title,
        description: interactiveChallenges.description,
        coverImage: interactiveChallenges.coverImage,
        type: interactiveChallenges.type,
        ageGroup: interactiveChallenges.ageGroup,
        points: interactiveChallenges.points,
        pointsPerQuestion: interactiveChallenges.pointsPerQuestion,
        targetSteps: interactiveChallenges.targetSteps,
        locationName: interactiveChallenges.locationName,
        latitude: interactiveChallenges.latitude,
        longitude: interactiveChallenges.longitude,
        radiusMeters: interactiveChallenges.radiusMeters,
        requirePhoto: interactiveChallenges.requirePhoto,
        photoInstruction: interactiveChallenges.photoInstruction,
        isActive: interactiveChallenges.isActive,
      })
      .from(interactiveChallenges)
      .where(eq(interactiveChallenges.id, id))
      .limit(1);

    if (!challenge) return null;

    let questions: {
      id: number;
      question: string;
      orderIndex: number;
      options: { id: number; optionText: string; orderIndex: number }[];
    }[] = [];

    if (challenge.type === "quiz") {
      const qRows = await interactiveDb()
        .select()
        .from(interactiveChallengeQuestions)
        .where(eq(interactiveChallengeQuestions.challengeId, id))
        .orderBy(asc(interactiveChallengeQuestions.orderIndex), asc(interactiveChallengeQuestions.id));

      const opts = await interactiveDb()
        .select({
          id: interactiveChallengeOptions.id,
          questionId: interactiveChallengeOptions.questionId,
          optionText: interactiveChallengeOptions.optionText,
          orderIndex: interactiveChallengeOptions.orderIndex,
        })
        .from(interactiveChallengeOptions)
        .innerJoin(
          interactiveChallengeQuestions,
          eq(
            interactiveChallengeOptions.questionId,
            interactiveChallengeQuestions.id
          )
        )
        .where(eq(interactiveChallengeQuestions.challengeId, id))
        .orderBy(asc(interactiveChallengeOptions.orderIndex), asc(interactiveChallengeOptions.id));

      questions = qRows.map((q) => ({
        id: q.id,
        question: q.question,
        orderIndex: q.orderIndex,
        options: opts
          .filter((o) => o.questionId === q.id)
          .map((o) => ({
            id: o.id,
            optionText: o.optionText,
            orderIndex: o.orderIndex,
          })),
      }));
    }

    let progress = null;
    if (userId) {
      const [p] = await interactiveDb()
        .select()
        .from(interactiveChallengeProgress)
        .where(
          and(
            eq(interactiveChallengeProgress.userId, userId),
            eq(interactiveChallengeProgress.challengeId, id)
          )
        )
        .limit(1);
      if (p) {
        progress = {
          status: p.status,
          currentStep: p.currentStep,
          pointsEarned: p.pointsEarned,
          quizAnswers: p.quizAnswers ?? [],
          lastAttemptAt: p.lastAttemptAt?.toISOString() ?? null,
          lastFeedback: p.lastFeedback,
          completedAt: p.completedAt?.toISOString() ?? null,
        };
      }
    }

    return { challenge, questions, progress };
  } catch {
    return null;
  }
}

export async function getUserPointsSummary(userId: number): Promise<{
  totalPoints: number;
  completedCount: number;
  registrationsCount: number;
}> {
  try {
    const [pts] = await interactiveDb()
      .select({
        totalPoints: sql<number>`COALESCE(SUM(${interactiveChallengeProgress.pointsEarned}), 0)`,
        completedCount: sql<number>`COALESCE(SUM(CASE WHEN ${interactiveChallengeProgress.status} = 'completed' THEN 1 ELSE 0 END), 0)`,
      })
      .from(interactiveChallengeProgress)
      .where(eq(interactiveChallengeProgress.userId, userId));

    const [regs] = await interactiveDb()
      .select({
        count: sql<number>`COUNT(*)`,
      })
      .from(interactiveActivityRegistrations)
      .where(eq(interactiveActivityRegistrations.userId, userId));

    return {
      totalPoints: Number(pts?.totalPoints ?? 0),
      completedCount: Number(pts?.completedCount ?? 0),
      registrationsCount: Number(regs?.count ?? 0),
    };
  } catch {
    return { totalPoints: 0, completedCount: 0, registrationsCount: 0 };
  }
}
