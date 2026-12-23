import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { and, eq, gt, lt, or, sql } from "drizzle-orm";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { cache } from "react";
import type { Role } from "../types";
import { db } from "./db";
import { UserError } from "./errors";
import { memberships, parents, profiles, sessions, users } from "./schema";

const COOKIE = "matrimony_session";
const DAYS: Record<Role, number> = { individual: 30, parent: 30, admin: 1 };

const hash = (token: string) => createHash("sha256").update(token).digest("hex");

export async function startSession(userId: number, role: Role) {
  const token = randomBytes(32).toString("base64url");
  const now = new Date();
  const expiresAt = new Date(now.getTime() + DAYS[role] * 864e5);
  const jar = await cookies();
  const old = jar.get(COOKIE)?.value;
  // Clears out old sessions as a side effect of people logging in.
  await db().delete(sessions).where(old ? or(lt(sessions.expiresAt, now), eq(sessions.id, hash(old))) : lt(sessions.expiresAt, now));
  await db().insert(sessions).values({ id: hash(token), userId, expiresAt });
  jar.set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", expires: expiresAt });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await db().delete(sessions).where(eq(sessions.id, hash(token)));
  jar.delete(COOKIE);
}

/** A full row, including internal test codes. Never hand this to a page component in the browser. */
export type Profile = typeof profiles.$inferSelect;

export interface Account {
  userId: number;
  role: Role;
  name: string;
  email: string;
  /** Their own profile, or for a parent their son's or daughter's. */
  profile: Profile | null;
  membershipEnds: Date | null;
}

export type Member = Account & { profile: Profile };

/** Who is asking. Read from the database every time, so removed access ends at once. */
export const getAccount = cache(async (): Promise<Account | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  // Tells Next.js that everything from here on belongs to one visit and is never prepared ahead.
  await io();
  const [row] = await db()
    .select({
      userId: users.id,
      role: users.role,
      name: users.name,
      email: users.email,
      profile: profiles,
      membershipEnds: sql<string | null>`(select max(${memberships.endsAt}) from ${memberships} where ${memberships.profileId} = ${profiles.id})`,
    })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .leftJoin(parents, eq(parents.userId, users.id))
    .leftJoin(profiles, or(eq(profiles.userId, users.id), eq(profiles.id, parents.profileId)))
    .where(and(eq(sessions.id, hash(token)), gt(sessions.expiresAt, new Date())))
    .limit(1);
  if (!row) return null;
  return { ...row, membershipEnds: row.membershipEnds ? new Date(`${row.membershipEnds.replace(" ", "T")}Z`) : null };
});

/** For actions: the caller must have this role, whatever page they came from. */
export async function requireMember(...roles: ("individual" | "parent")[]): Promise<Member> {
  const account = await getAccount();
  if (!account) throw new UserError("Please log in again.");
  if (!account.profile || !roles.some((role) => role === account.role)) throw new UserError("Your account cannot do this.");
  return account as Member;
}

export async function requireAdmin(): Promise<Account> {
  const account = await getAccount();
  if (account?.role !== "admin") throw new UserError("Please log in again.");
  return account;
}
