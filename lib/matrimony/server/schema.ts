import {
  bigint, boolean, char, customType, date, datetime, index, int, mysqlEnum, mysqlTable, primaryKey, smallint, tinyint, uniqueIndex, varchar,
} from "drizzle-orm/mysql-core";

/*
 * Tables for the matrimony pages. After a change here run `npm run db:generate`,
 * then `npm run db:setup`.
 */

const id = () => int("id", { unsigned: true }).autoincrement().primaryKey();
const ref = (name: string) => int(name, { unsigned: true });
const words = (name: string, length: number) => varchar(name, { length }).notNull().default("");
/** Always written by the app, in UTC. */
const moment = (name: string) => datetime(name, { mode: "date" });
const createdAt = () => moment("created_at").notNull().$defaultFn(() => new Date());
const mediumblob = customType<{ data: Buffer; driverData: Buffer }>({ dataType: () => "mediumblob" });

/** Everyone who can log in. */
export const users = mysqlTable("matrimony_users", {
  id: id(),
  role: mysqlEnum("role", ["individual", "parent", "admin"]).notNull(),
  name: varchar("name", { length: 130 }).notNull(),
  email: varchar("email", { length: 190 }).notNull(),
  phone: words("phone", 30),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  failedLogins: tinyint("failed_logins", { unsigned: true }).notNull().default(0),
  lockedUntil: moment("locked_until"),
  createdAt: createdAt(),
}, (t) => [uniqueIndex("matrimony_users_email").on(t.email)]);

/** The cookie holds a random token. Only its hash is kept here. */
export const sessions = mysqlTable("matrimony_sessions", {
  id: char("id", { length: 64 }).primaryKey(),
  userId: ref("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expiresAt: moment("expires_at").notNull(),
  createdAt: createdAt(),
}, (t) => [index("matrimony_sessions_expires").on(t.expiresAt)]);

/** The person looking for a partner. A parent can create this before the person has a login. */
export const profiles = mysqlTable("matrimony_profiles", {
  id: id(),
  /** Used in web addresses, so the real id is never shown. */
  publicId: char("public_id", { length: 12 }).notNull(),
  userId: ref("user_id").references(() => users.id, { onDelete: "set null" }),
  startedBy: mysqlEnum("started_by", ["parent", "individual"]).notNull(),
  firstName: words("first_name", 60),
  lastName: words("last_name", 60),
  gender: mysqlEnum("gender", ["woman", "man"]),
  dob: date("dob", { mode: "string" }),
  heightCm: smallint("height_cm", { unsigned: true }),
  denomination: words("denomination", 60),
  church: words("church", 120),
  city: words("city", 80),
  state: words("state", 60),
  motherTongue: words("mother_tongue", 40),
  education: words("education", 60),
  profession: words("profession", 100),
  employer: words("employer", 120),
  about: words("about", 600),
  family: words("family", 400),
  interests: words("interests", 200),
  /** Set once the basic details have been saved. */
  detailsAt: moment("details_at"),
  /** Lets the son or daughter take over a profile their parent started. */
  inviteCode: varchar("invite_code", { length: 40 }),
  /**
   * Test results, filled in when each test is finished. Internal only: these
   * must never be sent to a browser.
   */
  personalityType: char("personality_type", { length: 4 }),
  compatibilityPoints: char("compatibility_points", { length: 25 }),
  verification: mysqlEnum("verification", ["unverified", "pending", "changes", "verified"]).notNull().default("unverified"),
  verificationNote: words("verification_note", 400),
  submittedAt: moment("submitted_at"),
  reviewedAt: moment("reviewed_at"),
  reviewedBy: ref("reviewed_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: createdAt(),
}, (t) => [
  uniqueIndex("matrimony_profiles_public_id").on(t.publicId),
  uniqueIndex("matrimony_profiles_user").on(t.userId),
  uniqueIndex("matrimony_profiles_invite").on(t.inviteCode),
  index("matrimony_profiles_gender").on(t.gender),
  index("matrimony_profiles_verification").on(t.verification),
]);

/** Parents who can view matches for a profile. No user yet means the invitation is still open. */
export const parents = mysqlTable("matrimony_parents", {
  id: id(),
  profileId: ref("profile_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
  userId: ref("user_id").references(() => users.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 130 }).notNull(),
  relation: mysqlEnum("relation", ["Mother", "Father", "Guardian"]).notNull(),
  email: varchar("email", { length: 190 }).notNull(),
  inviteCode: varchar("invite_code", { length: 40 }),
  createdAt: createdAt(),
}, (t) => [
  uniqueIndex("matrimony_parents_user").on(t.userId),
  uniqueIndex("matrimony_parents_invite").on(t.inviteCode),
  uniqueIndex("matrimony_parents_email").on(t.profileId, t.email),
]);

/** One row per payment. The latest end date is the current membership. */
export const memberships = mysqlTable("matrimony_memberships", {
  id: id(),
  profileId: ref("profile_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
  plan: mysqlEnum("plan", ["3m", "6m", "12m"]).notNull(),
  amount: int("amount", { unsigned: true }).notNull(),
  currency: char("currency", { length: 3 }).notNull().default("INR"),
  method: words("method", 30),
  /** "preview" until a payment provider is connected. */
  provider: varchar("provider", { length: 30 }).notNull().default("preview"),
  paymentId: varchar("payment_id", { length: 100 }),
  paidByUserId: ref("paid_by_user_id").references(() => users.id, { onDelete: "set null" }),
  paidByName: varchar("paid_by_name", { length: 130 }).notNull(),
  paidAt: moment("paid_at").notNull(),
  startsAt: moment("starts_at").notNull(),
  endsAt: moment("ends_at").notNull(),
}, (t) => [
  index("matrimony_memberships_profile").on(t.profileId, t.endsAt),
  uniqueIndex("matrimony_memberships_payment").on(t.paymentId),
]);

/** Answers while a test is in progress, and the record of them afterwards. */
export const answers = mysqlTable("matrimony_answers", {
  profileId: ref("profile_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
  test: mysqlEnum("test", ["personality", "compatibility"]).notNull(),
  questionId: tinyint("question_id", { unsigned: true }).notNull(),
  optionId: tinyint("option_id", { unsigned: true }).notNull(),
}, (t) => [primaryKey({ name: "matrimony_answers_pk", columns: [t.profileId, t.test, t.questionId] })]);

/** The key allows one deal-breaker per question. */
export const dealbreakers = mysqlTable("matrimony_dealbreakers", {
  profileId: ref("profile_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
  questionId: tinyint("question_id", { unsigned: true }).notNull(),
  optionId: tinyint("option_id", { unsigned: true }).notNull(),
}, (t) => [primaryKey({ name: "matrimony_dealbreakers_pk", columns: [t.profileId, t.questionId] })]);

/** The person's own shortlist and their parents' shortlist are kept apart by `side`. */
export const shortlists = mysqlTable("matrimony_shortlists", {
  profileId: ref("profile_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
  targetId: ref("target_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
  side: mysqlEnum("side", ["individual", "parent"]).notNull(),
  createdAt: createdAt(),
}, (t) => [primaryKey({ name: "matrimony_shortlists_pk", columns: [t.profileId, t.targetId, t.side] })]);

/** Connection requests. Never read for a parent. */
export const requests = mysqlTable("matrimony_requests", {
  id: id(),
  senderId: ref("sender_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
  receiverId: ref("receiver_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
  /** Both ids in order, so two people can only have one open request between them. */
  lowId: ref("low_id").notNull(),
  highId: ref("high_id").notNull(),
  /** 1 while the request matters, empty once it is withdrawn or ended. */
  open: tinyint("open", { unsigned: true }).default(1),
  status: mysqlEnum("status", ["pending", "accepted", "declined", "withdrawn", "ended"]).notNull().default("pending"),
  note: words("note", 300),
  createdAt: createdAt(),
  answeredAt: moment("answered_at"),
  closedAt: moment("closed_at"),
}, (t) => [
  uniqueIndex("matrimony_requests_pair").on(t.lowId, t.highId, t.open),
  index("matrimony_requests_sender").on(t.senderId, t.open),
  index("matrimony_requests_receiver").on(t.receiverId, t.open),
]);

/** Chat between two connected people. Never read for a parent or an admin. */
export const messages = mysqlTable("matrimony_messages", {
  id: bigint("id", { mode: "number", unsigned: true }).autoincrement().primaryKey(),
  requestId: ref("request_id").notNull().references(() => requests.id, { onDelete: "cascade" }),
  senderId: ref("sender_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
  body: varchar("body", { length: 2000 }).notNull(),
  createdAt: createdAt(),
  readAt: moment("read_at"),
}, (t) => [index("matrimony_messages_thread").on(t.requestId, t.id)]);

/** Only file names are kept here. The files live in photo storage. */
export const photos = mysqlTable("matrimony_photos", {
  id: id(),
  profileId: ref("profile_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
  file: varchar("file", { length: 200 }).notNull(),
  thumb: varchar("thumb", { length: 200 }).notNull(),
  isMain: boolean("is_main").notNull().default(false),
  createdAt: createdAt(),
}, (t) => [index("matrimony_photos_profile").on(t.profileId)]);

/** Identity papers, encrypted. Kept out of photo storage because that is reachable from the web. */
export const documents = mysqlTable("matrimony_documents", {
  id: id(),
  profileId: ref("profile_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
  kind: mysqlEnum("kind", ["id", "church"]).notNull(),
  name: varchar("name", { length: 160 }).notNull(),
  mime: varchar("mime", { length: 60 }).notNull(),
  data: mediumblob("data").notNull(),
  createdAt: createdAt(),
}, (t) => [uniqueIndex("matrimony_documents_kind").on(t.profileId, t.kind)]);
