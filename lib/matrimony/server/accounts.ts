import "server-only";
import { randomBytes } from "node:crypto";
import { and, count, desc, eq, isNull, or, sql } from "drizzle-orm";
import { redirect } from "next/navigation";
import { formatPlace, getAge } from "../options";
import { PLANS, addMonths } from "../plans";
import { RELATIONS, type Details, type MembershipInfo, type ParentAccess } from "../types";
import { db, type Transaction } from "./db";
import { UserError, isDuplicate } from "./errors";
import { checkPassword, hashPassword } from "./password";
import { memberships, parents, profiles, requests, users } from "./schema";
import { getAccount, requireMember, startSession, type Account, type Member, type Profile } from "./session";
import { fields, readDetails } from "./validate";

const newPublicId = () => randomBytes(6).toString("hex");
const newInviteCode = () => randomBytes(16).toString("hex");
const isInviteCode = (code: string) => /^[0-9a-f]{32}$/.test(code);

export const testsDone = (p: Profile) => !!p.personalityType && !!p.compatibilityPoints;

async function addUser(tx: Transaction, user: typeof users.$inferInsert) {
  try {
    const [added] = await tx.insert(users).values(user).$returningId();
    return added.id;
  } catch (error) {
    if (isDuplicate(error)) throw new UserError("An account with this email already exists. Please log in instead.");
    throw error;
  }
}

/* ---------- Registering and logging in ---------- */

export async function registerParent(form: FormData) {
  const f = fields(form);
  const name = f.text("name", "your full name", 120);
  const relation = f.choice("relation", "how you are related", RELATIONS);
  const email = f.email();
  const phone = f.phone();
  const passwordHash = await hashPassword(f.newPassword());
  const userId = await db().transaction(async (tx) => {
    const id = await addUser(tx, { role: "parent", name, email, phone, passwordHash });
    const [profile] = await tx.insert(profiles).values({ publicId: newPublicId(), startedBy: "parent" }).$returningId();
    await tx.insert(parents).values({ profileId: profile.id, userId: id, name, relation, email });
    return id;
  });
  await startSession(userId, "parent");
}

export async function registerIndividual(form: FormData) {
  const f = fields(form);
  const firstName = f.text("firstName", "your first name", 60);
  const lastName = f.text("lastName", "your last name", 60);
  const email = f.email();
  const phone = f.phone();
  const passwordHash = await hashPassword(f.newPassword());
  const userId = await db().transaction(async (tx) => {
    const id = await addUser(tx, { role: "individual", name: `${firstName} ${lastName}`, email, phone, passwordHash });
    await tx.insert(profiles).values({ publicId: newPublicId(), userId: id, startedBy: "individual", firstName, lastName });
    return id;
  });
  await startSession(userId, "individual");
}

const MAX_WRONG = 10;
const LOCK_MINUTES = 15;

/** Returns where to go next. Admins and members each have their own login page. */
export async function logIn(form: FormData, area: "member" | "admin") {
  const email = fields(form).email();
  const password = String(form.get("password") ?? "").slice(0, 200);
  const [user] = await db().select().from(users).where(eq(users.email, email)).limit(1);
  const wrong = "That email and password do not match. Please try again.";
  if (!user || (user.role === "admin") !== (area === "admin")) {
    // Takes as long as a real check, so the reply does not reveal who has an account.
    await hashPassword(password);
    throw new UserError(wrong);
  }
  const now = new Date();
  if (user.lockedUntil && user.lockedUntil > now) throw new UserError(`Too many wrong passwords. Please wait ${LOCK_MINUTES} minutes and try again.`);
  if (!(await checkPassword(password, user.passwordHash))) {
    const lock = user.failedLogins + 1 >= MAX_WRONG;
    await db().update(users).set(lock ? { failedLogins: 0, lockedUntil: new Date(now.getTime() + LOCK_MINUTES * 60_000) } : { failedLogins: sql`${users.failedLogins} + 1` }).where(eq(users.id, user.id));
    throw new UserError(wrong);
  }
  if (user.failedLogins || user.lockedUntil) await db().update(users).set({ failedLogins: 0, lockedUntil: null }).where(eq(users.id, user.id));
  await startSession(user.id, user.role);
  const account = await getAccount();
  return account ? nextStep(account) : "/matrimony/login";
}

/** Where someone belongs, given how far they have got. */
export function nextStep({ role, profile, membershipEnds }: Account) {
  if (role === "admin") return "/admin";
  if (!profile) return "/matrimony";
  if (!membershipEnds) return `/matrimony/register/${role}/payment`;
  if (!profile.detailsAt) return `/matrimony/register/${role}/details`;
  if (role === "parent") return "/matrimony/parent";
  return testsDone(profile) ? "/matrimony/matches" : "/matrimony/tests";
}

/** Lets a registration page open only for the right person at the right moment. */
export async function registrationStep(role: "parent" | "individual", step: "payment" | "details" | "after"): Promise<Member> {
  const account = await getAccount();
  if (!account?.profile) redirect(`/matrimony/register/${role}`);
  const { profile, membershipEnds } = account;
  const open =
    account.role === role &&
    (step === "payment"
      ? !membershipEnds
      : !!membershipEnds &&
        (step === "details" ? !profile.detailsAt || (role === "parent" && !profile.userId) : !!profile.detailsAt));
  if (!open) redirect(nextStep(account));
  return account as Member;
}

/* ---------- Membership ---------- */

/** Either a parent or the individual can pay. Renewing early adds to the time that is left. */
export async function pay(planId: string, method: string, renew: boolean) {
  const me = await requireMember("individual", "parent");
  const plan = PLANS.find((p) => p.id === planId);
  if (!plan) throw new UserError("Please choose a plan.");
  // A second click while registering must not pay twice.
  if (!renew && me.membershipEnds) return;
  const now = new Date();
  const startsAt = me.membershipEnds && me.membershipEnds > now ? me.membershipEnds : now;
  await db().insert(memberships).values({
    profileId: me.profile.id,
    plan: plan.id,
    amount: plan.price,
    method: method.slice(0, 30),
    paidByUserId: me.userId,
    paidByName: me.name,
    paidAt: now,
    startsAt,
    endsAt: addMonths(startsAt, plan.months),
  });
}

export async function getMembership(me: Member): Promise<MembershipInfo | null> {
  const [last] = await db().select().from(memberships).where(eq(memberships.profileId, me.profile.id)).orderBy(desc(memberships.endsAt)).limit(1);
  return last ? { plan: last.plan, paidBy: last.paidByName, paidOn: last.paidAt.toISOString(), endsOn: last.endsAt.toISOString(), active: last.endsAt > new Date() } : null;
}

/* ---------- Details ---------- */

export const toDetails = (p: Profile): Details => ({
  firstName: p.firstName, lastName: p.lastName, gender: p.gender ?? "woman", dob: p.dob ?? "", heightCm: p.heightCm ?? 165,
  denomination: p.denomination, church: p.church, city: p.city, state: p.state, motherTongue: p.motherTongue, education: p.education,
  profession: p.profession, employer: p.employer, about: p.about, family: p.family, interests: p.interests,
});

/** Reports whether a verified profile has to be checked again. */
export async function saveDetails(form: FormData): Promise<{ recheck: boolean }> {
  const me = await requireMember("individual", "parent");
  const { profile } = me;
  const own = me.role === "individual";
  if (!own && profile.userId) throw new UserError(`${profile.firstName} now looks after these details.`);
  const details = readDetails(form, own);

  if (profile.gender && profile.gender !== details.gender) {
    const [{ total }] = await db().select({ total: count() }).from(requests).where(or(eq(requests.senderId, profile.id), eq(requests.receiverId, profile.id)));
    if (total) throw new UserError("You have already been in touch with people here, so woman or man can no longer be changed.");
  }
  // An admin confirmed these against the documents, so a change needs a new look.
  const recheck = profile.verification === "verified" && (["firstName", "lastName", "dob", "church"] as const).some((key) => profile[key] !== details[key]);
  const now = new Date();
  await db().transaction(async (tx) => {
    await tx.update(profiles).set({
      ...details,
      detailsAt: profile.detailsAt ?? now,
      ...(!own && !profile.inviteCode && { inviteCode: newInviteCode() }),
      ...(recheck && { verification: "pending" as const, submittedAt: now }),
    }).where(eq(profiles.id, profile.id));
    if (own) await tx.update(users).set({ name: `${details.firstName} ${details.lastName}` }).where(eq(users.id, me.userId));
  });
  return { recheck };
}

/* ---------- A parent invites their son or daughter ---------- */

export async function renewInvite() {
  const me = await requireMember("parent");
  if (me.profile.userId || !me.profile.detailsAt) throw new UserError("There is no open invitation to replace.");
  await db().update(profiles).set({ inviteCode: newInviteCode() }).where(and(eq(profiles.id, me.profile.id), isNull(profiles.userId)));
}

export type Invitation<T> = { state: "invalid" | "used" } | ({ state: "open" } & T);

export async function getChildInvite(code: string): Promise<Invitation<{ firstName: string; parentName: string; facts: [string, string][] }>> {
  if (!isInviteCode(code)) return { state: "invalid" };
  const [found] = await db().select().from(profiles).where(eq(profiles.inviteCode, code)).limit(1);
  if (!found) return { state: "invalid" };
  if (found.userId) return { state: "used" };
  const [parent] = await db().select({ name: parents.name }).from(parents).where(eq(parents.profileId, found.id)).orderBy(parents.id).limit(1);
  return {
    state: "open",
    firstName: found.firstName,
    parentName: parent?.name ?? "Your parent",
    facts: [["Name", `${found.firstName} ${found.lastName}`], ["Age", found.dob ? String(getAge(found.dob)) : ""], ["Church", found.church], ["Lives in", formatPlace(found)]],
  };
}

export async function acceptChildInvite(code: string, form: FormData) {
  if (!isInviteCode(code)) throw new UserError("This link does not work. Please ask for it again.");
  const f = fields(form);
  const email = f.email();
  const passwordHash = await hashPassword(f.newPassword());
  const userId = await db().transaction(async (tx) => {
    const [found] = await tx.select().from(profiles).where(eq(profiles.inviteCode, code)).for("update");
    if (!found) throw new UserError("This link no longer works. Please ask for the newest one.");
    if (found.userId) throw new UserError("This link has already been used. Please log in instead.");
    const id = await addUser(tx, { role: "individual", name: `${found.firstName} ${found.lastName}`, email, passwordHash });
    await tx.update(profiles).set({ userId: id }).where(eq(profiles.id, found.id));
    return id;
  });
  await startSession(userId, "individual");
}

/* ---------- A son or daughter adds their parents ---------- */

const MAX_PARENTS = 4;

export async function listParents(me: Member): Promise<ParentAccess[]> {
  const rows = await db().select().from(parents).where(eq(parents.profileId, me.profile.id)).orderBy(parents.id);
  return rows.map((p) => ({ id: p.id, name: p.name, relation: p.relation, email: p.email, joined: !!p.userId, inviteCode: p.userId ? null : p.inviteCode }));
}

export async function inviteParent(form: FormData) {
  const me = await requireMember("individual");
  const f = fields(form);
  const relation = f.choice("relation", "how they are related", RELATIONS);
  const name = f.text("name", "their name", 120);
  const email = f.email();
  if (email === me.email) throw new UserError("Please use your parent’s own email, not yours.");
  const existing = await listParents(me);
  if (existing.length >= MAX_PARENTS) throw new UserError(`You can add up to ${MAX_PARENTS} parents or guardians.`);
  const [taken] = await db().select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
  if (taken) throw new UserError("That email already has a matrimony account. Please use a different one.");
  try {
    await db().insert(parents).values({ profileId: me.profile.id, name, relation, email, inviteCode: newInviteCode() });
  } catch (error) {
    if (isDuplicate(error)) throw new UserError("This email has already been added.");
    throw error;
  }
}

/** Ends their access at once. Removing the login also ends every session they have open. */
export async function removeParent(id: number) {
  const me = await requireMember("individual");
  const [parent] = await db().select().from(parents).where(and(eq(parents.id, Number(id) || 0), eq(parents.profileId, me.profile.id))).limit(1);
  if (!parent) return;
  await db().transaction(async (tx) => {
    await tx.delete(parents).where(eq(parents.id, parent.id));
    if (parent.userId) await tx.delete(users).where(and(eq(users.id, parent.userId), eq(users.role, "parent")));
  });
}

export async function getParentInvite(code: string): Promise<Invitation<{ parentName: string; email: string; firstName: string }>> {
  if (!isInviteCode(code)) return { state: "invalid" };
  const [found] = await db()
    .select({ userId: parents.userId, parentName: parents.name, email: parents.email, firstName: profiles.firstName })
    .from(parents).innerJoin(profiles, eq(profiles.id, parents.profileId)).where(eq(parents.inviteCode, code)).limit(1);
  if (!found) return { state: "invalid" };
  return found.userId ? { state: "used" } : { state: "open", parentName: found.parentName, email: found.email, firstName: found.firstName };
}

export async function acceptParentInvite(code: string, form: FormData) {
  if (!isInviteCode(code)) throw new UserError("This link does not work. Please ask for it again.");
  const f = fields(form);
  const phone = f.phone();
  const passwordHash = await hashPassword(f.newPassword());
  const userId = await db().transaction(async (tx) => {
    const [found] = await tx.select().from(parents).where(eq(parents.inviteCode, code)).for("update");
    if (!found) throw new UserError("This link no longer works. Please ask for a new one.");
    if (found.userId) throw new UserError("This link has already been used. Please log in instead.");
    const id = await addUser(tx, { role: "parent", name: found.name, email: found.email, phone, passwordHash });
    await tx.update(parents).set({ userId: id }).where(eq(parents.id, found.id));
    return id;
  });
  await startSession(userId, "parent");
}
