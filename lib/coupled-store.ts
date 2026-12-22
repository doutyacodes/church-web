import { and, desc, eq, or } from "drizzle-orm";
import { db, isDatabaseConfigured, schema } from "@/lib/db";
import { hashPassword, PRESET_USERS, type SessionUser, verifyPassword } from "@/lib/auth";
import {
  calculateAge,
  cmToHeightLabel,
  type DenominationItem,
  type GenderType,
  type MaritalStatusType,
  type MatrimonyInterest,
  type MatrimonyMessage,
  type MatrimonyNotification,
  type MatrimonyProfile,
  type MatrimonyReport,
  type ParishItem,
  type PartnerPreferences,
  type VerificationStatusType,
  type VisibilityStatusType,
} from "@/lib/coupled-types";

interface StoredUser {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: "member" | "admin";
  avatarUrl?: string;
}

interface StoredBlock {
  id: number;
  blockerUserId: number;
  blockedProfileId: number;
  reason?: string;
}

interface StoredShortlist {
  id: number;
  userId: number;
  profileId: number;
}

interface MemoryStore {
  users: StoredUser[];
  denominations: DenominationItem[];
  parishes: ParishItem[];
  profiles: MatrimonyProfile[];
  interests: MatrimonyInterest[];
  shortlists: StoredShortlist[];
  blocks: StoredBlock[];
  reports: MatrimonyReport[];
  messages: MatrimonyMessage[];
  notifications: MatrimonyNotification[];
  mediaAssets: Array<{
    id: number;
    filePath: string;
    fullUrl: string;
    uploadedBy: number | null;
    category: string;
  }>;
  nextIds: {
    user: number;
    denomination: number;
    parish: number;
    profile: number;
    interest: number;
    shortlist: number;
    block: number;
    report: number;
    message: number;
    notification: number;
    media: number;
  };
}

declare global {
  var _qoupledMemoryStore: MemoryStore | undefined;
}

function buildInitialStore(): MemoryStore {
  const now = new Date().toISOString();

  const denominations: DenominationItem[] = [
    {
      id: 1,
      name: "Mar Thoma Syrian Church",
      description: "Reformed Eastern Christian denomination rooted in Kerala heritage.",
      isActive: true,
    },
    {
      id: 2,
      name: "Church of South India (CSI)",
      description: "United Protestant church within the Anglican Communion.",
      isActive: true,
    },
    {
      id: 3,
      name: "Pentecostal / Full Gospel",
      description: "Spirit-filled Evangelical and Assemblies of God fellowships.",
      isActive: true,
    },
    {
      id: 4,
      name: "Roman Catholic (Latin & Syro-Malabar)",
      description: "Catholic parishes across Latin, Syro-Malabar, and Syro-Malankara rites.",
      isActive: true,
    },
    {
      id: 5,
      name: "Malankara Orthodox Syrian Church",
      description: "Oriental Orthodox fellowship centered in the St. Thomas tradition.",
      isActive: true,
    },
    {
      id: 6,
      name: "Evangelical / Non-Denominational",
      description: "Bible-believing local churches including Life.Church campuses.",
      isActive: true,
    },
  ];

  const parishes: ParishItem[] = [
    {
      id: 1,
      denominationId: 6,
      name: "Life.Church Edmond Fellowship",
      city: "Edmond",
      state: "Oklahoma",
      country: "USA",
      isActive: true,
    },
    {
      id: 2,
      denominationId: 1,
      name: "St. Thomas Mar Thoma Parish",
      city: "Kochi",
      state: "Kerala",
      country: "India",
      isActive: true,
    },
    {
      id: 3,
      denominationId: 2,
      name: "CSI St. Mark's Cathedral",
      city: "Bengaluru",
      state: "Karnataka",
      country: "India",
      isActive: true,
    },
    {
      id: 4,
      denominationId: 3,
      name: "Bethel Assemblies of God Church",
      city: "Chennai",
      state: "Tamil Nadu",
      country: "India",
      isActive: true,
    },
    {
      id: 5,
      denominationId: 4,
      name: "Sacred Heart Basilica Parish",
      city: "Hyderabad",
      state: "Telangana",
      country: "India",
      isActive: true,
    },
    {
      id: 6,
      denominationId: 5,
      name: "St. Mary's Orthodox Cathedral",
      city: "Kottayam",
      state: "Kerala",
      country: "India",
      isActive: true,
    },
    {
      id: 7,
      denominationId: 6,
      name: "Life.Church Dallas North",
      city: "Dallas",
      state: "Texas",
      country: "USA",
      isActive: true,
    },
  ];

  const rawProfiles: Array<
    Omit<MatrimonyProfile, "age" | "heightLabel" | "createdAt" | "updatedAt">
  > = [
    {
      id: 1,
      userId: 2,
      fullName: "Daniel Varghese",
      gender: "male",
      dateOfBirth: "1996-05-14",
      profilePhoto: "/images/coupled/profile-2.jpg",
      additionalPhotos: [
        "/images/coupled/profile-2.jpg",
        "/images/coupled/hero-couple.jpg",
      ],
      heightCm: 178,
      maritalStatus: "never_married",
      city: "Bengaluru",
      state: "Karnataka",
      country: "India",
      religion: "Christian",
      denominationId: 1,
      denominationName: "Mar Thoma Syrian Church",
      churchParishId: 2,
      churchParishName: "St. Thomas Mar Thoma Parish",
      education: "M.Tech in Computer Science, NIT Calicut",
      occupation: "Senior Cloud Architect",
      employer: "Northstar Health Systems",
      incomeRange: "28-35 LPA",
      familyDetails:
        "Born again Christian family settled in Kochi. Father is a retired bank manager, mother teaches music at church. One younger sister married and settled in Seattle.",
      aboutMyself:
        "Faith-centered, warm, and family-oriented. I lead the young adults small group on Sundays, enjoy acoustic guitar, hiking, and cooking South Indian meals for friends.",
      partnerPreferences: {
        ageMin: 24,
        ageMax: 29,
        heightMinCm: 158,
        location: "Bengaluru, Kochi, Chennai or Open to relocate",
        denominations: ["Mar Thoma Syrian Church", "Church of South India (CSI)", "Evangelical / Non-Denominational"],
        education: "Graduate or Postgraduate",
        occupation: "Working professional",
        maritalStatus: "never_married",
        notes: "Seeking a joyful, Christ-centered partner who values honesty, church community, and mutual growth.",
      },
      contactPhone: "+91 98450 11223",
      contactEmail: "daniel@lifechurch.test",
      whatsappNumber: "+91 98450 11223",
      preferredContactMethod: "In-App Message or WhatsApp",
      verificationStatus: "approved",
      rejectionReason: null,
      visibilityStatus: "active",
    },
    {
      id: 2,
      userId: 1,
      fullName: "Hannah Cherian",
      gender: "female",
      dateOfBirth: "1998-09-22",
      profilePhoto: "/images/coupled/profile-3.jpg",
      additionalPhotos: [
        "/images/coupled/profile-3.jpg",
        "/images/coupled/profile-5.jpg",
      ],
      heightCm: 165,
      maritalStatus: "never_married",
      city: "Kochi",
      state: "Kerala",
      country: "India",
      religion: "Christian",
      denominationId: 2,
      denominationName: "Church of South India (CSI)",
      churchParishId: 3,
      churchParishName: "CSI St. Mark's Cathedral",
      education: "MBA in Healthcare Management",
      occupation: "Product Manager",
      employer: "CareBridge Digital",
      incomeRange: "18-24 LPA",
      familyDetails:
        "Warm Christian household with deep roots in community service. Father serves as a church elder; mother is a pediatrician. Older brother works in Toronto.",
      aboutMyself:
        "Grateful, curious, and deeply anchored in scripture. I volunteer with children's ministry every Sunday, love specialty coffee, watercolors, and meaningful conversations.",
      partnerPreferences: {
        ageMin: 27,
        ageMax: 33,
        heightMinCm: 170,
        location: "India or USA/Canada",
        denominations: ["Church of South India (CSI)", "Mar Thoma Syrian Church", "Evangelical / Non-Denominational"],
        education: "Bachelor's or Master's degree",
        occupation: "Software, Healthcare, Engineering or Ministry",
        maritalStatus: "never_married",
        notes: "Looking for someone gentle, ambitious with integrity, and committed to building a hospitable home.",
      },
      contactPhone: "+91 98951 44556",
      contactEmail: "hannah@lifechurch.test",
      whatsappNumber: "+91 98951 44556",
      preferredContactMethod: "Phone or In-App Message",
      verificationStatus: "approved",
      rejectionReason: null,
      visibilityStatus: "active",
    },
    {
      id: 3,
      userId: 3,
      fullName: "Samuel Ebenezer",
      gender: "male",
      dateOfBirth: "1995-02-11",
      profilePhoto: "/images/coupled/profile-4.jpg",
      additionalPhotos: ["/images/coupled/profile-4.jpg"],
      heightCm: 181,
      maritalStatus: "never_married",
      city: "Chennai",
      state: "Tamil Nadu",
      country: "India",
      religion: "Christian",
      denominationId: 3,
      denominationName: "Pentecostal / Full Gospel",
      churchParishId: 4,
      churchParishName: "Bethel Assemblies of God Church",
      education: "MBBS, MD (Internal Medicine)",
      occupation: "Resident Physician",
      employer: "CMC Hospital Fellowship",
      incomeRange: "24-30 LPA",
      familyDetails:
        "Devout Pentecostal family in Chennai. Father is a civil engineer and mother runs a Christian bookstore. Younger twin sisters studying nursing.",
      aboutMyself:
        "Serving in medicine has taught me patience and compassion. I enjoy choir practice, marathon training, and Bible study evenings with family.",
      partnerPreferences: {
        ageMin: 24,
        ageMax: 29,
        heightMinCm: 157,
        location: "South India or Overseas",
        denominations: ["Pentecostal / Full Gospel", "Church of South India (CSI)", "Evangelical / Non-Denominational"],
        education: "Healthcare, Education, or Corporate Graduate",
        maritalStatus: "never_married",
        notes: "Prefer a prayerful partner who shares a heart for hospitality and service.",
      },
      contactPhone: "+91 94440 77889",
      contactEmail: "samuel.ebenezer@example.org",
      whatsappNumber: "+91 94440 77889",
      preferredContactMethod: "In-App Message",
      verificationStatus: "approved",
      rejectionReason: null,
      visibilityStatus: "active",
    },
    {
      id: 4,
      userId: 4,
      fullName: "Aaron Mathew",
      gender: "male",
      dateOfBirth: "1994-11-03",
      profilePhoto: "/images/coupled/profile-6.jpg",
      additionalPhotos: ["/images/coupled/profile-6.jpg"],
      heightCm: 176,
      maritalStatus: "never_married",
      city: "Edmond",
      state: "Oklahoma",
      country: "USA",
      religion: "Christian",
      denominationId: 6,
      denominationName: "Evangelical / Non-Denominational",
      churchParishId: 1,
      churchParishName: "Life.Church Edmond Fellowship",
      education: "MS in Data Science, UT Dallas",
      occupation: "Lead Analytics Engineer",
      employer: "Harborstone Financial",
      incomeRange: "$135k - $160k",
      familyDetails:
        "Parents moved from Kerala to Oklahoma in 1998 and serve actively at Life.Church. Close-knit family that hosts weekly dinner fellowships.",
      aboutMyself:
        "Grounded, humorous, and passionate about church volunteering. Weekends include photography, pickleball, and serving on the Life.Church host team.",
      partnerPreferences: {
        ageMin: 24,
        ageMax: 31,
        heightMinCm: 158,
        location: "USA, Canada, or willing to relocate",
        denominations: ["Evangelical / Non-Denominational", "Mar Thoma Syrian Church", "Church of South India (CSI)"],
        education: "Bachelor's or above",
        maritalStatus: "never_married",
        notes: "Hopeful to meet someone kind, joyful, and committed to Christ.",
      },
      contactPhone: "+1 405 555 0148",
      contactEmail: "aaron.mathew@example.org",
      whatsappNumber: "+1 405 555 0148",
      preferredContactMethod: "Phone or Email",
      verificationStatus: "approved",
      rejectionReason: null,
      visibilityStatus: "active",
    },
    {
      id: 5,
      userId: 5,
      fullName: "Grace D'Souza",
      gender: "female",
      dateOfBirth: "1997-07-18",
      profilePhoto: "/images/coupled/profile-5.jpg",
      additionalPhotos: ["/images/coupled/profile-5.jpg"],
      heightCm: 163,
      maritalStatus: "never_married",
      city: "Hyderabad",
      state: "Telangana",
      country: "India",
      religion: "Christian",
      denominationId: 4,
      denominationName: "Roman Catholic (Latin & Syro-Malabar)",
      churchParishId: 5,
      churchParishName: "Sacred Heart Basilica Parish",
      education: "B.Arch, SPA New Delhi",
      occupation: "Sustainable Architect",
      employer: "Studio Meridian",
      incomeRange: "15-20 LPA",
      familyDetails:
        "Catholic family originally from Mangalore, now in Hyderabad. Father is an orthopedic surgeon; mother is an architectural educator.",
      aboutMyself:
        "Creative soul who loves sacred music, travel sketching, and designing warm community spaces. Value loyalty, humor, and shared Sunday Mass.",
      partnerPreferences: {
        ageMin: 27,
        ageMax: 33,
        heightMinCm: 170,
        location: "Hyderabad, Bengaluru, Mumbai or Abroad",
        denominations: ["Roman Catholic (Latin & Syro-Malabar)", "Church of South India (CSI)"],
        education: "Graduate / Postgraduate",
        maritalStatus: "never_married",
        notes: "Looking for a sincere, respectful partner with strong family values.",
      },
      contactPhone: "+91 98490 22334",
      contactEmail: "grace.dsouza@example.org",
      whatsappNumber: "+91 98490 22334",
      preferredContactMethod: "In-App Message",
      verificationStatus: "approved",
      rejectionReason: null,
      visibilityStatus: "active",
    },
    {
      id: 6,
      userId: 6,
      fullName: "Rachel Kurian",
      gender: "female",
      dateOfBirth: "1996-03-09",
      profilePhoto: "/images/coupled/profile-1.jpg",
      additionalPhotos: ["/images/coupled/profile-1.jpg"],
      heightCm: 168,
      maritalStatus: "never_married",
      city: "Kottayam",
      state: "Kerala",
      country: "India",
      religion: "Christian",
      denominationId: 5,
      denominationName: "Malankara Orthodox Syrian Church",
      churchParishId: 6,
      churchParishName: "St. Mary's Orthodox Cathedral",
      education: "Chartered Accountant (ICAI)",
      occupation: "Senior Finance Manager",
      employer: "Meridian Advisory",
      incomeRange: "22-28 LPA",
      familyDetails:
        "Respectable Orthodox family from Kottayam. Father runs an export business; mother is a homemaker. Older sister is a dentist in Dubai.",
      aboutMyself:
        "Calm, organized, and affectionate. I enjoy choral singing, baking sourdough, and volunteering with parish youth camps.",
      partnerPreferences: {
        ageMin: 28,
        ageMax: 34,
        heightMinCm: 173,
        location: "Kerala, Bengaluru, or Middle East / UK",
        denominations: ["Malankara Orthodox Syrian Church", "Mar Thoma Syrian Church"],
        education: "Professional degree (CA / Tech / Medical / MBA)",
        maritalStatus: "never_married",
        notes: "Seeking an emotionally mature, faith-grounded partner.",
      },
      contactPhone: "+91 94471 99882",
      contactEmail: "rachel.kurian@example.org",
      whatsappNumber: "+91 94471 99882",
      preferredContactMethod: "WhatsApp after connection",
      verificationStatus: "approved",
      rejectionReason: null,
      visibilityStatus: "active",
    },
    {
      id: 7,
      userId: 7,
      fullName: "Lydia Fernandez",
      gender: "female",
      dateOfBirth: "1999-01-27",
      profilePhoto: "/images/coupled/profile-7.jpg",
      additionalPhotos: ["/images/coupled/profile-7.jpg"],
      heightCm: 161,
      maritalStatus: "never_married",
      city: "Dallas",
      state: "Texas",
      country: "USA",
      religion: "Christian",
      denominationId: 6,
      denominationName: "Evangelical / Non-Denominational",
      churchParishId: 7,
      churchParishName: "Life.Church Dallas North",
      education: "Master of Nursing (BSN, MSN)",
      occupation: "Pediatric Nurse Practitioner",
      employer: "Children's Health Dallas",
      incomeRange: "$110k - $130k",
      familyDetails:
        "Bilingual Christian family in Dallas. Father is a worship pastor and mother is a school counselor.",
      aboutMyself:
        "Joyful, empathetic, and active in worship team ministry. Love Sunday brunches, missions trips, and reading C.S. Lewis.",
      partnerPreferences: {
        ageMin: 25,
        ageMax: 32,
        heightMinCm: 172,
        location: "Texas or US",
        denominations: ["Evangelical / Non-Denominational", "Pentecostal / Full Gospel"],
        education: "College Graduate",
        maritalStatus: "never_married",
        notes: "Looking for a fellow believer who loves serving the local church.",
      },
      contactPhone: "+1 214 555 0183",
      contactEmail: "lydia.fernandez@example.org",
      whatsappNumber: "+1 214 555 0183",
      preferredContactMethod: "In-App Message",
      verificationStatus: "approved",
      rejectionReason: null,
      visibilityStatus: "active",
    },
    {
      id: 8,
      userId: 8,
      fullName: "Joshua Philip",
      gender: "male",
      dateOfBirth: "1993-08-30",
      profilePhoto: "/images/coupled/profile-8.jpg",
      additionalPhotos: ["/images/coupled/profile-8.jpg"],
      heightCm: 179,
      maritalStatus: "divorced",
      city: "Bengaluru",
      state: "Karnataka",
      country: "India",
      religion: "Christian",
      denominationId: 2,
      denominationName: "Church of South India (CSI)",
      churchParishId: 3,
      churchParishName: "CSI St. Mark's Cathedral",
      education: "B.Des, IIT Bombay",
      occupation: "Design Director",
      employer: "Kinetix Civic Labs",
      incomeRange: "30-40 LPA",
      familyDetails:
        "Supportive Christian family based in Bengaluru. Had a brief, legally dissolved marriage with no children; healed through counseling and church community.",
      aboutMyself:
        "Thoughtful creative leader who values grace, clear communication, and shared spiritual rhythms. Enjoy cycling, woodworking, and mentoring young designers.",
      partnerPreferences: {
        ageMin: 26,
        ageMax: 34,
        heightMinCm: 158,
        location: "Bengaluru or Open",
        denominations: ["Church of South India (CSI)", "Mar Thoma Syrian Church", "Evangelical / Non-Denominational"],
        maritalStatus: "any",
        notes: "Open to never married or divorced partners with a hopeful heart for the future.",
      },
      contactPhone: "+91 99001 33445",
      contactEmail: "joshua.philip@example.org",
      whatsappNumber: "+91 99001 33445",
      preferredContactMethod: "Phone or In-App Message",
      verificationStatus: "approved",
      rejectionReason: null,
      visibilityStatus: "active",
    },
    {
      id: 9,
      userId: 9,
      fullName: "Miriam Jacob",
      gender: "female",
      dateOfBirth: "1997-12-05",
      profilePhoto: "/images/coupled/profile-5.jpg",
      additionalPhotos: ["/images/coupled/profile-5.jpg"],
      heightCm: 164,
      maritalStatus: "never_married",
      city: "Chennai",
      state: "Tamil Nadu",
      country: "India",
      religion: "Christian",
      denominationId: 3,
      denominationName: "Pentecostal / Full Gospel",
      churchParishId: 4,
      churchParishName: "Bethel Assemblies of God Church",
      education: "M.Sc. Clinical Psychology",
      occupation: "Child & Family Counselor",
      employer: "HopeWell Clinic",
      incomeRange: "12-16 LPA",
      familyDetails:
        "Active members at Bethel AG Church. Parents are retired professors.",
      aboutMyself:
        "Submitted profile awaiting church verification. Passionate about mental wellness, church youth mentorship, and family life.",
      partnerPreferences: {
        ageMin: 26,
        ageMax: 32,
        location: "Chennai or Bengaluru",
        denominations: ["Pentecostal / Full Gospel"],
        maritalStatus: "never_married",
        notes: "Prefer someone rooted in faith and compassionate.",
      },
      contactPhone: "+91 98401 66778",
      contactEmail: "miriam.jacob@example.org",
      whatsappNumber: "+91 98401 66778",
      preferredContactMethod: "In-App Message",
      verificationStatus: "pending",
      rejectionReason: null,
      visibilityStatus: "active",
    },
  ];

  const profiles: MatrimonyProfile[] = rawProfiles.map((p) => ({
    ...p,
    age: calculateAge(p.dateOfBirth),
    heightLabel: cmToHeightLabel(p.heightCm),
    createdAt: now,
    updatedAt: now,
  }));

  const users: StoredUser[] = [
    ...PRESET_USERS.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      // Pre-computed lazy hash fallback handled in verify
      passwordHash: u.password,
      role: u.role,
      avatarUrl: u.avatarUrl,
    })),
    {
      id: 3,
      name: "Samuel Ebenezer",
      email: "samuel.ebenezer@example.org",
      passwordHash: "password123",
      role: "member",
      avatarUrl: "/images/coupled/profile-4.jpg",
    },
    {
      id: 4,
      name: "Aaron Mathew",
      email: "aaron.mathew@example.org",
      passwordHash: "password123",
      role: "member",
      avatarUrl: "/images/coupled/profile-6.jpg",
    },
  ];

  const interests: MatrimonyInterest[] = [
    {
      id: 1,
      senderProfileId: 3,
      receiverProfileId: 2, // Hannah Cherian
      senderUserId: 3,
      receiverUserId: 1,
      message:
        "Hello Hannah, your commitment to children's ministry and healthcare leadership resonated deeply with my family. Would be honored to connect.",
      status: "pending",
      senderSharesContact: false,
      receiverSharesContact: false,
      createdAt: new Date(Date.now() - 86400_000 * 2).toISOString(),
      updatedAt: new Date(Date.now() - 86400_000 * 2).toISOString(),
    },
    {
      id: 2,
      senderProfileId: 4,
      receiverProfileId: 2, // Hannah Cherian
      senderUserId: 4,
      receiverUserId: 1,
      message:
        "Hi Hannah! Greetings from Life.Church Edmond. Our families share a love for church hospitality and mission work.",
      status: "accepted",
      senderSharesContact: true,
      receiverSharesContact: false,
      createdAt: new Date(Date.now() - 86400_000 * 5).toISOString(),
      updatedAt: new Date(Date.now() - 86400_000 * 3).toISOString(),
    },
    {
      id: 3,
      senderProfileId: 2, // Hannah
      receiverProfileId: 1, // Daniel Varghese
      senderUserId: 1,
      receiverUserId: 2,
      message:
        "Hi Daniel, noticed you also lead small groups and grew up in Kerala! Would love to introduce our families.",
      status: "pending",
      senderSharesContact: false,
      receiverSharesContact: false,
      createdAt: new Date(Date.now() - 86400_000).toISOString(),
      updatedAt: new Date(Date.now() - 86400_000).toISOString(),
    },
  ];

  const messages: MatrimonyMessage[] = [
    {
      id: 1,
      interestId: 2,
      senderUserId: 4,
      receiverUserId: 1,
      body: "Thank you for accepting my interest, Hannah! How long have you been serving in children's ministry at CSI St. Mark's?",
      isRead: false,
      createdAt: new Date(Date.now() - 3600_000 * 6).toISOString(),
    },
    {
      id: 2,
      interestId: 2,
      senderUserId: 1,
      receiverUserId: 4,
      body: "Thanks Aaron! Going on four years now—mostly coordinating Sunday curriculum and outreach events.",
      isRead: true,
      createdAt: new Date(Date.now() - 3600_000 * 4).toISOString(),
    },
  ];

  const notifications: MatrimonyNotification[] = [
    {
      id: 1,
      userId: 1,
      type: "interest_received",
      title: "New Interest Received",
      message: "Samuel Ebenezer expressed interest in connecting with your profile.",
      linkHref: "/coupled/dashboard?tab=interests",
      isRead: false,
      createdAt: new Date(Date.now() - 86400_000 * 2).toISOString(),
    },
    {
      id: 2,
      userId: 1,
      type: "new_message",
      title: "New Message from Aaron Mathew",
      message: "Thank you for accepting my interest, Hannah! How long have you been serving...",
      linkHref: "/coupled/messages",
      isRead: false,
      createdAt: new Date(Date.now() - 3600_000 * 6).toISOString(),
    },
    {
      id: 3,
      userId: 1,
      type: "profile_approved",
      title: "Profile Verified",
      message: "Your Qoupled matrimony profile has been verified and listed publicly.",
      linkHref: "/coupled/profile/2",
      isRead: true,
      createdAt: new Date(Date.now() - 86400_000 * 7).toISOString(),
    },
    {
      id: 4,
      userId: 2,
      type: "interest_received",
      title: "New Interest Received",
      message: "Hannah Cherian expressed interest in connecting with your profile.",
      linkHref: "/coupled/dashboard?tab=interests",
      isRead: false,
      createdAt: new Date(Date.now() - 86400_000).toISOString(),
    },
  ];

  const shortlists: StoredShortlist[] = [
    { id: 1, userId: 1, profileId: 1 },
    { id: 2, userId: 1, profileId: 8 },
  ];

  const reports: MatrimonyReport[] = [
    {
      id: 1,
      reporterUserId: 3,
      reporterName: "Samuel Ebenezer",
      reportedProfileId: 8,
      reportedProfileName: "Joshua Philip",
      reason: "Clarify Marital Status Documentation",
      details: "Requesting church pastoral verification check on marital decree details.",
      status: "open",
      adminNotes: null,
      createdAt: new Date(Date.now() - 86400_000 * 1.5).toISOString(),
    },
  ];

  return {
    users,
    denominations,
    parishes,
    profiles,
    interests,
    shortlists,
    blocks: [],
    reports,
    messages,
    notifications,
    mediaAssets: [],
    nextIds: {
      user: 100,
      denomination: 10,
      parish: 10,
      profile: 20,
      interest: 10,
      shortlist: 10,
      block: 10,
      report: 10,
      message: 10,
      notification: 10,
      media: 1,
    },
  };
}

function getMemStore(): MemoryStore {
  if (!globalThis._qoupledMemoryStore) {
    globalThis._qoupledMemoryStore = buildInitialStore();
  }
  return globalThis._qoupledMemoryStore;
}

async function tryDb<T>(fn: () => Promise<T>, fallback: () => T | Promise<T>): Promise<T> {
  if (!isDatabaseConfigured()) {
    return fallback();
  }
  try {
    return await fn();
  } catch (err) {
    console.warn("[Qoupled DB fallback]:", err instanceof Error ? err.message : err);
    return fallback();
  }
}

export function sanitizeProfileForViewer(
  profile: MatrimonyProfile,
  viewer: SessionUser | null,
  interests: MatrimonyInterest[],
  shortlistIds: Set<number>
): MatrimonyProfile {
  const isOwner = viewer && viewer.id === profile.userId;
  const isAdmin = viewer?.role === "admin";
  const rel = viewer
    ? interests.find(
        (i) =>
          (i.senderUserId === viewer.id && i.receiverProfileId === profile.id) ||
          (i.receiverUserId === viewer.id && i.senderProfileId === profile.id)
      )
    : undefined;

  let contactVisible = false;
  if (isOwner || isAdmin) {
    contactVisible = true;
  } else if (rel && rel.status === "accepted" && viewer) {
    const otherShares =
      rel.senderUserId === viewer.id
        ? rel.receiverSharesContact
        : rel.senderSharesContact;
    contactVisible = otherShares;
  }

  let interestStatus: MatrimonyProfile["interestStatus"] = "none";
  if (rel && viewer) {
    if (rel.status === "accepted") interestStatus = "accepted";
    else if (rel.status === "declined") interestStatus = "declined";
    else if (rel.senderUserId === viewer.id) interestStatus = "sent_pending";
    else interestStatus = "received_pending";
  }

  return {
    ...profile,
    contactPhone: contactVisible ? profile.contactPhone : undefined,
    contactEmail: contactVisible ? profile.contactEmail : undefined,
    whatsappNumber: contactVisible ? profile.whatsappNumber : undefined,
    preferredContactMethod: contactVisible
      ? profile.preferredContactMethod
      : "Protected (Accept interest & opt in to share)",
    contactVisible,
    isShortlisted: shortlistIds.has(profile.id),
    interestStatus,
    interestId: rel ? rel.id : null,
  };
}

// ---------- AUTH QUERIES ----------

export async function authenticateUser(
  email: string,
  password: string
): Promise<SessionUser | null> {
  const cleanEmail = email.trim().toLowerCase();
  return tryDb(
    async () => {
      const rows = await db
        .select()
        .from(schema.USERS)
        .where(eq(schema.USERS.email, cleanEmail))
        .limit(1);
      const user = rows[0];
      if (!user) return null;
      const valid = await verifyPassword(password, user.passwordHash);
      if (!valid) return null;
      const roleRows = user.roleId
        ? await db
            .select()
            .from(schema.ROLES)
            .where(eq(schema.ROLES.id, user.roleId))
            .limit(1)
        : [];
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: roleRows[0]?.name === "admin" ? "admin" : "member",
        avatarUrl: user.avatarUrl || undefined,
      };
    },
    async () => {
      const mem = getMemStore();
      const user = mem.users.find((u) => u.email.toLowerCase() === cleanEmail);
      if (!user) return null;
      const matches = user.passwordHash.startsWith("$2")
        ? await verifyPassword(password, user.passwordHash)
        : user.passwordHash === password;
      if (!matches) return null;
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatarUrl: user.avatarUrl,
      };
    }
  );
}

export async function registerUserAccount(input: {
  name: string;
  email: string;
  password: string;
}): Promise<{ user?: SessionUser; error?: string }> {
  const cleanEmail = input.email.trim().toLowerCase();
  const cleanName = input.name.trim();
  const hashed = await hashPassword(input.password);

  return tryDb(
    async () => {
      const existing = await db
        .select()
        .from(schema.USERS)
        .where(eq(schema.USERS.email, cleanEmail))
        .limit(1);
      if (existing.length > 0) {
        return { error: "An account with this email already exists." };
      }
      let roleRows = await db
        .select()
        .from(schema.ROLES)
        .where(eq(schema.ROLES.name, "member"))
        .limit(1);
      if (!roleRows[0]) {
        await db.insert(schema.ROLES).values({ name: "member", description: "Church member" });
        roleRows = await db
          .select()
          .from(schema.ROLES)
          .where(eq(schema.ROLES.name, "member"))
          .limit(1);
      }
      const [inserted] = await db.insert(schema.USERS).values({
        name: cleanName,
        email: cleanEmail,
        passwordHash: hashed,
        roleId: roleRows[0]?.id ?? null,
      });
      return {
        user: {
          id: Number(inserted.insertId),
          name: cleanName,
          email: cleanEmail,
          role: "member",
        },
      };
    },
    () => {
      const mem = getMemStore();
      if (mem.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
        return { error: "An account with this email already exists." };
      }
      const newUser: StoredUser = {
        id: mem.nextIds.user++,
        name: cleanName,
        email: cleanEmail,
        passwordHash: hashed,
        role: "member",
      };
      mem.users.push(newUser);
      return {
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: "member",
        },
      };
    }
  );
}

// ---------- META (DENOMINATIONS & PARISHES) ----------

export async function getMetaOptions(): Promise<{
  denominations: DenominationItem[];
  parishes: ParishItem[];
}> {
  return tryDb(
    async () => {
      const denoms = await db
        .select()
        .from(schema.CHURCH_DENOMINATIONS)
        .orderBy(schema.CHURCH_DENOMINATIONS.name);
      const pars = await db
        .select()
        .from(schema.CHURCH_PARISHES)
        .orderBy(schema.CHURCH_PARISHES.name);
      return {
        denominations: denoms.map((d) => ({
          id: d.id,
          name: d.name,
          description: d.description || "",
          isActive: d.isActive,
        })),
        parishes: pars.map((p) => ({
          id: p.id,
          denominationId: p.denominationId || 0,
          name: p.name,
          city: p.city,
          state: p.state,
          country: p.country,
          isActive: p.isActive,
        })),
      };
    },
    () => {
      const mem = getMemStore();
      return {
        denominations: [...mem.denominations],
        parishes: [...mem.parishes],
      };
    }
  );
}

// ---------- PROFILES ----------

export interface ProfileFilterParams {
  query?: string;
  gender?: string;
  ageMin?: number;
  ageMax?: number;
  location?: string;
  denomination?: string;
  churchParish?: string;
  education?: string;
  occupation?: string;
  maritalStatus?: string;
}

function mapDbProfile(row: typeof schema.MATRIMONY_PROFILES.$inferSelect): MatrimonyProfile {
  return {
    id: row.id,
    userId: row.userId,
    fullName: row.fullName,
    gender: row.gender as GenderType,
    dateOfBirth: row.dateOfBirth,
    age: calculateAge(row.dateOfBirth),
    profilePhoto: row.profilePhoto,
    additionalPhotos: Array.isArray(row.additionalPhotos) ? row.additionalPhotos : [],
    heightCm: row.heightCm,
    heightLabel: row.heightLabel,
    maritalStatus: row.maritalStatus as MaritalStatusType,
    city: row.city,
    state: row.state,
    country: row.country,
    religion: row.religion,
    denominationId: row.denominationId,
    denominationName: row.denominationName,
    churchParishId: row.churchParishId,
    churchParishName: row.churchParishName,
    education: row.education,
    occupation: row.occupation,
    employer: row.employer || "",
    incomeRange: row.incomeRange || "",
    familyDetails: row.familyDetails,
    aboutMyself: row.aboutMyself,
    partnerPreferences: row.partnerPreferences || { ageMin: 22, ageMax: 35 },
    contactPhone: row.contactPhone,
    contactEmail: row.contactEmail,
    whatsappNumber: row.whatsappNumber || "",
    preferredContactMethod: row.preferredContactMethod || "In-App Message",
    verificationStatus: row.verificationStatus as VerificationStatusType,
    rejectionReason: row.rejectionReason,
    visibilityStatus: row.visibilityStatus as VisibilityStatusType,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function listPublicProfiles(
  filters: ProfileFilterParams,
  viewer: SessionUser | null
): Promise<MatrimonyProfile[]> {
  return tryDb(
    async () => {
      const allRows = await db
        .select()
        .from(schema.MATRIMONY_PROFILES)
        .orderBy(desc(schema.MATRIMONY_PROFILES.createdAt));
      const allInterests = viewer
        ? await db
            .select()
            .from(schema.MATRIMONY_INTERESTS)
            .where(
              or(
                eq(schema.MATRIMONY_INTERESTS.senderUserId, viewer.id),
                eq(schema.MATRIMONY_INTERESTS.receiverUserId, viewer.id)
              )
            )
        : [];
      const shortlists = viewer
        ? await db
            .select()
            .from(schema.MATRIMONY_SHORTLISTS)
            .where(eq(schema.MATRIMONY_SHORTLISTS.userId, viewer.id))
        : [];
      const blocks = viewer
        ? await db
            .select()
            .from(schema.MATRIMONY_BLOCKS)
            .where(eq(schema.MATRIMONY_BLOCKS.blockerUserId, viewer.id))
        : [];

      const blockedIds = new Set(blocks.map((b) => b.blockedProfileId));
      const shortlistIds = new Set(shortlists.map((s) => s.profileId));
      const mappedInterests: MatrimonyInterest[] = allInterests.map((i) => ({
        id: i.id,
        senderProfileId: i.senderProfileId,
        receiverProfileId: i.receiverProfileId,
        senderUserId: i.senderUserId,
        receiverUserId: i.receiverUserId,
        message: i.message || "",
        status: i.status,
        senderSharesContact: i.senderSharesContact,
        receiverSharesContact: i.receiverSharesContact,
        createdAt: i.createdAt.toISOString(),
        updatedAt: i.updatedAt.toISOString(),
      }));

      return filterAndEnrichProfiles(
        allRows.map(mapDbProfile),
        filters,
        viewer,
        mappedInterests,
        shortlistIds,
        blockedIds
      );
    },
    () => {
      const mem = getMemStore();
      const blockedIds = new Set(
        viewer
          ? mem.blocks
              .filter((b) => b.blockerUserId === viewer.id)
              .map((b) => b.blockedProfileId)
          : []
      );
      const shortlistIds = new Set(
        viewer
          ? mem.shortlists
              .filter((s) => s.userId === viewer.id)
              .map((s) => s.profileId)
          : []
      );
      const viewerInterests = viewer
        ? mem.interests.filter(
            (i) => i.senderUserId === viewer.id || i.receiverUserId === viewer.id
          )
        : [];

      return filterAndEnrichProfiles(
        mem.profiles,
        filters,
        viewer,
        viewerInterests,
        shortlistIds,
        blockedIds
      );
    }
  );
}

function filterAndEnrichProfiles(
  profiles: MatrimonyProfile[],
  filters: ProfileFilterParams,
  viewer: SessionUser | null,
  interests: MatrimonyInterest[],
  shortlistIds: Set<number>,
  blockedIds: Set<number>
): MatrimonyProfile[] {
  const viewerOwn = viewer
    ? profiles.find((p) => p.userId === viewer.id)
    : undefined;

  return profiles
    .filter((p) => p.verificationStatus === "approved" && p.visibilityStatus === "active")
    .filter((p) => !blockedIds.has(p.id))
    .filter((p) => {
      if (filters.gender && filters.gender !== "all" && p.gender !== filters.gender) {
        return false;
      }
      if (filters.ageMin && p.age < filters.ageMin) return false;
      if (filters.ageMax && p.age > filters.ageMax) return false;
      if (filters.maritalStatus && filters.maritalStatus !== "all" && p.maritalStatus !== filters.maritalStatus) {
        return false;
      }
      if (
        filters.denomination &&
        filters.denomination !== "all" &&
        !p.denominationName.toLowerCase().includes(filters.denomination.toLowerCase())
      ) {
        return false;
      }
      if (
        filters.churchParish &&
        !p.churchParishName.toLowerCase().includes(filters.churchParish.toLowerCase())
      ) {
        return false;
      }
      if (
        filters.location &&
        !`${p.city} ${p.state} ${p.country}`
          .toLowerCase()
          .includes(filters.location.toLowerCase())
      ) {
        return false;
      }
      if (
        filters.education &&
        !p.education.toLowerCase().includes(filters.education.toLowerCase())
      ) {
        return false;
      }
      if (
        filters.occupation &&
        !`${p.occupation} ${p.employer}`
          .toLowerCase()
          .includes(filters.occupation.toLowerCase())
      ) {
        return false;
      }
      if (filters.query) {
        const hay = `${p.fullName} ${p.city} ${p.state} ${p.denominationName} ${p.churchParishName} ${p.education} ${p.occupation} ${p.aboutMyself}`.toLowerCase();
        if (!hay.includes(filters.query.toLowerCase())) return false;
      }
      return true;
    })
    .map((p) => {
      const sanitized = sanitizeProfileForViewer(p, viewer, interests, shortlistIds);
      let score = 78;
      if (viewerOwn) {
        if (viewerOwn.gender !== p.gender) score += 10;
        if (viewerOwn.denominationName === p.denominationName) score += 6;
        if (
          p.age >= (viewerOwn.partnerPreferences.ageMin || 18) &&
          p.age <= (viewerOwn.partnerPreferences.ageMax || 60)
        ) {
          score += 5;
        }
      }
      sanitized.matchScore = Math.min(99, score);
      return sanitized;
    });
}

export async function getProfileById(
  id: number,
  viewer: SessionUser | null
): Promise<MatrimonyProfile | null> {
  return tryDb(
    async () => {
      const rows = await db
        .select()
        .from(schema.MATRIMONY_PROFILES)
        .where(eq(schema.MATRIMONY_PROFILES.id, id))
        .limit(1);
      if (!rows[0]) return null;
      const profile = mapDbProfile(rows[0]);
      const isOwnerOrAdmin = viewer && (viewer.id === profile.userId || viewer.role === "admin");
      if (
        !isOwnerOrAdmin &&
        (profile.verificationStatus !== "approved" || profile.visibilityStatus !== "active")
      ) {
        return null;
      }
      const interests = viewer
        ? (
            await db
              .select()
              .from(schema.MATRIMONY_INTERESTS)
              .where(
                or(
                  eq(schema.MATRIMONY_INTERESTS.senderUserId, viewer.id),
                  eq(schema.MATRIMONY_INTERESTS.receiverUserId, viewer.id)
                )
              )
          ).map((i) => ({
            id: i.id,
            senderProfileId: i.senderProfileId,
            receiverProfileId: i.receiverProfileId,
            senderUserId: i.senderUserId,
            receiverUserId: i.receiverUserId,
            message: i.message || "",
            status: i.status,
            senderSharesContact: i.senderSharesContact,
            receiverSharesContact: i.receiverSharesContact,
            createdAt: i.createdAt.toISOString(),
            updatedAt: i.updatedAt.toISOString(),
          }))
        : [];
      const shortlists = viewer
        ? await db
            .select()
            .from(schema.MATRIMONY_SHORTLISTS)
            .where(eq(schema.MATRIMONY_SHORTLISTS.userId, viewer.id))
        : [];
      return sanitizeProfileForViewer(
        profile,
        viewer,
        interests,
        new Set(shortlists.map((s) => s.profileId))
      );
    },
    () => {
      const mem = getMemStore();
      const profile = mem.profiles.find((p) => p.id === id);
      if (!profile) return null;
      const isOwnerOrAdmin =
        viewer && (viewer.id === profile.userId || viewer.role === "admin");
      if (
        !isOwnerOrAdmin &&
        (profile.verificationStatus !== "approved" || profile.visibilityStatus !== "active")
      ) {
        return null;
      }
      const shortlistIds = new Set(
        viewer
          ? mem.shortlists.filter((s) => s.userId === viewer.id).map((s) => s.profileId)
          : []
      );
      const interests = viewer
        ? mem.interests.filter(
            (i) => i.senderUserId === viewer.id || i.receiverUserId === viewer.id
          )
        : [];
      return sanitizeProfileForViewer(profile, viewer, interests, shortlistIds);
    }
  );
}

export async function getOwnProfile(userId: number): Promise<MatrimonyProfile | null> {
  return tryDb(
    async () => {
      const rows = await db
        .select()
        .from(schema.MATRIMONY_PROFILES)
        .where(eq(schema.MATRIMONY_PROFILES.userId, userId))
        .limit(1);
      if (!rows[0]) return null;
      return { ...mapDbProfile(rows[0]), contactVisible: true };
    },
    () => {
      const mem = getMemStore();
      const profile = mem.profiles.find((p) => p.userId === userId);
      return profile ? { ...profile, contactVisible: true } : null;
    }
  );
}

export interface UpsertProfileInput {
  fullName: string;
  gender: GenderType;
  dateOfBirth: string;
  profilePhoto: string;
  additionalPhotos: string[];
  heightCm: number;
  maritalStatus: MaritalStatusType;
  city: string;
  state: string;
  country: string;
  religion: string;
  denominationName: string;
  churchParishName: string;
  education: string;
  occupation: string;
  employer: string;
  incomeRange: string;
  familyDetails: string;
  aboutMyself: string;
  partnerPreferences: PartnerPreferences;
  contactPhone: string;
  contactEmail: string;
  whatsappNumber: string;
  preferredContactMethod: string;
  submitForVerification?: boolean;
}

export async function upsertOwnProfile(
  user: SessionUser,
  input: UpsertProfileInput
): Promise<MatrimonyProfile> {
  const heightLabel = cmToHeightLabel(Number(input.heightCm) || 170);
  const nowIso = new Date().toISOString();

  return tryDb(
    async () => {
      const existing = await db
        .select()
        .from(schema.MATRIMONY_PROFILES)
        .where(eq(schema.MATRIMONY_PROFILES.userId, user.id))
        .limit(1);

      const nextVerification: VerificationStatusType = input.submitForVerification
        ? "pending"
        : (existing[0]?.verificationStatus as VerificationStatusType) || "pending";

      if (existing[0]) {
        await db
          .update(schema.MATRIMONY_PROFILES)
          .set({
            fullName: input.fullName,
            gender: input.gender,
            dateOfBirth: input.dateOfBirth,
            profilePhoto: input.profilePhoto,
            additionalPhotos: input.additionalPhotos,
            heightCm: input.heightCm,
            heightLabel,
            maritalStatus: input.maritalStatus,
            city: input.city,
            state: input.state,
            country: input.country,
            religion: input.religion || "Christian",
            denominationName: input.denominationName,
            churchParishName: input.churchParishName,
            education: input.education,
            occupation: input.occupation,
            employer: input.employer,
            incomeRange: input.incomeRange,
            familyDetails: input.familyDetails,
            aboutMyself: input.aboutMyself,
            partnerPreferences: input.partnerPreferences,
            contactPhone: input.contactPhone,
            contactEmail: input.contactEmail,
            whatsappNumber: input.whatsappNumber,
            preferredContactMethod: input.preferredContactMethod,
            verificationStatus: nextVerification,
            rejectionReason: input.submitForVerification ? null : existing[0].rejectionReason,
          })
          .where(eq(schema.MATRIMONY_PROFILES.userId, user.id));
        const updated = await getOwnProfile(user.id);
        return updated!;
      } else {
        await db.insert(schema.MATRIMONY_PROFILES).values({
          userId: user.id,
          fullName: input.fullName,
          gender: input.gender,
          dateOfBirth: input.dateOfBirth,
          profilePhoto: input.profilePhoto,
          additionalPhotos: input.additionalPhotos,
          heightCm: input.heightCm,
          heightLabel,
          maritalStatus: input.maritalStatus,
          city: input.city,
          state: input.state,
          country: input.country,
          religion: input.religion || "Christian",
          denominationName: input.denominationName,
          churchParishName: input.churchParishName,
          education: input.education,
          occupation: input.occupation,
          employer: input.employer,
          incomeRange: input.incomeRange,
          familyDetails: input.familyDetails,
          aboutMyself: input.aboutMyself,
          partnerPreferences: input.partnerPreferences,
          contactPhone: input.contactPhone,
          contactEmail: input.contactEmail,
          whatsappNumber: input.whatsappNumber,
          preferredContactMethod: input.preferredContactMethod,
          verificationStatus: "pending",
          visibilityStatus: "active",
        });
        const created = await getOwnProfile(user.id);
        return created!;
      }
    },
    () => {
      const mem = getMemStore();
      const idx = mem.profiles.findIndex((p) => p.userId === user.id);
      if (idx >= 0) {
        const prev = mem.profiles[idx];
        const nextVerification: VerificationStatusType = input.submitForVerification
          ? "pending"
          : prev.verificationStatus;
        const updated: MatrimonyProfile = {
          ...prev,
          ...input,
          age: calculateAge(input.dateOfBirth),
          heightLabel,
          verificationStatus: nextVerification,
          rejectionReason: input.submitForVerification ? null : prev.rejectionReason,
          updatedAt: nowIso,
          contactVisible: true,
        };
        mem.profiles[idx] = updated;
        return updated;
      } else {
        const created: MatrimonyProfile = {
          id: mem.nextIds.profile++,
          userId: user.id,
          ...input,
          age: calculateAge(input.dateOfBirth),
          heightLabel,
          denominationId: null,
          churchParishId: null,
          verificationStatus: "pending",
          rejectionReason: null,
          visibilityStatus: "active",
          createdAt: nowIso,
          updatedAt: nowIso,
          contactVisible: true,
        };
        mem.profiles.push(created);
        return created;
      }
    }
  );
}

export async function updateOwnVisibility(
  userId: number,
  visibilityStatus: VisibilityStatusType
): Promise<MatrimonyProfile | null> {
  return tryDb(
    async () => {
      await db
        .update(schema.MATRIMONY_PROFILES)
        .set({ visibilityStatus })
        .where(eq(schema.MATRIMONY_PROFILES.userId, userId));
      return getOwnProfile(userId);
    },
    () => {
      const mem = getMemStore();
      const p = mem.profiles.find((item) => item.userId === userId);
      if (!p) return null;
      p.visibilityStatus = visibilityStatus;
      p.updatedAt = new Date().toISOString();
      return { ...p, contactVisible: true };
    }
  );
}

// ---------- INTERESTS ----------

export async function listUserInterests(user: SessionUser): Promise<MatrimonyInterest[]> {
  return tryDb(
    async () => {
      const rows = await db
        .select()
        .from(schema.MATRIMONY_INTERESTS)
        .where(
          or(
            eq(schema.MATRIMONY_INTERESTS.senderUserId, user.id),
            eq(schema.MATRIMONY_INTERESTS.receiverUserId, user.id)
          )
        )
        .orderBy(desc(schema.MATRIMONY_INTERESTS.updatedAt));
      const profiles = (await db.select().from(schema.MATRIMONY_PROFILES)).map(mapDbProfile);
      return enrichInterests(
        rows.map((r) => ({
          id: r.id,
          senderProfileId: r.senderProfileId,
          receiverProfileId: r.receiverProfileId,
          senderUserId: r.senderUserId,
          receiverUserId: r.receiverUserId,
          message: r.message || "",
          status: r.status,
          senderSharesContact: r.senderSharesContact,
          receiverSharesContact: r.receiverSharesContact,
          createdAt: r.createdAt.toISOString(),
          updatedAt: r.updatedAt.toISOString(),
        })),
        profiles,
        user
      );
    },
    () => {
      const mem = getMemStore();
      const rows = mem.interests.filter(
        (i) => i.senderUserId === user.id || i.receiverUserId === user.id
      );
      return enrichInterests(rows, mem.profiles, user);
    }
  );
}

function enrichInterests(
  rows: MatrimonyInterest[],
  profiles: MatrimonyProfile[],
  viewer: SessionUser
): MatrimonyInterest[] {
  return rows.map((rel) => {
    const isSender = rel.senderUserId === viewer.id;
    const otherProfileId = isSender ? rel.receiverProfileId : rel.senderProfileId;
    const otherRaw = profiles.find((p) => p.id === otherProfileId);
    const otherShares = isSender
      ? rel.receiverSharesContact
      : rel.senderSharesContact;
    const canViewOtherContact = rel.status === "accepted" && otherShares;
    const mySharesContact = isSender
      ? rel.senderSharesContact
      : rel.receiverSharesContact;

    return {
      ...rel,
      direction: isSender ? "sent" : "received",
      canViewOtherContact,
      mySharesContact,
      otherProfile: otherRaw
        ? sanitizeProfileForViewer(otherRaw, viewer, [rel], new Set())
        : undefined,
    };
  });
}

export async function sendInterest(
  user: SessionUser,
  targetProfileId: number,
  message: string
): Promise<{ interest?: MatrimonyInterest; error?: string }> {
  return tryDb(
    async () => {
      const ownRows = await db
        .select()
        .from(schema.MATRIMONY_PROFILES)
        .where(eq(schema.MATRIMONY_PROFILES.userId, user.id))
        .limit(1);
      if (!ownRows[0]) {
        return { error: "Please create your matrimony profile before sending an interest." };
      }
      const targetRows = await db
        .select()
        .from(schema.MATRIMONY_PROFILES)
        .where(eq(schema.MATRIMONY_PROFILES.id, targetProfileId))
        .limit(1);
      if (!targetRows[0]) return { error: "Target profile not found." };
      if (targetRows[0].userId === user.id) {
        return { error: "You cannot send an interest to your own profile." };
      }
      const existing = await db
        .select()
        .from(schema.MATRIMONY_INTERESTS)
        .where(
          or(
            and(
              eq(schema.MATRIMONY_INTERESTS.senderProfileId, ownRows[0].id),
              eq(schema.MATRIMONY_INTERESTS.receiverProfileId, targetProfileId)
            ),
            and(
              eq(schema.MATRIMONY_INTERESTS.senderProfileId, targetProfileId),
              eq(schema.MATRIMONY_INTERESTS.receiverProfileId, ownRows[0].id)
            )
          )
        );
      if (existing[0]) {
        return { error: "An interest request already exists between these profiles." };
      }

      const [res] = await db.insert(schema.MATRIMONY_INTERESTS).values({
        senderProfileId: ownRows[0].id,
        receiverProfileId: targetProfileId,
        senderUserId: user.id,
        receiverUserId: targetRows[0].userId,
        message: message || "Interested in connecting with your family.",
        status: "pending",
      });
      await db.insert(schema.MATRIMONY_NOTIFICATIONS).values({
        userId: targetRows[0].userId,
        type: "interest_received",
        title: "New Interest Received",
        message: `${ownRows[0].fullName} expressed interest in your matrimony profile.`,
        linkHref: "/coupled/dashboard?tab=interests",
      });
      const list = await listUserInterests(user);
      return { interest: list.find((i) => i.id === Number(res.insertId)) };
    },
    () => {
      const mem = getMemStore();
      const own = mem.profiles.find((p) => p.userId === user.id);
      if (!own) {
        return { error: "Please create your matrimony profile before sending an interest." };
      }
      const target = mem.profiles.find((p) => p.id === targetProfileId);
      if (!target) return { error: "Target profile not found." };
      if (target.userId === user.id) {
        return { error: "You cannot send an interest to your own profile." };
      }
      const existing = mem.interests.find(
        (i) =>
          (i.senderProfileId === own.id && i.receiverProfileId === targetProfileId) ||
          (i.senderProfileId === targetProfileId && i.receiverProfileId === own.id)
      );
      if (existing) {
        return { error: "An interest request already exists between these profiles." };
      }
      const now = new Date().toISOString();
      const created: MatrimonyInterest = {
        id: mem.nextIds.interest++,
        senderProfileId: own.id,
        receiverProfileId: target.id,
        senderUserId: user.id,
        receiverUserId: target.userId,
        message: message || "Interested in connecting with your family.",
        status: "pending",
        senderSharesContact: false,
        receiverSharesContact: false,
        createdAt: now,
        updatedAt: now,
      };
      mem.interests.unshift(created);
      mem.notifications.unshift({
        id: mem.nextIds.notification++,
        userId: target.userId,
        type: "interest_received",
        title: "New Interest Received",
        message: `${own.fullName} expressed interest in your matrimony profile.`,
        linkHref: "/coupled/dashboard?tab=interests",
        isRead: false,
        createdAt: now,
      });
      return { interest: created };
    }
  );
}

export async function respondToInterest(
  user: SessionUser,
  interestId: number,
  action: "accept" | "decline" | "toggle_share_contact",
  shareValue?: boolean
): Promise<{ interest?: MatrimonyInterest; error?: string }> {
  return tryDb(
    async () => {
      const rows = await db
        .select()
        .from(schema.MATRIMONY_INTERESTS)
        .where(eq(schema.MATRIMONY_INTERESTS.id, interestId))
        .limit(1);
      const rel = rows[0];
      if (!rel) return { error: "Interest record not found." };
      if (rel.senderUserId !== user.id && rel.receiverUserId !== user.id) {
        return { error: "Unauthorized." };
      }
      if (action === "accept" || action === "decline") {
        if (rel.receiverUserId !== user.id) {
          return { error: "Only the recipient can accept or decline this interest." };
        }
        const status = action === "accept" ? "accepted" : "declined";
        await db
          .update(schema.MATRIMONY_INTERESTS)
          .set({ status })
          .where(eq(schema.MATRIMONY_INTERESTS.id, interestId));
        await db.insert(schema.MATRIMONY_NOTIFICATIONS).values({
          userId: rel.senderUserId,
          type: action === "accept" ? "interest_accepted" : "interest_declined",
          title: action === "accept" ? "Interest Accepted!" : "Interest Declined",
          message:
            action === "accept"
              ? `${user.name} accepted your interest. You can now message each other.`
              : `${user.name} declined the interest request.`,
          linkHref:
            action === "accept"
              ? "/coupled/messages"
              : "/coupled/dashboard?tab=interests",
        });
      } else if (action === "toggle_share_contact") {
        const isSender = rel.senderUserId === user.id;
        const nextVal =
          typeof shareValue === "boolean"
            ? shareValue
            : !(isSender ? rel.senderSharesContact : rel.receiverSharesContact);
        await db
          .update(schema.MATRIMONY_INTERESTS)
          .set(
            isSender
              ? { senderSharesContact: nextVal }
              : { receiverSharesContact: nextVal }
          )
          .where(eq(schema.MATRIMONY_INTERESTS.id, interestId));
      }
      const list = await listUserInterests(user);
      return { interest: list.find((i) => i.id === interestId) };
    },
    () => {
      const mem = getMemStore();
      const rel = mem.interests.find((i) => i.id === interestId);
      if (!rel) return { error: "Interest record not found." };
      if (rel.senderUserId !== user.id && rel.receiverUserId !== user.id) {
        return { error: "Unauthorized." };
      }
      const now = new Date().toISOString();
      if (action === "accept" || action === "decline") {
        if (rel.receiverUserId !== user.id) {
          return { error: "Only the recipient can accept or decline this interest." };
        }
        rel.status = action === "accept" ? "accepted" : "declined";
        rel.updatedAt = now;
        mem.notifications.unshift({
          id: mem.nextIds.notification++,
          userId: rel.senderUserId,
          type: action === "accept" ? "interest_accepted" : "interest_declined",
          title: action === "accept" ? "Interest Accepted!" : "Interest Declined",
          message:
            action === "accept"
              ? `${user.name} accepted your interest. You can now message each other.`
              : `${user.name} declined the interest request.`,
          linkHref:
            action === "accept"
              ? "/coupled/messages"
              : "/coupled/dashboard?tab=interests",
          isRead: false,
          createdAt: now,
        });
      } else if (action === "toggle_share_contact") {
        const isSender = rel.senderUserId === user.id;
        if (isSender) {
          rel.senderSharesContact =
            typeof shareValue === "boolean" ? shareValue : !rel.senderSharesContact;
        } else {
          rel.receiverSharesContact =
            typeof shareValue === "boolean"
              ? shareValue
              : !rel.receiverSharesContact;
        }
        rel.updatedAt = now;
      }
      const enriched = enrichInterests([rel], mem.profiles, user)[0];
      return { interest: enriched };
    }
  );
}

// ---------- SHORTLISTS, BLOCKS, REPORTS ----------

export async function listShortlistedProfiles(
  user: SessionUser
): Promise<MatrimonyProfile[]> {
  return tryDb(
    async () => {
      const items = await db
        .select()
        .from(schema.MATRIMONY_SHORTLISTS)
        .where(eq(schema.MATRIMONY_SHORTLISTS.userId, user.id));
      const ids = new Set(items.map((s) => s.profileId));
      const all = await listPublicProfiles({}, user);
      return all.filter((p) => ids.has(p.id));
    },
    async () => {
      const mem = getMemStore();
      const ids = new Set(
        mem.shortlists.filter((s) => s.userId === user.id).map((s) => s.profileId)
      );
      const all = await listPublicProfiles({}, user);
      return all.filter((p) => ids.has(p.id));
    }
  );
}

export async function toggleShortlist(
  user: SessionUser,
  profileId: number
): Promise<{ shortlisted: boolean }> {
  return tryDb(
    async () => {
      const existing = await db
        .select()
        .from(schema.MATRIMONY_SHORTLISTS)
        .where(
          and(
            eq(schema.MATRIMONY_SHORTLISTS.userId, user.id),
            eq(schema.MATRIMONY_SHORTLISTS.profileId, profileId)
          )
        )
        .limit(1);
      if (existing[0]) {
        await db
          .delete(schema.MATRIMONY_SHORTLISTS)
          .where(eq(schema.MATRIMONY_SHORTLISTS.id, existing[0].id));
        return { shortlisted: false };
      } else {
        await db
          .insert(schema.MATRIMONY_SHORTLISTS)
          .values({ userId: user.id, profileId });
        return { shortlisted: true };
      }
    },
    () => {
      const mem = getMemStore();
      const idx = mem.shortlists.findIndex(
        (s) => s.userId === user.id && s.profileId === profileId
      );
      if (idx >= 0) {
        mem.shortlists.splice(idx, 1);
        return { shortlisted: false };
      }
      mem.shortlists.push({
        id: mem.nextIds.shortlist++,
        userId: user.id,
        profileId,
      });
      return { shortlisted: true };
    }
  );
}

export async function toggleBlockProfile(
  user: SessionUser,
  profileId: number,
  reason?: string
): Promise<{ blocked: boolean }> {
  return tryDb(
    async () => {
      const existing = await db
        .select()
        .from(schema.MATRIMONY_BLOCKS)
        .where(
          and(
            eq(schema.MATRIMONY_BLOCKS.blockerUserId, user.id),
            eq(schema.MATRIMONY_BLOCKS.blockedProfileId, profileId)
          )
        )
        .limit(1);
      if (existing[0]) {
        await db
          .delete(schema.MATRIMONY_BLOCKS)
          .where(eq(schema.MATRIMONY_BLOCKS.id, existing[0].id));
        return { blocked: false };
      }
      await db.insert(schema.MATRIMONY_BLOCKS).values({
        blockerUserId: user.id,
        blockedProfileId: profileId,
        reason: reason || "User blocked",
      });
      return { blocked: true };
    },
    () => {
      const mem = getMemStore();
      const idx = mem.blocks.findIndex(
        (b) => b.blockerUserId === user.id && b.blockedProfileId === profileId
      );
      if (idx >= 0) {
        mem.blocks.splice(idx, 1);
        return { blocked: false };
      }
      mem.blocks.push({
        id: mem.nextIds.block++,
        blockerUserId: user.id,
        blockedProfileId: profileId,
        reason,
      });
      return { blocked: true };
    }
  );
}

export async function createProfileReport(
  user: SessionUser,
  reportedProfileId: number,
  reason: string,
  details: string
): Promise<MatrimonyReport> {
  return tryDb(
    async () => {
      const [res] = await db.insert(schema.MATRIMONY_REPORTS).values({
        reporterUserId: user.id,
        reportedProfileId,
        reason,
        details,
        status: "open",
      });
      const prof = await db
        .select()
        .from(schema.MATRIMONY_PROFILES)
        .where(eq(schema.MATRIMONY_PROFILES.id, reportedProfileId))
        .limit(1);
      return {
        id: Number(res.insertId),
        reporterUserId: user.id,
        reporterName: user.name,
        reportedProfileId,
        reportedProfileName: prof[0]?.fullName || `Profile #${reportedProfileId}`,
        reason,
        details,
        status: "open",
        adminNotes: null,
        createdAt: new Date().toISOString(),
      };
    },
    () => {
      const mem = getMemStore();
      const prof = mem.profiles.find((p) => p.id === reportedProfileId);
      const report: MatrimonyReport = {
        id: mem.nextIds.report++,
        reporterUserId: user.id,
        reporterName: user.name,
        reportedProfileId,
        reportedProfileName: prof?.fullName || `Profile #${reportedProfileId}`,
        reason,
        details,
        status: "open",
        adminNotes: null,
        createdAt: new Date().toISOString(),
      };
      mem.reports.unshift(report);
      return report;
    }
  );
}

// ---------- MESSAGES & NOTIFICATIONS ----------

export async function getMessagesForInterest(
  user: SessionUser,
  interestId: number
): Promise<MatrimonyMessage[]> {
  return tryDb(
    async () => {
      const rel = await db
        .select()
        .from(schema.MATRIMONY_INTERESTS)
        .where(eq(schema.MATRIMONY_INTERESTS.id, interestId))
        .limit(1);
      if (
        !rel[0] ||
        rel[0].status !== "accepted" ||
        (rel[0].senderUserId !== user.id && rel[0].receiverUserId !== user.id)
      ) {
        return [];
      }
      const rows = await db
        .select()
        .from(schema.MATRIMONY_MESSAGES)
        .where(eq(schema.MATRIMONY_MESSAGES.interestId, interestId))
        .orderBy(schema.MATRIMONY_MESSAGES.createdAt);
      return rows.map((m) => ({
        id: m.id,
        interestId: m.interestId,
        senderUserId: m.senderUserId,
        receiverUserId: m.receiverUserId,
        body: m.body,
        isRead: m.isRead,
        createdAt: m.createdAt.toISOString(),
      }));
    },
    () => {
      const mem = getMemStore();
      const rel = mem.interests.find((i) => i.id === interestId);
      if (
        !rel ||
        rel.status !== "accepted" ||
        (rel.senderUserId !== user.id && rel.receiverUserId !== user.id)
      ) {
        return [];
      }
      return mem.messages
        .filter((m) => m.interestId === interestId)
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    }
  );
}

export async function sendMessageOnConnection(
  user: SessionUser,
  interestId: number,
  body: string
): Promise<{ message?: MatrimonyMessage; error?: string }> {
  const cleanBody = body.trim();
  if (!cleanBody) return { error: "Message cannot be empty." };

  return tryDb(
    async () => {
      const relRows = await db
        .select()
        .from(schema.MATRIMONY_INTERESTS)
        .where(eq(schema.MATRIMONY_INTERESTS.id, interestId))
        .limit(1);
      const rel = relRows[0];
      if (
        !rel ||
        rel.status !== "accepted" ||
        (rel.senderUserId !== user.id && rel.receiverUserId !== user.id)
      ) {
        return { error: "You can only message accepted connections." };
      }
      const receiverUserId =
        rel.senderUserId === user.id ? rel.receiverUserId : rel.senderUserId;
      const [res] = await db.insert(schema.MATRIMONY_MESSAGES).values({
        interestId,
        senderUserId: user.id,
        receiverUserId,
        body: cleanBody,
      });
      await db.insert(schema.MATRIMONY_NOTIFICATIONS).values({
        userId: receiverUserId,
        type: "new_message",
        title: `New Message from ${user.name}`,
        message: cleanBody.slice(0, 120),
        linkHref: "/coupled/messages",
      });
      return {
        message: {
          id: Number(res.insertId),
          interestId,
          senderUserId: user.id,
          receiverUserId,
          body: cleanBody,
          isRead: false,
          createdAt: new Date().toISOString(),
        },
      };
    },
    () => {
      const mem = getMemStore();
      const rel = mem.interests.find((i) => i.id === interestId);
      if (
        !rel ||
        rel.status !== "accepted" ||
        (rel.senderUserId !== user.id && rel.receiverUserId !== user.id)
      ) {
        return { error: "You can only message accepted connections." };
      }
      const receiverUserId =
        rel.senderUserId === user.id ? rel.receiverUserId : rel.senderUserId;
      const now = new Date().toISOString();
      const msg: MatrimonyMessage = {
        id: mem.nextIds.message++,
        interestId,
        senderUserId: user.id,
        receiverUserId,
        body: cleanBody,
        isRead: false,
        createdAt: now,
      };
      mem.messages.push(msg);
      mem.notifications.unshift({
        id: mem.nextIds.notification++,
        userId: receiverUserId,
        type: "new_message",
        title: `New Message from ${user.name}`,
        message: cleanBody.slice(0, 120),
        linkHref: "/coupled/messages",
        isRead: false,
        createdAt: now,
      });
      return { message: msg };
    }
  );
}

export async function listUserNotifications(
  userId: number
): Promise<MatrimonyNotification[]> {
  return tryDb(
    async () => {
      const rows = await db
        .select()
        .from(schema.MATRIMONY_NOTIFICATIONS)
        .where(eq(schema.MATRIMONY_NOTIFICATIONS.userId, userId))
        .orderBy(desc(schema.MATRIMONY_NOTIFICATIONS.createdAt));
      return rows.map((n) => ({
        id: n.id,
        userId: n.userId,
        type: n.type,
        title: n.title,
        message: n.message,
        linkHref: n.linkHref,
        isRead: n.isRead,
        createdAt: n.createdAt.toISOString(),
      }));
    },
    () => {
      const mem = getMemStore();
      return mem.notifications.filter((n) => n.userId === userId);
    }
  );
}

export async function markNotificationsRead(
  userId: number,
  notificationId?: number
): Promise<void> {
  return tryDb(
    async () => {
      if (notificationId) {
        await db
          .update(schema.MATRIMONY_NOTIFICATIONS)
          .set({ isRead: true })
          .where(
            and(
              eq(schema.MATRIMONY_NOTIFICATIONS.id, notificationId),
              eq(schema.MATRIMONY_NOTIFICATIONS.userId, userId)
            )
          );
      } else {
        await db
          .update(schema.MATRIMONY_NOTIFICATIONS)
          .set({ isRead: true })
          .where(eq(schema.MATRIMONY_NOTIFICATIONS.userId, userId));
      }
    },
    () => {
      const mem = getMemStore();
      for (const n of mem.notifications) {
        if (n.userId === userId && (!notificationId || n.id === notificationId)) {
          n.isRead = true;
        }
      }
    }
  );
}

// ---------- MEDIA ASSETS ----------

export async function recordMediaAsset(
  filePath: string,
  fullUrl: string,
  uploadedBy: number | null,
  category = "matrimony"
): Promise<void> {
  return tryDb(
    async () => {
      await db.insert(schema.MEDIA_ASSETS).values({
        filePath,
        fullUrl,
        uploadedBy,
        category,
      });
    },
    () => {
      const mem = getMemStore();
      mem.mediaAssets.push({
        id: mem.nextIds.media++,
        filePath,
        fullUrl,
        uploadedBy,
        category,
      });
    }
  );
}

// ---------- ADMIN ACTIONS ----------

export async function getAdminOverview(): Promise<{
  profiles: MatrimonyProfile[];
  reports: MatrimonyReport[];
  denominations: DenominationItem[];
  parishes: ParishItem[];
}> {
  const meta = await getMetaOptions();
  return tryDb(
    async () => {
      const profiles = (
        await db
          .select()
          .from(schema.MATRIMONY_PROFILES)
          .orderBy(desc(schema.MATRIMONY_PROFILES.updatedAt))
      ).map(mapDbProfile);
      const reports = await db
        .select()
        .from(schema.MATRIMONY_REPORTS)
        .orderBy(desc(schema.MATRIMONY_REPORTS.createdAt));
      return {
        profiles,
        reports: reports.map((r) => ({
          id: r.id,
          reporterUserId: r.reporterUserId,
          reporterName: `User #${r.reporterUserId}`,
          reportedProfileId: r.reportedProfileId,
          reportedProfileName:
            profiles.find((p) => p.id === r.reportedProfileId)?.fullName ||
            `Profile #${r.reportedProfileId}`,
          reason: r.reason,
          details: r.details,
          status: r.status,
          adminNotes: r.adminNotes,
          createdAt: r.createdAt.toISOString(),
        })),
        denominations: meta.denominations,
        parishes: meta.parishes,
      };
    },
    () => {
      const mem = getMemStore();
      return {
        profiles: [...mem.profiles],
        reports: [...mem.reports],
        denominations: [...mem.denominations],
        parishes: [...mem.parishes],
      };
    }
  );
}

export async function adminModerateProfile(
  profileId: number,
  action: "approve" | "reject" | "suspend" | "remove",
  reason?: string
): Promise<boolean> {
  return tryDb(
    async () => {
      const target = await db
        .select()
        .from(schema.MATRIMONY_PROFILES)
        .where(eq(schema.MATRIMONY_PROFILES.id, profileId))
        .limit(1);
      if (!target[0]) return false;

      if (action === "remove") {
        await db
          .delete(schema.MATRIMONY_PROFILES)
          .where(eq(schema.MATRIMONY_PROFILES.id, profileId));
        return true;
      }

      const nextStatus: VerificationStatusType =
        action === "approve"
          ? "approved"
          : action === "reject"
            ? "rejected"
            : "suspended";

      await db
        .update(schema.MATRIMONY_PROFILES)
        .set({
          verificationStatus: nextStatus,
          rejectionReason: action === "approve" ? null : reason || "Admin moderation",
        })
        .where(eq(schema.MATRIMONY_PROFILES.id, profileId));

      await db.insert(schema.MATRIMONY_NOTIFICATIONS).values({
        userId: target[0].userId,
        type: action === "approve" ? "profile_approved" : "profile_rejected",
        title:
          action === "approve"
            ? "Matrimony Profile Approved!"
            : action === "reject"
              ? "Profile Verification Update"
              : "Profile Suspended",
        message:
          action === "approve"
            ? "Your profile is now live on Qoupled Matrimony."
            : reason || "Please review your profile details and resubmit.",
        linkHref: "/coupled/dashboard",
      });
      return true;
    },
    () => {
      const mem = getMemStore();
      const idx = mem.profiles.findIndex((p) => p.id === profileId);
      if (idx < 0) return false;
      const target = mem.profiles[idx];
      if (action === "remove") {
        mem.profiles.splice(idx, 1);
        return true;
      }
      const nextStatus: VerificationStatusType =
        action === "approve"
          ? "approved"
          : action === "reject"
            ? "rejected"
            : "suspended";
      target.verificationStatus = nextStatus;
      target.rejectionReason =
        action === "approve" ? null : reason || "Admin moderation";
      target.updatedAt = new Date().toISOString();
      mem.notifications.unshift({
        id: mem.nextIds.notification++,
        userId: target.userId,
        type: action === "approve" ? "profile_approved" : "profile_rejected",
        title:
          action === "approve"
            ? "Matrimony Profile Approved!"
            : action === "reject"
              ? "Profile Verification Update"
              : "Profile Suspended",
        message:
          action === "approve"
            ? "Your profile is now live on Qoupled Matrimony."
            : reason || "Please review your profile details and resubmit.",
        linkHref: "/coupled/dashboard",
        isRead: false,
        createdAt: new Date().toISOString(),
      });
      return true;
    }
  );
}

export async function adminResolveReport(
  reportId: number,
  status: "reviewed" | "dismissed" | "action_taken",
  adminNotes?: string
): Promise<boolean> {
  return tryDb(
    async () => {
      await db
        .update(schema.MATRIMONY_REPORTS)
        .set({ status, adminNotes: adminNotes || null })
        .where(eq(schema.MATRIMONY_REPORTS.id, reportId));
      return true;
    },
    () => {
      const mem = getMemStore();
      const rep = mem.reports.find((r) => r.id === reportId);
      if (!rep) return false;
      rep.status = status;
      rep.adminNotes = adminNotes || null;
      return true;
    }
  );
}

export async function adminAddDenomination(
  name: string,
  description: string
): Promise<DenominationItem> {
  return tryDb(
    async () => {
      const [res] = await db.insert(schema.CHURCH_DENOMINATIONS).values({
        name,
        description,
        isActive: true,
      });
      return { id: Number(res.insertId), name, description, isActive: true };
    },
    () => {
      const mem = getMemStore();
      const item: DenominationItem = {
        id: mem.nextIds.denomination++,
        name,
        description,
        isActive: true,
      };
      mem.denominations.push(item);
      return item;
    }
  );
}

export async function adminDeleteDenomination(id: number): Promise<void> {
  return tryDb(
    async () => {
      await db
        .delete(schema.CHURCH_DENOMINATIONS)
        .where(eq(schema.CHURCH_DENOMINATIONS.id, id));
    },
    () => {
      const mem = getMemStore();
      mem.denominations = mem.denominations.filter((d) => d.id !== id);
    }
  );
}

export async function adminAddParish(input: {
  denominationId: number;
  name: string;
  city: string;
  state: string;
  country: string;
}): Promise<ParishItem> {
  return tryDb(
    async () => {
      const [res] = await db.insert(schema.CHURCH_PARISHES).values({
        denominationId: input.denominationId || null,
        name: input.name,
        city: input.city,
        state: input.state,
        country: input.country || "India",
        isActive: true,
      });
      return { ...input, id: Number(res.insertId), isActive: true };
    },
    () => {
      const mem = getMemStore();
      const item: ParishItem = {
        ...input,
        id: mem.nextIds.parish++,
        isActive: true,
      };
      mem.parishes.push(item);
      return item;
    }
  );
}

export async function adminDeleteParish(id: number): Promise<void> {
  return tryDb(
    async () => {
      await db.delete(schema.CHURCH_PARISHES).where(eq(schema.CHURCH_PARISHES.id, id));
    },
    () => {
      const mem = getMemStore();
      mem.parishes = mem.parishes.filter((p) => p.id !== id);
    }
  );
}
