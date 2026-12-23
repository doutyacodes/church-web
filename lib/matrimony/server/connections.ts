import "server-only";
import { and, asc, count, desc, eq, gt, inArray, isNull, ne, or, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/mysql-core";
import type { ChatMessage, ChatSummary, PersonSummary, RequestItem } from "../types";
import { db } from "./db";
import { UserError, isDuplicate } from "./errors";
import { findMatch, mainPhoto, pairOf, summaryColumns, toConnection, toSummary } from "./matches";
import { messages, photos, profiles, requests } from "./schema";
import { requireMember, type Member } from "./session";
import { paragraph } from "./validate";

/*
 * Requests and chats belong to the two people alone. Every function here is for
 * the individual: nothing in this file may ever be called for a parent or admin.
 */

const involves = (id: number) => or(eq(requests.senderId, id), eq(requests.receiverId, id));
const otherId = (row: typeof requests.$inferSelect, myId: number) => (row.senderId === myId ? row.receiverId : row.senderId);

function mustBeIndividual(me: Member) {
  if (me.role !== "individual") throw new Error("Requests and chats are private to the individual.");
}

/** Numbers for the tabs. */
export async function getTabCounts(me: Member) {
  mustBeIndividual(me);
  const [[waiting], [unread]] = await Promise.all([
    db().select({ total: count() }).from(requests).where(and(eq(requests.receiverId, me.profile.id), eq(requests.open, 1), eq(requests.status, "pending"))),
    db().select({ total: count() }).from(messages).innerJoin(requests, eq(requests.id, messages.requestId))
      .where(and(involves(me.profile.id), eq(requests.open, 1), eq(requests.status, "accepted"), ne(messages.senderId, me.profile.id), isNull(messages.readAt))),
  ]);
  return { requests: waiting.total, messages: unread.total };
}

async function people(ids: number[]) {
  const rows = ids.length ? await db().select(summaryColumns).from(profiles).leftJoin(photos, mainPhoto).where(inArray(profiles.id, ids)) : [];
  return new Map(rows.map((row) => [row.id, toSummary(row)]));
}

export async function listRequests(me: Member): Promise<RequestItem[]> {
  mustBeIndividual(me);
  const rows = await db().select().from(requests).where(and(involves(me.profile.id), eq(requests.open, 1))).orderBy(desc(requests.id));
  const found = await people(rows.map((r) => otherId(r, me.profile.id)));
  return rows.flatMap((row) => {
    const person = found.get(otherId(row, me.profile.id));
    return person ? [{ ...person, ...toConnection(row, me.profile.id) }] : [];
  });
}

/* ---------- Changing a request ---------- */

/** The open request between me and someone, found by their public id. */
async function openRequest(me: Member, publicId: string) {
  const [row] = await db()
    .select({ request: requests, firstName: profiles.firstName })
    .from(profiles).innerJoin(requests, and(eq(requests.open, 1), or(
      and(eq(requests.senderId, me.profile.id), eq(requests.receiverId, profiles.id)),
      and(eq(requests.receiverId, me.profile.id), eq(requests.senderId, profiles.id)),
    )))
    .where(eq(profiles.publicId, publicId)).limit(1);
  return row ?? null;
}

export async function sendRequest(publicId: string, note: string) {
  const me = await requireMember("individual");
  const text = paragraph(note, "your note", 300);
  if (!me.profile.personalityType || !me.profile.compatibilityPoints) throw new UserError("Please finish both tests first.");
  const found = await findMatch(me, publicId);
  if (!found) throw new UserError("This profile is no longer available.");
  const { person } = found;
  const myId = me.profile.id;
  try {
    await db().transaction(async (tx) => {
      const [existing] = await tx.select().from(requests).where(and(eq(requests.open, 1), pairOf(myId, person.id))).for("update");
      if (existing) {
        const mine = existing.senderId === myId;
        if (existing.status === "accepted") throw new UserError(`You and ${person.firstName} are already connected.`);
        if (existing.status === "pending") throw new UserError(mine ? "You have already sent a request." : `${person.firstName} has already sent you a request.`);
        // Someone who was turned down cannot ask again. The one who declined may change their mind.
        if (mine) throw new UserError(`${person.firstName} did not accept your last request.`);
        await tx.update(requests).set({ open: null, closedAt: new Date() }).where(eq(requests.id, existing.id));
      }
      await tx.insert(requests).values({ senderId: myId, receiverId: person.id, lowId: Math.min(myId, person.id), highId: Math.max(myId, person.id), note: text });
    });
  } catch (error) {
    if (isDuplicate(error)) throw new UserError("There is already a request between you.");
    throw error;
  }
}

export async function withdrawRequest(publicId: string) {
  const me = await requireMember("individual");
  const found = await openRequest(me, publicId);
  if (found?.request.status !== "pending" || found.request.senderId !== me.profile.id) throw new UserError("This request can no longer be withdrawn.");
  await db().update(requests).set({ status: "withdrawn", open: null, closedAt: new Date() }).where(and(eq(requests.id, found.request.id), eq(requests.status, "pending")));
}

export async function answerRequest(publicId: string, accept: boolean) {
  const me = await requireMember("individual");
  const found = await openRequest(me, publicId);
  // Only the person who was asked can answer.
  if (found?.request.status !== "pending" || found.request.receiverId !== me.profile.id) throw new UserError("This request is no longer waiting for an answer.");
  await db().update(requests).set({ status: accept ? "accepted" : "declined", answeredAt: new Date() }).where(and(eq(requests.id, found.request.id), eq(requests.status, "pending"), eq(requests.open, 1)));
}

export async function endConnection(publicId: string) {
  const me = await requireMember("individual");
  const found = await openRequest(me, publicId);
  if (found?.request.status !== "accepted") return;
  await db().update(requests).set({ status: "ended", open: null, closedAt: new Date() }).where(eq(requests.id, found.request.id));
}

/* ---------- Chat ---------- */

const THREAD_SIZE = 200;

const toMessage = (row: typeof messages.$inferSelect, myId: number): ChatMessage => ({ id: row.id, mine: row.senderId === myId, text: row.body, at: row.createdAt.toISOString() });

/** Only two people who are connected right now have a chat. */
async function openChat(me: Member, publicId: string) {
  mustBeIndividual(me);
  const found = await openRequest(me, publicId);
  return found?.request.status === "accepted" ? found.request : null;
}

export async function listChats(me: Member): Promise<ChatSummary[]> {
  mustBeIndividual(me);
  const rows = await db().select().from(requests).where(and(involves(me.profile.id), eq(requests.open, 1), eq(requests.status, "accepted")));
  if (!rows.length) return [];
  const ids = rows.map((r) => r.id);
  const last = alias(messages, "last_message");
  const [found, latest, unread] = await Promise.all([
    people(rows.map((r) => otherId(r, me.profile.id))),
    db().select().from(messages).where(inArray(messages.id, db().select({ id: sql<number>`max(${last.id})` }).from(last).where(inArray(last.requestId, ids)).groupBy(last.requestId))),
    db().select({ requestId: messages.requestId, total: count() }).from(messages).where(and(inArray(messages.requestId, ids), ne(messages.senderId, me.profile.id), isNull(messages.readAt))).groupBy(messages.requestId),
  ]);
  return rows
    .map((row) => ({ row, message: latest.find((m) => m.requestId === row.id), person: found.get(otherId(row, me.profile.id)) }))
    .sort((a, b) => (b.message?.createdAt ?? b.row.answeredAt ?? b.row.createdAt).getTime() - (a.message?.createdAt ?? a.row.answeredAt ?? a.row.createdAt).getTime())
    .flatMap(({ row, message, person }) => (person ? [{ ...person, last: message ? { mine: message.senderId === me.profile.id, text: message.body } : null, unread: unread.find((u) => u.requestId === row.id)?.total ?? 0 }] : []));
}

export async function getChat(me: Member, publicId: string): Promise<{ person: PersonSummary; messages: ChatMessage[] } | null> {
  const chat = await openChat(me, publicId);
  if (!chat) return null;
  const [found, rows] = await Promise.all([
    people([otherId(chat, me.profile.id)]),
    db().select().from(messages).where(eq(messages.requestId, chat.id)).orderBy(desc(messages.id)).limit(THREAD_SIZE),
  ]);
  const person = found.get(otherId(chat, me.profile.id));
  return person ? { person, messages: rows.reverse().map((row) => toMessage(row, me.profile.id)) } : null;
}

/** New messages since the last one the page has. Reading them marks them as read. Null when the chat is closed. */
export async function readNewMessages(publicId: string, after: number): Promise<{ messages: ChatMessage[]; wasUnread: boolean } | null> {
  const me = await requireMember("individual");
  const chat = await openChat(me, publicId);
  if (!chat) return null;
  const rows = await db().select().from(messages).where(and(eq(messages.requestId, chat.id), gt(messages.id, after))).orderBy(asc(messages.id)).limit(THREAD_SIZE);
  const [marked] = await db().update(messages).set({ readAt: new Date() }).where(and(eq(messages.requestId, chat.id), ne(messages.senderId, me.profile.id), isNull(messages.readAt)));
  return { messages: rows.map((row) => toMessage(row, me.profile.id)), wasUnread: marked.affectedRows > 0 };
}

export async function sendMessage(publicId: string, text: string): Promise<ChatMessage> {
  const me = await requireMember("individual");
  const body = paragraph(text, "your message", 2000);
  if (!body) throw new UserError("Please write a message first.");
  const chat = await openChat(me, publicId);
  if (!chat) throw new UserError("This chat has been closed.");
  const createdAt = new Date();
  const [added] = await db().insert(messages).values({ requestId: chat.id, senderId: me.profile.id, body, createdAt }).$returningId();
  return { id: added.id, mine: true, text: body, at: createdAt.toISOString() };
}
