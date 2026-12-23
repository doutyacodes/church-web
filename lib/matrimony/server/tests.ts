import "server-only";
import { and, count, eq, sql } from "drizzle-orm";
import { MAX_DEALBREAKERS, QUESTIONS, TOPICS } from "../questions";
import type { TestName } from "../types";
import { db, type Transaction } from "./db";
import { UserError } from "./errors";
import { answers, dealbreakers, profiles } from "./schema";
import { compatibilityPoints, describePersonality, personalityType, type Answers } from "./scoring";
import { requireMember, type Member } from "./session";

const isDone = (me: Member, test: TestName) => !!(test === "personality" ? me.profile.personalityType : me.profile.compatibilityPoints);

/** Only the person themself, only while the test is open, and only in order. */
async function openTest(test: TestName) {
  if (!(test in QUESTIONS)) throw new UserError("Unknown test.");
  const me = await requireMember("individual");
  if (isDone(me, test)) throw new UserError("You have finished this test, so its answers can no longer be changed.");
  if (test === "compatibility" && !isDone(me, "personality")) throw new UserError("Please finish the personality test first.");
  return me;
}

/** The question an option belongs to, or an error when the pair is made up. */
function checkOption(test: TestName, questionId: number, optionId: number) {
  const question = QUESTIONS[test].find((q) => q.id === questionId);
  if (!question?.options.some((o) => o.id === optionId)) throw new UserError("That is not one of the answers.");
}

const questionOf = (optionId: number) => QUESTIONS.compatibility.find((q) => q.options.some((o) => o.id === optionId))?.id;

export async function getProgress(me: Member) {
  const rows = await db().select({ test: answers.test, total: count() }).from(answers).where(eq(answers.profileId, me.profile.id)).groupBy(answers.test);
  const of = (test: TestName) => ({ answered: rows.find((r) => r.test === test)?.total ?? 0, total: QUESTIONS[test].length, done: isDone(me, test) });
  return { personality: of("personality"), compatibility: of("compatibility") };
}

export async function getSavedAnswers(me: Member, test: TestName) {
  const [given, flagged] = await Promise.all([
    db().select({ questionId: answers.questionId, optionId: answers.optionId }).from(answers).where(and(eq(answers.profileId, me.profile.id), eq(answers.test, test))),
    test === "compatibility" ? getDealbreakers(me.profile.id) : [],
  ]);
  return { answers: Object.fromEntries(given.map((a) => [a.questionId, a.optionId])) as Answers, dealbreakers: flagged };
}

export async function getDealbreakers(profileId: number) {
  const rows = await db().select({ optionId: dealbreakers.optionId }).from(dealbreakers).where(eq(dealbreakers.profileId, profileId));
  return rows.map((r) => r.optionId);
}

const putAnswers = (tx: Transaction, profileId: number, test: TestName, given: [number, number][]) =>
  tx.insert(answers).values(given.map(([questionId, optionId]) => ({ profileId, test, questionId, optionId }))).onDuplicateKeyUpdate({ set: { optionId: sql`values(${answers.optionId})` } });

export async function saveAnswer(test: TestName, questionId: number, optionId: number) {
  const me = await openTest(test);
  checkOption(test, questionId, optionId);
  await db().transaction(async (tx) => {
    await putAnswers(tx, me.profile.id, test, [[questionId, optionId]]);
    // Your own answer cannot also be your deal-breaker.
    if (test === "compatibility") await tx.delete(dealbreakers).where(and(eq(dealbreakers.profileId, me.profile.id), eq(dealbreakers.optionId, optionId)));
  });
}

/**
 * Closes a test. The page sends all answers again, so one that failed to save
 * on the way is not lost.
 */
export async function finishTest(test: TestName, given: Answers, flagged: number[] = []) {
  const me = await openTest(test);
  const list = QUESTIONS[test].map((q): [number, number] => {
    const optionId = Number(given?.[q.id]);
    checkOption(test, q.id, optionId);
    return [q.id, optionId];
  });
  const all: Answers = Object.fromEntries(list);
  const chosen = new Set(Object.values(all));
  const flags = [...new Set(flagged.map(Number))].map((optionId) => ({ optionId, questionId: questionOf(optionId) }));
  if (test === "compatibility") {
    if (flags.length > MAX_DEALBREAKERS || new Set(flags.map((f) => f.questionId)).size !== flags.length || flags.some((f) => !f.questionId || chosen.has(f.optionId))) {
      throw new UserError(`Please mark up to ${MAX_DEALBREAKERS} deal-breakers, one per question.`);
    }
  }
  const result = test === "personality" ? { personalityType: personalityType(all) } : { compatibilityPoints: compatibilityPoints(all) };
  await db().transaction(async (tx) => {
    await putAnswers(tx, me.profile.id, test, list);
    if (test === "compatibility") {
      await tx.delete(dealbreakers).where(eq(dealbreakers.profileId, me.profile.id));
      if (flags.length) await tx.insert(dealbreakers).values(flags.map((f) => ({ profileId: me.profile.id, questionId: f.questionId!, optionId: f.optionId })));
    }
    await tx.update(profiles).set(result).where(eq(profiles.id, me.profile.id));
  });
}

/** Keeps unfinished deal-breakers, so someone can stop and come back. */
export async function saveDealbreakers(flagged: number[]) {
  const me = await openTest("compatibility");
  const flags = [...new Set(flagged.map(Number))].slice(0, MAX_DEALBREAKERS).flatMap((optionId) => {
    const questionId = questionOf(optionId);
    return questionId ? [{ profileId: me.profile.id, questionId, optionId }] : [];
  });
  await db().transaction(async (tx) => {
    await tx.delete(dealbreakers).where(eq(dealbreakers.profileId, me.profile.id));
    if (flags.length) await tx.insert(dealbreakers).values(flags);
  });
}

/** Plain words only. The code behind them is never returned. */
export const getPersonality = (me: Member) => (me.profile.personalityType ? describePersonality(me.profile.personalityType) : null);

export async function getOwnDealbreakers(me: Member) {
  return (await getDealbreakers(me.profile.id)).flatMap((optionId) => {
    const question = QUESTIONS.compatibility.find((q) => q.options.some((o) => o.id === optionId));
    return question ? [{ topic: TOPICS[question.id], answer: question.options.find((o) => o.id === optionId)!.text }] : [];
  });
}
