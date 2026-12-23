import "server-only";
import { and, desc, eq, gt, inArray, isNotNull, lte, ne, or, sql, type SQL } from "drizzle-orm";
import { DENOMINATIONS, EDUCATION, LANGUAGES, STATES, formatHeight, formatPlace, getAge } from "../options";
import { NO_FILTERS, type Connection, type ConnectionStatus, type MatchDetails, type MatchFilters, type MatchSummary, type PersonSummary } from "../types";
import { db } from "./db";
import { UserError } from "./errors";
import { listPhotos, photoUrl } from "./photos";
import { dealbreakers, photos, profiles, requests, shortlists } from "./schema";
import { describePersonality, scoreMatch, type Score, type TestResult } from "./scoring";
import { requireMember, type Member, type Profile } from "./session";
import { getDealbreakers } from "./tests";

export const PAGE_SIZE = 24;

/** Everyone this person could marry: the other gender, with their own login and both tests finished. */
const candidates = (me: Member) =>
  and(
    ne(profiles.id, me.profile.id),
    eq(profiles.gender, me.profile.gender === "man" ? "woman" : "man"),
    isNotNull(profiles.userId),
    isNotNull(profiles.personalityType),
    isNotNull(profiles.compatibilityPoints),
  );

async function myResult({ profile }: Member): Promise<TestResult | null> {
  if (!profile.personalityType || !profile.compatibilityPoints) return null;
  return { type: profile.personalityType, points: profile.compatibilityPoints, dealbreakers: await getDealbreakers(profile.id) };
}

/**
 * Scores in memory from a few short columns, so a long list of members stays quick.
 * People who clash on a deal-breaker, on either side, are left out here.
 */
async function scoreAll(mine: TestResult, where: SQL | undefined) {
  const [rows, flags] = await Promise.all([
    db().select({ id: profiles.id, type: profiles.personalityType, points: profiles.compatibilityPoints, dob: profiles.dob }).from(profiles).where(where),
    db().select({ id: dealbreakers.profileId, optionId: dealbreakers.optionId }).from(dealbreakers).innerJoin(profiles, eq(profiles.id, dealbreakers.profileId)).where(where),
  ]);
  const flagged = new Map<number, number[]>();
  for (const { id, optionId } of flags) flagged.set(id, [...(flagged.get(id) ?? []), optionId]);
  return rows.flatMap((row) => {
    const score = scoreMatch(mine, { type: row.type!, points: row.points!, dealbreakers: flagged.get(row.id) ?? [] });
    return score ? [{ id: row.id, dob: row.dob ?? "", score }] : [];
  });
}

/* ---------- Filters ---------- */

const AGE_RANGES: Record<string, [number, number]> = { "18-25": [18, 25], "26-30": [26, 30], "31-35": [31, 35], "36-99": [36, 120] };

/** Keeps only values the form can send. */
export function readFilters(params: Record<string, string | string[] | undefined>): MatchFilters {
  const one = (name: keyof MatchFilters, allowed: string[]) => allowed.find((value) => value === params[name]) ?? NO_FILTERS[name];
  return {
    q: typeof params.q === "string" ? params.q.slice(0, 80) : "",
    age: one("age", Object.keys(AGE_RANGES)),
    denomination: one("denomination", DENOMINATIONS),
    state: one("state", STATES),
    motherTongue: one("motherTongue", LANGUAGES),
    education: one("education", EDUCATION),
    quality: one("quality", ["exceptional", "great"]),
    verified: one("verified", ["yes"]),
    sort: one("sort", ["match", "new", "young"]),
  };
}

const yearsAgo = (years: number) => {
  const date = new Date();
  date.setFullYear(date.getFullYear() - years);
  return date.toISOString().slice(0, 10);
};

function conditions(f: MatchFilters): (SQL | undefined)[] {
  const range = AGE_RANGES[f.age];
  const text = f.q.trim().replace(/[\\%_]/g, "\\$&");
  return [
    range && and(lte(profiles.dob, yearsAgo(range[0])), gt(profiles.dob, yearsAgo(range[1] + 1))),
    f.denomination ? eq(profiles.denomination, f.denomination) : undefined,
    f.state ? eq(profiles.state, f.state) : undefined,
    f.motherTongue ? eq(profiles.motherTongue, f.motherTongue) : undefined,
    f.education ? eq(profiles.education, f.education) : undefined,
    f.verified ? eq(profiles.verification, "verified") : undefined,
    text
      ? sql`concat_ws(' ', ${profiles.firstName}, ${profiles.lastName}, ${profiles.profession}, ${profiles.city}, ${profiles.church}, ${profiles.denomination}, ${profiles.interests}) like ${`%${text}%`}`
      : undefined,
  ];
}

/* ---------- What a page may show ---------- */

export const fullName = (p: { firstName: string; lastName: string }) => `${p.firstName} ${p.lastName}`.trim();

export const summaryColumns = {
  id: profiles.id, publicId: profiles.publicId, firstName: profiles.firstName, lastName: profiles.lastName, dob: profiles.dob,
  profession: profiles.profession, city: profiles.city, state: profiles.state, verification: profiles.verification, denomination: profiles.denomination, photo: photos.thumb,
};

type SummaryRow = Pick<Profile, "id" | "publicId" | "firstName" | "lastName" | "dob" | "profession" | "city" | "state" | "verification" | "denomination"> & { photo: string | null };

export const toSummary = (row: SummaryRow): PersonSummary => ({
  id: row.publicId,
  name: fullName(row),
  firstName: row.firstName,
  age: row.dob ? getAge(row.dob) : 0,
  profession: row.profession,
  place: formatPlace(row),
  photo: row.photo && photoUrl(row.photo),
  verified: row.verification === "verified",
});

export const mainPhoto = and(eq(photos.profileId, profiles.id), eq(photos.isMain, true));

/** How a stored request looks from one side. */
export function toConnection(row: typeof requests.$inferSelect, myId: number): Connection {
  return {
    direction: row.senderId === myId ? "sent" : "received",
    status: row.status as ConnectionStatus,
    note: row.note,
    at: (row.answeredAt ?? row.createdAt).toISOString(),
  };
}

async function toCards(me: Member, scored: { id: number; score: Score }[]): Promise<MatchSummary[]> {
  if (!scored.length) return [];
  const ids = scored.map((s) => s.id);
  const own = me.role === "individual";
  const [people, listed, asked] = await Promise.all([
    db().select(summaryColumns).from(profiles).leftJoin(photos, mainPhoto).where(inArray(profiles.id, ids)),
    db().select({ id: shortlists.targetId, side: shortlists.side }).from(shortlists).where(and(eq(shortlists.profileId, me.profile.id), inArray(shortlists.targetId, ids))),
    // Requests are private: they are not even read for a parent.
    own ? db().select().from(requests).where(and(eq(requests.open, 1), or(eq(requests.senderId, me.profile.id), eq(requests.receiverId, me.profile.id)))) : [],
  ]);
  return scored.flatMap(({ id, score }) => {
    const person = people.find((p) => p.id === id);
    if (!person) return [];
    const row = asked.find((r) => r.senderId === id || r.receiverId === id);
    const connection = row && toConnection(row, me.profile.id);
    const on = (side: string) => listed.some((s) => s.id === id && s.side === side);
    return [{
      ...toSummary(person),
      denomination: person.denomination,
      overall: score.overall,
      quality: score.quality,
      shortlisted: on(me.role),
      connection: connection ? { direction: connection.direction, status: connection.status } : null,
      parentsPick: own && on("parent"),
    }];
  });
}

/* ---------- Reading ---------- */

const byScore = (a: { score: Score; id: number }, b: { score: Score; id: number }) => b.score.overall - a.score.overall || a.id - b.id;

/** Null until both tests are finished: there is nothing to match on before that. */
export async function searchMatches(me: Member, filters: MatchFilters, limit: number): Promise<{ total: number; matches: MatchSummary[] } | null> {
  const mine = await myResult(me);
  if (!mine) return null;
  let scored = await scoreAll(mine, and(candidates(me), ...conditions(filters)));
  if (filters.quality) scored = scored.filter((s) => s.score.quality === filters.quality);
  scored.sort(filters.sort === "new" ? (a, b) => b.id - a.id : filters.sort === "young" ? (a, b) => b.dob.localeCompare(a.dob) || a.id - b.id : byScore);
  return { total: scored.length, matches: await toCards(me, scored.slice(0, limit)) };
}

export async function countMatches(me: Member) {
  const mine = await myResult(me);
  return mine ? (await scoreAll(mine, candidates(me))).length : 0;
}

/** The person's own shortlist, or the one their parents made. */
export async function listShortlist(me: Member, side: "individual" | "parent"): Promise<MatchSummary[] | null> {
  const mine = await myResult(me);
  if (!mine) return null;
  const chosen = await db().select({ id: shortlists.targetId }).from(shortlists).where(and(eq(shortlists.profileId, me.profile.id), eq(shortlists.side, side))).orderBy(desc(shortlists.createdAt));
  if (!chosen.length) return [];
  const scored = await scoreAll(mine, and(candidates(me), inArray(profiles.id, chosen.map((c) => c.id))));
  return toCards(me, scored.sort(byScore));
}

/** "locked" means the tests are not finished, null that there is no such match. */
export async function getMatch(me: Member, publicId: string): Promise<MatchDetails | "locked" | null> {
  if (!me.profile.personalityType || !me.profile.compatibilityPoints) return "locked";
  const found = await findMatch(me, publicId);
  if (!found) return null;
  const { person, score } = found;
  const own = me.role === "individual";
  const [[card], pictures, [row]] = await Promise.all([
    toCards(me, [{ id: person.id, score }]),
    listPhotos(person.id),
    own ? db().select().from(requests).where(and(eq(requests.open, 1), pairOf(me.profile.id, person.id))).limit(1) : [],
  ]);
  const facts: [string, string][] = [
    ["Denomination", person.denomination], ["Home church", person.church], ["Lives in", formatPlace(person)], ["Mother tongue", person.motherTongue],
    ["Height", person.heightCm ? formatHeight(person.heightCm) : ""], ["Education", person.education], ["Works at", person.employer], ["Family", person.family],
  ];
  return {
    ...card,
    photos: pictures,
    personalityScore: score.personality,
    compatibilityScore: score.compatibility,
    personality: describePersonality(person.personalityType!).title,
    areas: score.areas,
    about: person.about,
    interests: person.interests.split(",").map((i) => i.trim()).filter(Boolean),
    facts: facts.filter(([, value]) => value),
    request: row ? toConnection(row, me.profile.id) : null,
  };
}

/** Someone from this person's matches, or null. Used before anything is shown, shortlisted or sent. */
export async function findMatch(me: Member, publicId: string) {
  if (!/^[0-9a-f]{12}$/.test(publicId)) return null;
  const [mine, [person]] = await Promise.all([
    myResult(me),
    db().select().from(profiles).where(and(eq(profiles.publicId, publicId), candidates(me))).limit(1),
  ]);
  if (!mine || !person) return null;
  const score = scoreMatch(mine, { type: person.personalityType!, points: person.compatibilityPoints!, dealbreakers: await getDealbreakers(person.id) });
  return score && { person, score };
}

/** The row between two people, whoever asked first. */
export const pairOf = (a: number, b: number) => and(eq(requests.lowId, Math.min(a, b)), eq(requests.highId, Math.max(a, b)));

/* ---------- Shortlisting ---------- */

export async function setShortlisted(publicId: string, on: boolean) {
  const me = await requireMember("individual", "parent");
  const side = me.role as "individual" | "parent";
  if (!me.profile.personalityType || !me.profile.compatibilityPoints) throw new UserError("Both tests must be finished first.");
  const found = await findMatch(me, publicId);
  if (!found) throw new UserError("This profile is no longer available.");
  const { person } = found;
  if (on) {
    await db().insert(shortlists).values({ profileId: me.profile.id, targetId: person.id, side }).onDuplicateKeyUpdate({ set: { side } });
  } else {
    await db().delete(shortlists).where(and(eq(shortlists.profileId, me.profile.id), eq(shortlists.targetId, person.id), eq(shortlists.side, side)));
  }
}
