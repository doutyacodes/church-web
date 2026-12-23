import "server-only";
import { and, asc, count, desc, eq, isNotNull, sql } from "drizzle-orm";
import { formatHeight, formatPlace, getAge } from "../options";
import { formatDate } from "../plans";
import type { AdminPerson, DocumentKind, Photo, Verification } from "../types";
import { db } from "./db";
import { listDocuments } from "./documents";
import { UserError } from "./errors";
import { fullName } from "./matches";
import { listPhotos } from "./photos";
import { profiles } from "./schema";
import { requireAdmin, type Profile } from "./session";
import { testsDone } from "./accounts";
import { paragraph } from "./validate";

/* Admins see profiles and documents. Test answers, requests and chats are never read here. */

const LIST_SIZE = 200;

const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" });
function joinedLabel(date: Date) {
  const days = Math.round((Date.parse(day.format(new Date())) - Date.parse(day.format(date))) / 864e5);
  return days <= 0 ? "Today" : days === 1 ? "Yesterday" : days < 60 ? `${days} days ago` : formatDate(date.toISOString());
}

const toAdminPerson = (p: Profile): AdminPerson => ({
  id: p.publicId, name: fullName(p), city: p.city, church: p.church, denomination: p.denomination,
  startedBy: p.startedBy === "parent" ? "Parent" : "Individual", joined: joinedLabel(p.createdAt), status: p.verification,
});

/** Profiles become visible here once their basic details are in. */
const started = isNotNull(profiles.detailsAt);

export async function countByStatus(): Promise<Record<Verification, number>> {
  await requireAdmin();
  const rows = await db().select({ status: profiles.verification, total: count() }).from(profiles).where(started).groupBy(profiles.verification);
  const of = (status: Verification) => rows.find((r) => r.status === status)?.total ?? 0;
  return { pending: of("pending"), changes: of("changes"), unverified: of("unverified"), verified: of("verified") };
}

export async function listByStatus(status: Verification, limit = LIST_SIZE): Promise<AdminPerson[]> {
  await requireAdmin();
  const rows = await db().select().from(profiles).where(and(started, eq(profiles.verification, status))).orderBy(asc(sql`coalesce(${profiles.submittedAt}, ${profiles.createdAt})`)).limit(limit);
  return rows.map(toAdminPerson);
}

export async function searchPeople(query: string): Promise<{ total: number; people: AdminPerson[] }> {
  await requireAdmin();
  const text = query.trim().slice(0, 80).replace(/[\\%_]/g, "\\$&");
  const where = and(started, text ? sql`concat_ws(' ', ${profiles.firstName}, ${profiles.lastName}, ${profiles.city}, ${profiles.church}, ${profiles.denomination}) like ${`%${text}%`}` : undefined);
  const [[{ total }], rows] = await Promise.all([
    db().select({ total: count() }).from(profiles).where(where),
    db().select().from(profiles).where(where).orderBy(desc(profiles.id)).limit(LIST_SIZE),
  ]);
  return { total, people: rows.map(toAdminPerson) };
}

export interface ReviewItem extends AdminPerson {
  note: string;
  facts: [string, string][];
  photos: Photo[];
  documents: { kind: DocumentKind; title: string; name: string; image: boolean; url: string }[];
  ready: boolean;
}

export async function getPerson(publicId: string): Promise<ReviewItem | null> {
  await requireAdmin();
  const [p] = await db().select().from(profiles).where(and(started, eq(profiles.publicId, publicId))).limit(1);
  if (!p) return null;
  const [files, pictures] = await Promise.all([listDocuments(p.id), listPhotos(p.id)]);
  const titles: [DocumentKind, string][] = [["id", "Photo identity document"], ["church", "Letter from the church"]];
  return {
    ...toAdminPerson(p),
    note: p.verificationNote,
    facts: [
      ["Full name", fullName(p)], ["Date of birth", p.dob ? `${formatDate(p.dob)} (${getAge(p.dob)})` : ""], ["Denomination", p.denomination], ["Home church", p.church],
      ["Lives in", formatPlace(p)], ["Height", p.heightCm ? formatHeight(p.heightCm) : ""], ["Education", p.education], ["Profession", p.profession],
      ["Own login", p.userId ? "Yes" : "Not yet"], ["Both tests finished", testsDone(p) ? "Yes" : "No"],
    ],
    photos: pictures,
    documents: titles.flatMap(([kind, title]) => { const file = files[kind]; return file ? [{ kind, title, ...file, url: `/api/matrimony/documents/${p.publicId}/${kind}` }] : []; }),
    ready: !!files.id && !!files.church,
  };
}

export async function reviewPerson(publicId: string, decision: "verified" | "changes" | "pending", note: string) {
  const admin = await requireAdmin();
  if (!["verified", "changes", "pending"].includes(decision)) throw new UserError("Please choose a decision.");
  const text = paragraph(note, "your message", 400);
  if (decision === "changes" && !text) throw new UserError("Please say what needs to change.");
  const [p] = await db().select({ id: profiles.id }).from(profiles).where(eq(profiles.publicId, publicId)).limit(1);
  if (!p) throw new UserError("This profile is no longer there.");
  if (decision === "verified") {
    const sent = await listDocuments(p.id);
    if (!sent.id || !sent.church) throw new UserError("Both documents are needed before a profile can be verified.");
  }
  await db().update(profiles).set({ verification: decision, verificationNote: decision === "changes" ? text : "", reviewedAt: new Date(), reviewedBy: admin.userId }).where(eq(profiles.id, p.id));
}

