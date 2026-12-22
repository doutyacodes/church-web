export type GenderType = "male" | "female";
export type MaritalStatusType =
  | "never_married"
  | "divorced"
  | "widowed"
  | "annulled";
export type VerificationStatusType =
  | "pending"
  | "approved"
  | "rejected"
  | "suspended";
export type VisibilityStatusType =
  | "active"
  | "hidden"
  | "deactivated"
  | "married";

export interface PartnerPreferences {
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

export interface DenominationItem {
  id: number;
  name: string;
  description: string;
  isActive: boolean;
}

export interface ParishItem {
  id: number;
  denominationId: number;
  name: string;
  city: string;
  state: string;
  country: string;
  isActive: boolean;
}

export interface MatrimonyProfile {
  id: number;
  userId: number;
  fullName: string;
  gender: GenderType;
  dateOfBirth: string;
  age: number;
  profilePhoto: string;
  additionalPhotos: string[];
  heightCm: number;
  heightLabel: string;
  maritalStatus: MaritalStatusType;
  city: string;
  state: string;
  country: string;
  religion: string;
  denominationId: number | null;
  denominationName: string;
  churchParishId: number | null;
  churchParishName: string;
  education: string;
  occupation: string;
  employer: string;
  incomeRange: string;
  familyDetails: string;
  aboutMyself: string;
  partnerPreferences: PartnerPreferences;
  contactPhone?: string;
  contactEmail?: string;
  whatsappNumber?: string;
  preferredContactMethod?: string;
  contactVisible?: boolean;
  verificationStatus: VerificationStatusType;
  rejectionReason?: string | null;
  visibilityStatus: VisibilityStatusType;
  createdAt: string;
  updatedAt: string;
  // Viewer-specific enrichment
  isShortlisted?: boolean;
  interestStatus?: "none" | "sent_pending" | "received_pending" | "accepted" | "declined";
  interestId?: number | null;
  matchScore?: number;
}

export interface MatrimonyInterest {
  id: number;
  senderProfileId: number;
  receiverProfileId: number;
  senderUserId: number;
  receiverUserId: number;
  message: string;
  status: "pending" | "accepted" | "declined";
  senderSharesContact: boolean;
  receiverSharesContact: boolean;
  createdAt: string;
  updatedAt: string;
  otherProfile?: MatrimonyProfile;
  direction?: "sent" | "received";
  canViewOtherContact?: boolean;
  mySharesContact?: boolean;
}

export interface MatrimonyMessage {
  id: number;
  interestId: number;
  senderUserId: number;
  receiverUserId: number;
  body: string;
  isRead: boolean;
  createdAt: string;
}

export interface MatrimonyNotification {
  id: number;
  userId: number;
  type:
    | "profile_approved"
    | "profile_rejected"
    | "interest_received"
    | "interest_accepted"
    | "interest_declined"
    | "new_message"
    | "admin_notice";
  title: string;
  message: string;
  linkHref: string | null;
  isRead: boolean;
  createdAt: string;
}

export interface MatrimonyReport {
  id: number;
  reporterUserId: number;
  reporterName: string;
  reportedProfileId: number;
  reportedProfileName: string;
  reason: string;
  details: string;
  status: "open" | "reviewed" | "dismissed" | "action_taken";
  adminNotes: string | null;
  createdAt: string;
}

export function calculateAge(dateOfBirth: string): number {
  const dob = new Date(dateOfBirth);
  if (Number.isNaN(dob.getTime())) return 26;
  const now = new Date();
  let age = now.getFullYear() - dob.getFullYear();
  const m = now.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) {
    age--;
  }
  return Math.max(18, age);
}

export function formatMaritalStatus(status: MaritalStatusType): string {
  switch (status) {
    case "never_married":
      return "Never Married";
    case "divorced":
      return "Divorced";
    case "widowed":
      return "Widowed";
    case "annulled":
      return "Annulled";
  }
}

export function cmToHeightLabel(cm: number): string {
  const totalInches = Math.round(cm / 2.54);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return `${feet}'${inches}" (${cm} cm)`;
}
