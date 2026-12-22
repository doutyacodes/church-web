import {
  boolean,
  int,
  json,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

export interface PartnerPreferencesJson {
  ageMin: number;
  ageMax: number;
  heightMinCm?: number;
  location?: string;
  denominations?: string[];
  education?: string;
  occupation?: string;
  maritalStatus?: string;
  notes?: string;
}

export const ROLES = mysqlTable("roles", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 50 }).notNull().unique(),
  description: varchar("description", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const USERS = mysqlTable("users", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 180 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  roleId: int("role_id").references(() => ROLES.id),
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const CHURCH_DENOMINATIONS = mysqlTable("church_denominations", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 120 }).notNull().unique(),
  description: varchar("description", { length: 255 }),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const CHURCH_PARISHES = mysqlTable("church_parishes", {
  id: int("id").primaryKey().autoincrement(),
  denominationId: int("denomination_id").references(
    () => CHURCH_DENOMINATIONS.id
  ),
  name: varchar("name", { length: 160 }).notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  state: varchar("state", { length: 100 }).notNull(),
  country: varchar("country", { length: 100 }).default("India").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const MATRIMONY_PROFILES = mysqlTable("matrimony_profiles", {
  id: int("id").primaryKey().autoincrement(),
  userId: int("user_id")
    .notNull()
    .unique()
    .references(() => USERS.id),
  fullName: varchar("full_name", { length: 140 }).notNull(),
  gender: mysqlEnum("gender", ["male", "female"]).notNull(),
  dateOfBirth: varchar("date_of_birth", { length: 20 }).notNull(),
  profilePhoto: text("profile_photo").notNull(),
  additionalPhotos: json("additional_photos")
    .$type<string[]>()
    .notNull(),
  heightCm: int("height_cm").notNull(),
  heightLabel: varchar("height_label", { length: 40 }).notNull(),
  maritalStatus: mysqlEnum("marital_status", [
    "never_married",
    "divorced",
    "widowed",
    "annulled",
  ])
    .default("never_married")
    .notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  state: varchar("state", { length: 100 }).notNull(),
  country: varchar("country", { length: 100 }).default("India").notNull(),
  religion: varchar("religion", { length: 80 }).default("Christian").notNull(),
  denominationId: int("denomination_id").references(
    () => CHURCH_DENOMINATIONS.id
  ),
  denominationName: varchar("denomination_name", { length: 120 }).notNull(),
  churchParishId: int("church_parish_id").references(() => CHURCH_PARISHES.id),
  churchParishName: varchar("church_parish_name", { length: 160 }).notNull(),
  education: varchar("education", { length: 160 }).notNull(),
  occupation: varchar("occupation", { length: 160 }).notNull(),
  employer: varchar("employer", { length: 160 }),
  incomeRange: varchar("income_range", { length: 80 }),
  familyDetails: text("family_details").notNull(),
  aboutMyself: text("about_myself").notNull(),
  partnerPreferences: json("partner_preferences")
    .$type<PartnerPreferencesJson>()
    .notNull(),
  contactPhone: varchar("contact_phone", { length: 40 }).notNull(),
  contactEmail: varchar("contact_email", { length: 180 }).notNull(),
  whatsappNumber: varchar("whatsapp_number", { length: 40 }),
  preferredContactMethod: varchar("preferred_contact_method", {
    length: 60,
  }).default("Phone or In-App Message"),
  verificationStatus: mysqlEnum("verification_status", [
    "pending",
    "approved",
    "rejected",
    "suspended",
  ])
    .default("pending")
    .notNull(),
  rejectionReason: text("rejection_reason"),
  visibilityStatus: mysqlEnum("visibility_status", [
    "active",
    "hidden",
    "deactivated",
    "married",
  ])
    .default("active")
    .notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export const MATRIMONY_INTERESTS = mysqlTable("matrimony_interests", {
  id: int("id").primaryKey().autoincrement(),
  senderProfileId: int("sender_profile_id")
    .notNull()
    .references(() => MATRIMONY_PROFILES.id),
  receiverProfileId: int("receiver_profile_id")
    .notNull()
    .references(() => MATRIMONY_PROFILES.id),
  senderUserId: int("sender_user_id")
    .notNull()
    .references(() => USERS.id),
  receiverUserId: int("receiver_user_id")
    .notNull()
    .references(() => USERS.id),
  message: text("message"),
  status: mysqlEnum("status", ["pending", "accepted", "declined"])
    .default("pending")
    .notNull(),
  senderSharesContact: boolean("sender_shares_contact")
    .default(false)
    .notNull(),
  receiverSharesContact: boolean("receiver_shares_contact")
    .default(false)
    .notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export const MATRIMONY_SHORTLISTS = mysqlTable("matrimony_shortlists", {
  id: int("id").primaryKey().autoincrement(),
  userId: int("user_id")
    .notNull()
    .references(() => USERS.id),
  profileId: int("profile_id")
    .notNull()
    .references(() => MATRIMONY_PROFILES.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const MATRIMONY_BLOCKS = mysqlTable("matrimony_blocks", {
  id: int("id").primaryKey().autoincrement(),
  blockerUserId: int("blocker_user_id")
    .notNull()
    .references(() => USERS.id),
  blockedProfileId: int("blocked_profile_id")
    .notNull()
    .references(() => MATRIMONY_PROFILES.id),
  reason: varchar("reason", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const MATRIMONY_REPORTS = mysqlTable("matrimony_reports", {
  id: int("id").primaryKey().autoincrement(),
  reporterUserId: int("reporter_user_id")
    .notNull()
    .references(() => USERS.id),
  reportedProfileId: int("reported_profile_id")
    .notNull()
    .references(() => MATRIMONY_PROFILES.id),
  reason: varchar("reason", { length: 160 }).notNull(),
  details: text("details").notNull(),
  status: mysqlEnum("status", [
    "open",
    "reviewed",
    "dismissed",
    "action_taken",
  ])
    .default("open")
    .notNull(),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export const MATRIMONY_MESSAGES = mysqlTable("matrimony_messages", {
  id: int("id").primaryKey().autoincrement(),
  interestId: int("interest_id")
    .notNull()
    .references(() => MATRIMONY_INTERESTS.id),
  senderUserId: int("sender_user_id")
    .notNull()
    .references(() => USERS.id),
  receiverUserId: int("receiver_user_id")
    .notNull()
    .references(() => USERS.id),
  body: text("body").notNull(),
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const MATRIMONY_NOTIFICATIONS = mysqlTable("matrimony_notifications", {
  id: int("id").primaryKey().autoincrement(),
  userId: int("user_id")
    .notNull()
    .references(() => USERS.id),
  type: mysqlEnum("type", [
    "profile_approved",
    "profile_rejected",
    "interest_received",
    "interest_accepted",
    "interest_declined",
    "new_message",
    "admin_notice",
  ]).notNull(),
  title: varchar("title", { length: 160 }).notNull(),
  message: text("message").notNull(),
  linkHref: varchar("link_href", { length: 255 }),
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const MEDIA_ASSETS = mysqlTable("media_assets", {
  id: int("id").primaryKey().autoincrement(),
  filePath: varchar("file_path", { length: 255 }).notNull(),
  fullUrl: text("full_url").notNull(),
  uploadedBy: int("uploaded_by").references(() => USERS.id),
  category: varchar("category", { length: 80 }).default("matrimony").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
