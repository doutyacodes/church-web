import type { PlanId } from "./plans";

/* What the pages receive from the server. Nothing here may carry test codes,
 * another member's answers, or a request or chat that belongs to someone else. */

export type Role = "individual" | "parent" | "admin";
export type Gender = "woman" | "man";
export type Relation = "Mother" | "Father" | "Guardian";
export type Verification = "unverified" | "pending" | "changes" | "verified";
export type TestName = "personality" | "compatibility";
export type DocumentKind = "id" | "church";
export type MatchQuality = "exceptional" | "great" | "good";
export type Viewer = "individual" | "parent";

export const RELATIONS: Relation[] = ["Mother", "Father", "Guardian"];

export const QUALITY_LABEL: Record<MatchQuality, string> = {
  exceptional: "Exceptional match",
  great: "Great match",
  good: "Good match",
};

/** What every server action returns. */
export type Result<T = object> = ({ ok: true } & T) | { ok: false; error: string };

/** The details a person or their parent fills in. */
export interface Details {
  firstName: string;
  lastName: string;
  gender: Gender;
  dob: string;
  heightCm: number;
  denomination: string;
  church: string;
  city: string;
  state: string;
  motherTongue: string;
  education: string;
  profession: string;
  employer: string;
  about: string;
  family: string;
  interests: string;
}

export interface Photo {
  id: number;
  url: string;
  thumb: string;
  main: boolean;
}

export interface MembershipInfo {
  plan: PlanId;
  paidBy: string;
  paidOn: string;
  endsOn: string;
  active: boolean;
}

export interface ParentAccess {
  id: number;
  name: string;
  relation: Relation;
  email: string;
  joined: boolean;
  inviteCode: string | null;
}

export type ConnectionStatus = "pending" | "accepted" | "declined";

export interface Connection {
  direction: "received" | "sent";
  status: ConnectionStatus;
  note: string;
  at: string;
}

/** The short version of a person, for lists. */
export interface PersonSummary {
  id: string;
  name: string;
  firstName: string;
  age: number;
  profession: string;
  place: string;
  photo: string | null;
  verified: boolean;
}

export interface MatchSummary extends PersonSummary {
  denomination: string;
  overall: number;
  quality: MatchQuality;
  shortlisted: boolean;
  /** Only filled in for the individual. */
  connection: Pick<Connection, "direction" | "status"> | null;
  parentsPick: boolean;
}

export interface MatchDetails extends MatchSummary {
  photos: Photo[];
  personalityScore: number;
  compatibilityScore: number;
  personality: string;
  areas: { label: string; score: number }[];
  about: string;
  interests: string[];
  facts: [string, string][];
  request: Connection | null;
}

export interface MatchFilters {
  q: string;
  age: string;
  denomination: string;
  state: string;
  motherTongue: string;
  education: string;
  quality: string;
  verified: string;
  sort: string;
}

export const NO_FILTERS: MatchFilters = {
  q: "", age: "", denomination: "", state: "", motherTongue: "", education: "", quality: "", verified: "", sort: "match",
};

export interface RequestItem extends PersonSummary, Connection {}

export interface ChatSummary extends PersonSummary {
  last: { mine: boolean; text: string } | null;
  unread: number;
}

export interface ChatMessage {
  id: number;
  mine: boolean;
  text: string;
  at: string;
}

export interface AdminPerson {
  id: string;
  name: string;
  city: string;
  church: string;
  denomination: string;
  startedBy: "Parent" | "Individual";
  joined: string;
  status: Verification;
}
