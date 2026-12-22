import bcrypt from "bcryptjs";
import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import {
  AUTH_COOKIE_NAME,
  PRESET_USERS,
  type SessionUser,
} from "@/lib/auth-shared";

export { AUTH_COOKIE_NAME, PRESET_USERS, type SessionUser };

const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET ||
    "qoupled-church-matrimony-dev-secret-change-in-production"
);

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSessionToken(user: SessionUser): Promise<string> {
  return new SignJWT({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatarUrl: user.avatarUrl || "",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(SECRET_KEY);
}

export async function verifySessionToken(
  token: string
): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY);
    if (!payload || typeof payload.id !== "number") return null;
    return {
      id: payload.id,
      name: String(payload.name || "Member"),
      email: String(payload.email || ""),
      role: payload.role === "admin" ? "admin" : "member",
      avatarUrl: payload.avatarUrl ? String(payload.avatarUrl) : undefined,
    };
  } catch {
    return null;
  }
}

export async function getServerUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
    if (!token) return null;
    return verifySessionToken(token);
  } catch {
    return null;
  }
}
