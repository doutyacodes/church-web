import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { and, eq, gt } from "drizzle-orm";
import { interactiveDb } from "./db";
import { interactiveSessions, interactiveUsers } from "./schema";

export const USER_COOKIE = "jsc_interactive_session";
export const ADMIN_COOKIE = "jsc_interactive_admin";
const SESSION_TTL_DAYS = 14;

export interface SessionUser {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  dob: string | null;
  ageGroup: "kids" | "youth";
  parish: string | null;
  role: "user" | "admin";
}

function hashToken(raw: string): string {
  return createHash("sha256").update(raw).digest("hex");
}

function formatDob(value: Date | string | null): string | null {
  if (!value) return null;
  if (typeof value === "string") return value.slice(0, 10);
  return value.toISOString().slice(0, 10);
}

export async function createSession(
  userId: number,
  kind: "user" | "admin"
): Promise<void> {
  const raw = randomBytes(32).toString("hex");
  const tokenHash = hashToken(raw);
  const expiresAt = new Date(
    Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000
  );

  await interactiveDb().insert(interactiveSessions).values({
    id: tokenHash,
    userId,
    kind,
    expiresAt,
  });

  const store = await cookies();
  store.set(kind === "admin" ? ADMIN_COOKIE : USER_COOKIE, raw, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession(kind: "user" | "admin"): Promise<void> {
  const cookieName = kind === "admin" ? ADMIN_COOKIE : USER_COOKIE;
  const store = await cookies();
  const raw = store.get(cookieName)?.value;
  if (raw) {
    try {
      await interactiveDb()
        .delete(interactiveSessions)
        .where(eq(interactiveSessions.id, hashToken(raw)));
    } catch {
      // Ignore cleanup errors during logout
    }
  }
  store.delete(cookieName);
}

export async function getSessionUser(
  kind: "user" | "admin" = "user"
): Promise<SessionUser | null> {
  const cookieName = kind === "admin" ? ADMIN_COOKIE : USER_COOKIE;
  const store = await cookies();
  const raw = store.get(cookieName)?.value;
  if (!raw) return null;

  try {
    const tokenHash = hashToken(raw);
    const now = new Date();
    const rows = await interactiveDb()
      .select({
        id: interactiveUsers.id,
        name: interactiveUsers.name,
        email: interactiveUsers.email,
        phone: interactiveUsers.phone,
        dob: interactiveUsers.dob,
        ageGroup: interactiveUsers.ageGroup,
        parish: interactiveUsers.parish,
        role: interactiveUsers.role,
        isActive: interactiveUsers.isActive,
      })
      .from(interactiveSessions)
      .innerJoin(
        interactiveUsers,
        eq(interactiveSessions.userId, interactiveUsers.id)
      )
      .where(
        and(
          eq(interactiveSessions.id, tokenHash),
          eq(interactiveSessions.kind, kind),
          gt(interactiveSessions.expiresAt, now)
        )
      )
      .limit(1);

    const row = rows[0];
    if (!row || !row.isActive) return null;
    if (kind === "admin" && row.role !== "admin") return null;

    return {
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone,
      dob: formatDob(row.dob),
      ageGroup: row.ageGroup,
      parish: row.parish,
      role: row.role,
    };
  } catch {
    return null;
  }
}
