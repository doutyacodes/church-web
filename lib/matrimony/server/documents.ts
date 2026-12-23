import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { and, eq } from "drizzle-orm";
import type { DocumentKind } from "../types";
import { db } from "./db";
import { UserError } from "./errors";
import { documents, profiles } from "./schema";
import { getAccount, requireMember } from "./session";

/*
 * Identity papers for verification. They are encrypted and kept in the
 * database, never in photo storage, and only an admin or the person who sent
 * them can open one.
 */

const KINDS: DocumentKind[] = ["id", "church"];

function key() {
  const secret = process.env.MATRIMONY_SECRET;
  if (!secret || secret.length < 32) throw new Error("MATRIMONY_SECRET is missing. Add a long random value so documents can be encrypted.");
  return createHash("sha256").update(`matrimony-documents:${secret}`).digest();
}

/** Ties the encrypted file to its owner, so it cannot be moved to another profile. */
const owner = (profileId: number, kind: string) => Buffer.from(`${profileId}:${kind}`);

function seal(data: Buffer, label: Buffer) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv).setAAD(label);
  const body = Buffer.concat([cipher.update(data), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]);
}

function unseal(data: Buffer, label: Buffer) {
  const decipher = createDecipheriv("aes-256-gcm", key(), data.subarray(0, 12)).setAAD(label).setAuthTag(data.subarray(12, 28));
  return Buffer.concat([decipher.update(data.subarray(28)), decipher.final()]);
}

/** Looks at the file itself. The name and type a browser sends can be anything. */
function detectType(data: Buffer) {
  if (data.subarray(0, 5).toString("latin1") === "%PDF-") return "application/pdf";
  if (data.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "image/jpeg";
  if (data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (data.subarray(0, 4).toString("latin1") === "RIFF" && data.subarray(8, 12).toString("latin1") === "WEBP") return "image/webp";
  throw new UserError("Please choose a PDF, JPG, PNG or WebP file.");
}

export async function saveDocument(kind: string, name: string, data: Buffer) {
  const me = await requireMember("individual");
  const known = KINDS.find((k) => k === kind);
  if (!known) throw new UserError("Please choose which document this is.");
  if (me.profile.verification === "verified") throw new UserError("Your profile is already verified.");
  const mime = detectType(data);
  const row = { name: name.replace(/[\p{Cc}/\\"]+/gu, " ").trim().slice(-150) || "document", mime, data: seal(data, owner(me.profile.id, known)), createdAt: new Date() };
  await db().insert(documents).values({ profileId: me.profile.id, kind: known, ...row }).onDuplicateKeyUpdate({ set: row });
}

/** File names only, never the files. */
export async function listDocuments(profileId: number): Promise<Partial<Record<DocumentKind, { name: string; image: boolean }>>> {
  const rows = await db().select({ kind: documents.kind, name: documents.name, mime: documents.mime }).from(documents).where(eq(documents.profileId, profileId));
  return Object.fromEntries(rows.map((r) => [r.kind, { name: r.name, image: r.mime.startsWith("image/") }]));
}

export async function submitForReview() {
  const me = await requireMember("individual");
  if (me.profile.verification === "verified") throw new UserError("Your profile is already verified.");
  const sent = await listDocuments(me.profile.id);
  if (!sent.id || !sent.church) throw new UserError("Please add both documents first.");
  await db().update(profiles).set({ verification: "pending", verificationNote: "", submittedAt: new Date() }).where(eq(profiles.id, me.profile.id));
}

export async function openDocument(publicId: string, kind: string) {
  const account = await getAccount();
  const own = account?.role === "individual" && account.profile?.publicId === publicId;
  if (!account || (account.role !== "admin" && !own)) return null;
  const [found] = await db().select({ profileId: documents.profileId, name: documents.name, mime: documents.mime, data: documents.data })
    .from(documents).innerJoin(profiles, eq(profiles.id, documents.profileId)).where(and(eq(profiles.publicId, publicId), eq(documents.kind, kind as DocumentKind))).limit(1);
  return found ? { name: found.name, mime: found.mime, data: unseal(found.data, owner(found.profileId, kind)) } : null;
}
