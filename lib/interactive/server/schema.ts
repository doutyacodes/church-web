import {
  boolean,
  date,
  decimal,
  int,
  json,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

export const interactiveUsers = mysqlTable("interactive_users", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 30 }),
  dob: date("dob"),
  ageGroup: mysqlEnum("age_group", ["kids", "youth"]).notNull().default("youth"),
  parish: varchar("parish", { length: 255 }),
  role: mysqlEnum("role", ["user", "admin"]).notNull().default("user"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});

export const interactiveSessions = mysqlTable("interactive_sessions", {
  id: varchar("id", { length: 128 }).primaryKey(),
  userId: int("user_id")
    .notNull()
    .references(() => interactiveUsers.id, { onDelete: "cascade" }),
  kind: mysqlEnum("kind", ["user", "admin"]).notNull().default("user"),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const interactiveHeroSlides = mysqlTable("interactive_hero_slides", {
  id: int("id").primaryKey().autoincrement(),
  title: varchar("title", { length: 255 }).notNull(),
  subtitle: text("subtitle"),
  imageUrl: varchar("image_url", { length: 500 }).notNull(),
  ctaLabel: varchar("cta_label", { length: 100 }),
  ctaHref: varchar("cta_href", { length: 255 }),
  displayOrder: int("display_order").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const interactiveActivities = mysqlTable("interactive_activities", {
  id: int("id").primaryKey().autoincrement(),
  title: varchar("title", { length: 255 }).notNull(),
  subtitle: text("subtitle"),
  description: text("description"),
  locationName: varchar("location_name", { length: 255 }),
  eventDateText: varchar("event_date_text", { length: 255 }),
  priceText: varchar("price_text", { length: 100 }).default("Free"),
  isFree: boolean("is_free").notNull().default(true),
  coverImage: varchar("cover_image", { length: 500 }),
  hostName: varchar("host_name", { length: 255 }),
  hostTitle: varchar("host_title", { length: 255 }),
  whatToExpect: json("what_to_expect").$type<string[]>(),
  registrationNotes: text("registration_notes"),
  maxParticipants: int("max_participants"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});

export const interactiveActivityRegistrations = mysqlTable(
  "interactive_activity_registrations",
  {
    id: int("id").primaryKey().autoincrement(),
    activityId: int("activity_id")
      .notNull()
      .references(() => interactiveActivities.id, { onDelete: "cascade" }),
    userId: int("user_id").references(() => interactiveUsers.id, {
      onDelete: "set null",
    }),
    registrationNumber: varchar("registration_number", { length: 64 }).notNull(),
    name: varchar("name", { length: 255 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    phone: varchar("phone", { length: 40 }),
    parish: varchar("parish", { length: 255 }),
    attendeesCount: int("attendees_count").notNull().default(1),
    participantNames: json("participant_names").$type<string[]>(),
    notes: text("notes"),
    status: mysqlEnum("status", ["confirmed", "cancelled"])
      .notNull()
      .default("confirmed"),
    createdAt: timestamp("created_at").defaultNow(),
  }
);

export const interactiveChallenges = mysqlTable("interactive_challenges", {
  id: int("id").primaryKey().autoincrement(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  coverImage: varchar("cover_image", { length: 500 }),
  type: mysqlEnum("type", ["quiz", "location", "pedometer", "photo"])
    .notNull()
    .default("quiz"),
  ageGroup: mysqlEnum("age_group", ["kids", "youth", "all"])
    .notNull()
    .default("all"),
  points: int("points").notNull().default(20),
  pointsPerQuestion: int("points_per_question").notNull().default(5),
  targetSteps: int("target_steps").default(500),
  locationName: varchar("location_name", { length: 255 }),
  latitude: decimal("latitude", { precision: 10, scale: 7 }),
  longitude: decimal("longitude", { precision: 10, scale: 7 }),
  radiusMeters: int("radius_meters").default(150),
  requirePhoto: boolean("require_photo").notNull().default(false),
  photoInstruction: text("photo_instruction"),
  verificationPrompt: text("verification_prompt"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});

export const interactiveChallengeQuestions = mysqlTable(
  "interactive_challenge_questions",
  {
    id: int("id").primaryKey().autoincrement(),
    challengeId: int("challenge_id")
      .notNull()
      .references(() => interactiveChallenges.id, { onDelete: "cascade" }),
    question: text("question").notNull(),
    orderIndex: int("order_index").notNull().default(0),
    createdAt: timestamp("created_at").defaultNow(),
  }
);

export const interactiveChallengeOptions = mysqlTable(
  "interactive_challenge_options",
  {
    id: int("id").primaryKey().autoincrement(),
    questionId: int("question_id")
      .notNull()
      .references(() => interactiveChallengeQuestions.id, {
        onDelete: "cascade",
      }),
    optionText: text("option_text").notNull(),
    isCorrect: boolean("is_correct").notNull().default(false),
    orderIndex: int("order_index").notNull().default(0),
  }
);

export interface StoredQuizAnswer {
  questionId: number;
  optionId: number;
  isCorrect: boolean;
  pointsEarned: number;
}

export const interactiveChallengeProgress = mysqlTable(
  "interactive_challenge_progress",
  {
    id: int("id").primaryKey().autoincrement(),
    userId: int("user_id")
      .notNull()
      .references(() => interactiveUsers.id, { onDelete: "cascade" }),
    challengeId: int("challenge_id")
      .notNull()
      .references(() => interactiveChallenges.id, { onDelete: "cascade" }),
    status: mysqlEnum("status", ["in_progress", "completed"])
      .notNull()
      .default("in_progress"),
    currentStep: int("current_step").notNull().default(0),
    pointsEarned: int("points_earned").notNull().default(0),
    quizAnswers: json("quiz_answers").$type<StoredQuizAnswer[]>(),
    photoDataUrl: text("photo_data_url"),
    lastAttemptAt: timestamp("last_attempt_at"),
    lastFeedback: text("last_feedback"),
    completedAt: timestamp("completed_at"),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
  }
);
