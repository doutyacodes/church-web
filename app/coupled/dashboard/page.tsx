"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Bell,
  Bookmark,
  Camera,
  Check,
  CheckCircle2,
  EyeOff,
  Heart,
  HeartHandshake,
  Inbox,
  Loader2,
  Lock,
  MessageCircle,
  Send,
  ShieldAlert,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import { CoupledShell } from "@/components/coupled/CoupledShell";
import { ImageUploaderField } from "@/components/coupled/ImageUploaderField";
import { ProfileCard } from "@/components/coupled/ProfileCard";
import { useAuth } from "@/components/AuthContext";
import {
  type DenominationItem,
  type GenderType,
  type MaritalStatusType,
  type MatrimonyInterest,
  type MatrimonyNotification,
  type MatrimonyProfile,
  type ParishItem,
  type VisibilityStatusType,
} from "@/lib/coupled-types";

type TabId =
  | "profile"
  | "photos"
  | "interests"
  | "shortlisted"
  | "notifications"
  | "privacy";

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading: authLoading, refreshAuth } = useAuth();
  const activeTab: TabId = (searchParams.get("tab") as TabId) || "profile";
  const [denominations, setDenominations] = useState<DenominationItem[]>([]);
  const [parishes, setParishes] = useState<ParishItem[]>([]);
  const [ownProfile, setOwnProfile] = useState<MatrimonyProfile | null>(null);
  const [interests, setInterests] = useState<MatrimonyInterest[]>([]);
  const [shortlisted, setShortlisted] = useState<MatrimonyProfile[]>([]);
  const [notifications, setNotifications] = useState<MatrimonyNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  // Editable Profile Form State
  const [fullName, setFullName] = useState("");
  const [gender, setGender] = useState<GenderType>("female");
  const [dateOfBirth, setDateOfBirth] = useState("1997-06-15");
  const [heightCm, setHeightCm] = useState("166");
  const [maritalStatus, setMaritalStatus] =
    useState<MaritalStatusType>("never_married");
  const [city, setCity] = useState("Kochi");
  const [stateVal, setStateVal] = useState("Kerala");
  const [country, setCountry] = useState("India");
  const [religion, setReligion] = useState("Christian");
  const [denominationName, setDenominationName] = useState(
    "Church of South India (CSI)"
  );
  const [churchParishName, setChurchParishName] = useState("");
  const [education, setEducation] = useState("");
  const [occupation, setOccupation] = useState("");
  const [employer, setEmployer] = useState("");
  const [incomeRange, setIncomeRange] = useState("");
  const [familyDetails, setFamilyDetails] = useState("");
  const [aboutMyself, setAboutMyself] = useState("");
  const [prefAgeMin, setPrefAgeMin] = useState("24");
  const [prefAgeMax, setPrefAgeMax] = useState("33");
  const [prefLocation, setPrefLocation] = useState("Any");
  const [prefNotes, setPrefNotes] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [profilePhoto, setProfilePhoto] = useState("/images/coupled/profile-2.jpg");
  const [extraPhoto1, setExtraPhoto1] = useState("");
  const [extraPhoto2, setExtraPhoto2] = useState("");

  const loadDashboard = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [metaRes, mineRes, intRes, shortRes, notifRes] = await Promise.all([
        fetch("/api/coupled/meta", { cache: "no-store" }),
        fetch("/api/coupled/profiles?mine=1", { cache: "no-store" }),
        fetch("/api/coupled/interests", { cache: "no-store" }),
        fetch("/api/coupled/shortlist", { cache: "no-store" }),
        fetch("/api/coupled/notifications", { cache: "no-store" }),
      ]);

      if (metaRes.ok) {
        const m = await metaRes.json();
        setDenominations(m.denominations || []);
        setParishes(m.parishes || []);
      }

      if (mineRes.ok) {
        const mineJson = await mineRes.json();
        const p: MatrimonyProfile | null = mineJson.profile || null;
        setOwnProfile(p);
        if (p) {
          setFullName(p.fullName);
          setGender(p.gender);
          setDateOfBirth(p.dateOfBirth);
          setHeightCm(String(p.heightCm));
          setMaritalStatus(p.maritalStatus);
          setCity(p.city);
          setStateVal(p.state);
          setCountry(p.country);
          setReligion(p.religion);
          setDenominationName(p.denominationName);
          setChurchParishName(p.churchParishName);
          setEducation(p.education);
          setOccupation(p.occupation);
          setEmployer(p.employer || "");
          setIncomeRange(p.incomeRange || "");
          setFamilyDetails(p.familyDetails);
          setAboutMyself(p.aboutMyself);
          setPrefAgeMin(String(p.partnerPreferences?.ageMin || 24));
          setPrefAgeMax(String(p.partnerPreferences?.ageMax || 33));
          setPrefLocation(p.partnerPreferences?.location || "");
          setPrefNotes(p.partnerPreferences?.notes || "");
          setContactPhone(p.contactPhone || "");
          setContactEmail(p.contactEmail || user.email);
          setWhatsappNumber(p.whatsappNumber || "");
          setProfilePhoto(p.profilePhoto || "/images/coupled/profile-2.jpg");
          const extras = (p.additionalPhotos || []).filter(
            (u) => u && u !== p.profilePhoto
          );
          setExtraPhoto1(extras[0] || "");
          setExtraPhoto2(extras[1] || "");
        } else {
          setFullName(user.name);
          setContactEmail(user.email);
        }
      }

      if (intRes.ok) {
        const intJson = await intRes.json();
        setInterests(intJson.interests || []);
      }

      if (shortRes.ok) {
        const shortJson = await shortRes.json();
        setShortlisted(shortJson.profiles || []);
      }

      if (notifRes.ok) {
        const notifJson = await notifRes.json();
        setNotifications(notifJson.notifications || []);
      }
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (authLoading) return;
    const t = setTimeout(() => {
      void loadDashboard();
    }, 0);
    return () => clearTimeout(t);
  }, [authLoading, loadDashboard]);

  async function saveProfile(submitForVerification = false) {
    setSaving(true);
    setToast(null);
    try {
      const additionalPhotos = [profilePhoto, extraPhoto1, extraPhoto2].filter(
        Boolean
      );
      const res = await fetch("/api/coupled/profiles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          gender,
          dateOfBirth,
          heightCm: Number(heightCm) || 170,
          maritalStatus,
          city,
          state: stateVal,
          country,
          religion,
          denominationName,
          churchParishName,
          education,
          occupation,
          employer,
          incomeRange,
          familyDetails,
          aboutMyself,
          profilePhoto: profilePhoto || "/images/coupled/profile-1.jpg",
          additionalPhotos,
          partnerPreferences: {
            ageMin: Number(prefAgeMin) || 23,
            ageMax: Number(prefAgeMax) || 34,
            location: prefLocation,
            notes: prefNotes,
            denominations: [denominationName],
          },
          contactPhone,
          contactEmail,
          whatsappNumber,
          submitForVerification,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setToast({ type: "err", text: json.error || "Unable to save profile." });
      } else {
        setOwnProfile(json.profile);
        setToast({
          type: "ok",
          text: submitForVerification
            ? "Profile saved and submitted for admin verification!"
            : "Matrimony profile updated successfully.",
        });
        await refreshAuth();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleInterestAction(
    interestId: number,
    action: "accept" | "decline" | "toggle_share_contact"
  ) {
    const res = await fetch(`/api/coupled/interests/${interestId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    if (res.ok) {
      await Promise.all([loadDashboard(), refreshAuth()]);
      setToast({
        type: "ok",
        text:
          action === "accept"
            ? "Interest accepted! You are now connected for messaging."
            : action === "decline"
              ? "Interest declined."
              : "Contact sharing preference updated.",
      });
    }
  }

  async function handleVisibilityChange(nextStatus: VisibilityStatusType) {
    if (!ownProfile) return;
    const res = await fetch(`/api/coupled/profiles/${ownProfile.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visibilityStatus: nextStatus }),
    });
    if (res.ok) {
      const json = await res.json();
      setOwnProfile(json.profile);
      setToast({
        type: "ok",
        text: `Profile visibility updated to "${nextStatus}".`,
      });
    }
  }

  async function handleMarkNotificationsRead(notificationId?: number) {
    const res = await fetch("/api/coupled/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notificationId }),
    });
    if (res.ok) {
      const json = await res.json();
      setNotifications(json.notifications || []);
      await refreshAuth();
    }
  }

  async function handleRemoveShortlist(profile: MatrimonyProfile) {
    await fetch("/api/coupled/shortlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profileId: profile.id }),
    });
    await loadDashboard();
  }

  if (!authLoading && !user) {
    return (
      <div className="lc-container py-16">
        <div className="max-w-lg mx-auto bg-white rounded-2xl border border-[#ececec] p-8 text-center shadow-sm">
          <HeartHandshake className="w-12 h-12 text-[#b91c1c] mx-auto mb-3" />
          <h1 className="text-[26px] font-black text-[#191a18]">
            Sign in to access your Qoupled Dashboard
          </h1>
          <p className="text-[15px] text-[#666667] mt-2 mb-6">
            Create or edit your matrimony profile, upload cropped photos, respond to interests, and manage privacy settings.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/login?redirect=/coupled/dashboard"
              className="px-6 py-3 rounded-full bg-[#b91c1c] text-white text-[14px] font-bold"
            >
              Sign In
            </Link>
            <Link
              href="/register?redirect=/coupled/dashboard"
              className="px-6 py-3 rounded-full border border-[#404041] text-[#191a18] text-[14px] font-bold"
            >
              Register Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const receivedInterests = interests.filter((i) => i.direction === "received");
  const sentInterests = interests.filter((i) => i.direction === "sent");
  const acceptedConnections = interests.filter((i) => i.status === "accepted");
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const tabs: Array<{
    id: TabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }> = [
    { id: "profile", label: "Profile & Prefs", icon: UserCheck },
    { id: "photos", label: "Manage Photos", icon: Camera },
    {
      id: "interests",
      label: "Interests & Connections",
      icon: Heart,
      badge: receivedInterests.filter((i) => i.status === "pending").length,
    },
    {
      id: "shortlisted",
      label: "Shortlisted",
      icon: Bookmark,
      badge: shortlisted.length,
    },
    {
      id: "notifications",
      label: "Notifications",
      icon: Bell,
      badge: unreadCount,
    },
    { id: "privacy", label: "Privacy & Status", icon: Lock },
  ];

  return (
    <div className="lc-container py-8 space-y-6">
      {/* Top Status Banner */}
      <div className="bg-white rounded-2xl border border-[#ececec] p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-wider text-[#b91c1c]">
            Matrimony Member Dashboard
          </p>
          <h1 className="text-[28px] sm:text-[32px] font-black text-[#191a18]">
            Welcome, {user?.name}
          </h1>
          <div className="flex flex-wrap items-center gap-2 mt-2">
            {ownProfile ? (
              <>
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[12px] font-bold capitalize ${
                    ownProfile.verificationStatus === "approved"
                      ? "bg-[#ecfdf5] text-[#065f46]"
                      : ownProfile.verificationStatus === "pending"
                        ? "bg-[#fffbeb] text-[#92400e]"
                        : "bg-[#fef2f2] text-[#b91c1c]"
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verification: {ownProfile.verificationStatus}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#f6f6f6] text-[#404041] text-[12px] font-bold capitalize">
                  Visibility: {ownProfile.visibilityStatus}
                </span>
                <Link
                  href={`/coupled/profile/${ownProfile.id}`}
                  className="text-[13px] font-bold text-[#009ecc] hover:underline ml-1"
                >
                  Preview Public Profile &rarr;
                </Link>
              </>
            ) : (
              <span className="text-[14px] text-[#777779]">
                Complete your matrimony profile below to submit for church verification.
              </span>
            )}
          </div>
          {ownProfile?.rejectionReason && (
            <p className="mt-2 text-[13px] text-[#b91c1c] font-medium">
              Moderator note: {ownProfile.rejectionReason}
            </p>
          )}
        </div>

        <Link
          href="/coupled/messages"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#191a18] text-white text-[13px] font-bold shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          Open Messages ({acceptedConnections.length})
        </Link>
      </div>

      {toast && (
        <div
          role="status"
          className={`p-4 rounded-xl border text-[14px] font-semibold flex items-center justify-between ${
            toast.type === "ok"
              ? "bg-[#ecfdf5] border-[#a7f3d0] text-[#065f46]"
              : "bg-[#fef2f2] border-[#fecaca] text-[#b91c1c]"
          }`}
        >
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-xs underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Dashboard Tab Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                router.replace(`/coupled/dashboard?tab=${tab.id}`, {
                  scroll: false,
                })
              }
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13.5px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#b91c1c] text-white shadow-sm"
                  : "bg-white border border-[#e5e5e5] text-[#404041] hover:border-[#b91c1c]"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.badge && tab.badge > 0 ? (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive ? "bg-white text-[#b91c1c]" : "bg-[#b91c1c] text-white"
                  }`}
                >
                  {tab.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="h-96 bg-white rounded-2xl border border-[#ececec] animate-pulse" />
      ) : (
        <>
          {/* TAB 1: PROFILE & PREFERENCES */}
          {activeTab === "profile" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void saveProfile(true);
              }}
              className="bg-white rounded-2xl border border-[#ececec] p-6 sm:p-8 shadow-sm space-y-8"
            >
              <div>
                <h2 className="text-[20px] font-extrabold text-[#191a18] mb-1">
                  Personal &amp; Church Information
                </h2>
                <p className="text-[14px] text-[#666667]">
                  Accurate details help families connect meaningfully and speed up admin verification.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-name" className="text-[13px] font-bold text-[#191a18]">
                    Full Name *
                  </label>
                  <input
                    id="p-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-gender" className="text-[13px] font-bold text-[#191a18]">
                    Gender *
                  </label>
                  <select
                    id="p-gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value as GenderType)}
                    className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px] bg-white"
                  >
                    <option value="female">Female (Bride)</option>
                    <option value="male">Male (Groom)</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-dob" className="text-[13px] font-bold text-[#191a18]">
                    Date of Birth *
                  </label>
                  <input
                    id="p-dob"
                    type="date"
                    required
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-height" className="text-[13px] font-bold text-[#191a18]">
                    Height (cm) *
                  </label>
                  <input
                    id="p-height"
                    type="text"
                    inputMode="numeric"
                    required
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-marital" className="text-[13px] font-bold text-[#191a18]">
                    Marital Status *
                  </label>
                  <select
                    id="p-marital"
                    value={maritalStatus}
                    onChange={(e) =>
                      setMaritalStatus(e.target.value as MaritalStatusType)
                    }
                    className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px] bg-white"
                  >
                    <option value="never_married">Never Married</option>
                    <option value="divorced">Divorced</option>
                    <option value="widowed">Widowed</option>
                    <option value="annulled">Annulled</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-religion" className="text-[13px] font-bold text-[#191a18]">
                    Religion *
                  </label>
                  <input
                    id="p-religion"
                    type="text"
                    required
                    value={religion}
                    onChange={(e) => setReligion(e.target.value)}
                    className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-denom" className="text-[13px] font-bold text-[#191a18]">
                    Denomination *
                  </label>
                  <select
                    id="p-denom"
                    value={denominationName}
                    onChange={(e) => setDenominationName(e.target.value)}
                    className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px] bg-white"
                  >
                    {denominations.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label htmlFor="p-parish" className="text-[13px] font-bold text-[#191a18]">
                    Church / Parish Name *
                  </label>
                  <input
                    id="p-parish"
                    type="text"
                    list="dash-parishes"
                    required
                    value={churchParishName}
                    onChange={(e) => setChurchParishName(e.target.value)}
                    placeholder="Select or enter your local church/parish"
                    className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                  />
                  <datalist id="dash-parishes">
                    {parishes.map((p) => (
                      <option key={p.id} value={p.name} />
                    ))}
                  </datalist>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-city" className="text-[13px] font-bold text-[#191a18]">
                    City *
                  </label>
                  <input
                    id="p-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-state" className="text-[13px] font-bold text-[#191a18]">
                    State / Province
                  </label>
                  <input
                    id="p-state"
                    type="text"
                    value={stateVal}
                    onChange={(e) => setStateVal(e.target.value)}
                    className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-country" className="text-[13px] font-bold text-[#191a18]">
                    Country
                  </label>
                  <input
                    id="p-country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                  />
                </div>
              </div>

              {/* Education & Career */}
              <div className="pt-6 border-t border-[#f0f0f0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label htmlFor="p-edu" className="text-[13px] font-bold text-[#191a18]">
                    Education *
                  </label>
                  <input
                    id="p-edu"
                    type="text"
                    required
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    placeholder="e.g., M.Tech, MBA, MBBS"
                    className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-occ" className="text-[13px] font-bold text-[#191a18]">
                    Occupation *
                  </label>
                  <input
                    id="p-occ"
                    type="text"
                    required
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-emp" className="text-[13px] font-bold text-[#191a18]">
                    Employer / Ministry
                  </label>
                  <input
                    id="p-emp"
                    type="text"
                    value={employer}
                    onChange={(e) => setEmployer(e.target.value)}
                    className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                  />
                </div>
              </div>

              {/* Family & Bio */}
              <div className="pt-6 border-t border-[#f0f0f0] grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-about" className="text-[13px] font-bold text-[#191a18]">
                    About Myself *
                  </label>
                  <textarea
                    id="p-about"
                    rows={4}
                    required
                    value={aboutMyself}
                    onChange={(e) => setAboutMyself(e.target.value)}
                    className="p-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-family" className="text-[13px] font-bold text-[#191a18]">
                    Family Details *
                  </label>
                  <textarea
                    id="p-family"
                    rows={4}
                    required
                    value={familyDetails}
                    onChange={(e) => setFamilyDetails(e.target.value)}
                    className="p-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                  />
                </div>
              </div>

              {/* Partner Preferences */}
              <div className="pt-6 border-t border-[#f0f0f0] space-y-4">
                <h3 className="text-[18px] font-bold text-[#191a18]">
                  Partner Preferences
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="pref-amin" className="text-[13px] font-bold text-[#191a18]">
                      Preferred Min Age
                    </label>
                    <input
                      id="pref-amin"
                      type="text"
                      inputMode="numeric"
                      value={prefAgeMin}
                      onChange={(e) => setPrefAgeMin(e.target.value)}
                      className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="pref-amax" className="text-[13px] font-bold text-[#191a18]">
                      Preferred Max Age
                    </label>
                    <input
                      id="pref-amax"
                      type="text"
                      inputMode="numeric"
                      value={prefAgeMax}
                      onChange={(e) => setPrefAgeMax(e.target.value)}
                      className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="pref-loc" className="text-[13px] font-bold text-[#191a18]">
                      Preferred Location
                    </label>
                    <input
                      id="pref-loc"
                      type="text"
                      value={prefLocation}
                      onChange={(e) => setPrefLocation(e.target.value)}
                      className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="pref-notes" className="text-[13px] font-bold text-[#191a18]">
                    Expectations &amp; Partner Notes
                  </label>
                  <textarea
                    id="pref-notes"
                    rows={2}
                    value={prefNotes}
                    onChange={(e) => setPrefNotes(e.target.value)}
                    className="p-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                  />
                </div>
              </div>

              {/* Contact Details (Private) */}
              <div className="pt-6 border-t border-[#f0f0f0] space-y-4">
                <div>
                  <h3 className="text-[18px] font-bold text-[#191a18]">
                    Contact Details (Private by Default)
                  </h3>
                  <p className="text-[13px] text-[#777779]">
                    Hidden from public profiles; only shared with accepted connections when you explicitly enable contact sharing.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="c-phone" className="text-[13px] font-bold text-[#191a18]">
                      Phone Number *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="c-email" className="text-[13px] font-bold text-[#191a18]">
                      Contact Email *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="c-wa" className="text-[13px] font-bold text-[#191a18]">
                      WhatsApp Number
                    </label>
                    <input
                      id="c-wa"
                      type="tel"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      className="min-h-[46px] px-3.5 rounded-lg border border-[#c6c6c6] text-[15px]"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-end gap-3 border-t border-[#f0f0f0]">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => saveProfile(false)}
                  className="px-6 py-3 rounded-full border border-[#404041] text-[#191a18] text-[14px] font-bold hover:bg-[#f6f6f6] cursor-pointer"
                >
                  Save Draft Changes
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#b91c1c] hover:bg-[#991b1b] text-white text-[14px] font-bold cursor-pointer"
                >
                  {saving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save & Submit for Admin Verification"
                  )}
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: MANAGE PHOTOS WITH CROPPER */}
          {activeTab === "photos" && (
            <div className="bg-white rounded-2xl border border-[#ececec] p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h2 className="text-[20px] font-extrabold text-[#191a18]">
                  Manage Matrimony Photos (Crop &amp; cPanel Upload)
                </h2>
                <p className="text-[14px] text-[#666667] mt-1">
                  Select a portrait photo to open the 4:5 cropper before uploading directly to cPanel storage.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ImageUploaderField
                  label="Primary Profile Photo"
                  value={profilePhoto}
                  onChange={setProfilePhoto}
                  aspectRatio={4 / 5}
                />
                <ImageUploaderField
                  label="Additional Photo 1"
                  value={extraPhoto1}
                  onChange={setExtraPhoto1}
                  aspectRatio={4 / 5}
                />
                <ImageUploaderField
                  label="Additional Photo 2"
                  value={extraPhoto2}
                  onChange={setExtraPhoto2}
                  aspectRatio={4 / 5}
                />
              </div>

              <div className="pt-4 border-t border-[#f0f0f0] flex justify-end">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => saveProfile(false)}
                  className="px-7 py-3 rounded-full bg-[#b91c1c] hover:bg-[#991b1b] text-white text-[14px] font-bold cursor-pointer"
                >
                  {saving ? "Saving Photos..." : "Save Photo Selection"}
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: INTERESTS & CONNECTIONS */}
          {activeTab === "interests" && (
            <div className="space-y-6">
              {/* Received Interests */}
              <div className="bg-white rounded-2xl border border-[#ececec] p-6 shadow-sm">
                <h2 className="text-[19px] font-extrabold text-[#191a18] mb-4 flex items-center gap-2">
                  <Inbox className="w-5 h-5 text-[#b91c1c]" />
                  Received Interests ({receivedInterests.length})
                </h2>
                {receivedInterests.length === 0 ? (
                  <p className="text-[14px] text-[#777779]">No incoming interests yet.</p>
                ) : (
                  <div className="space-y-4">
                    {receivedInterests.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl border border-[#ececec] bg-[#fafafa] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-4">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={
                              item.otherProfile?.profilePhoto ||
                              "/images/coupled/profile-1.jpg"
                            }
                            alt=""
                            className="w-14 h-14 rounded-xl object-cover shrink-0"
                          />
                          <div>
                            <Link
                              href={`/coupled/profile/${item.otherProfile?.id || item.senderProfileId}`}
                              className="text-[16px] font-bold text-[#191a18] hover:text-[#b91c1c]"
                            >
                              {item.otherProfile?.fullName || "Member"}
                              {item.otherProfile ? `, ${item.otherProfile.age}` : ""}
                            </Link>
                            <p className="text-[13px] text-[#666667]">
                              {item.otherProfile?.denominationName} &bull;{" "}
                              {item.otherProfile?.city}
                            </p>
                            <p className="text-[13.5px] text-[#404041] mt-1.5 italic">
                              &ldquo;{item.message}&rdquo;
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {item.status === "pending" ? (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  handleInterestAction(item.id, "accept")
                                }
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#09c1a1] text-white text-[13px] font-bold cursor-pointer"
                              >
                                <Check className="w-4 h-4" />
                                Accept
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleInterestAction(item.id, "decline")
                                }
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#c6c6c6] text-[#404041] text-[13px] font-bold hover:bg-white cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                                Decline
                              </button>
                            </>
                          ) : (
                            <span
                              className={`px-3 py-1 rounded-full text-[12px] font-bold capitalize ${
                                item.status === "accepted"
                                  ? "bg-[#ecfdf5] text-[#065f46]"
                                  : "bg-[#fef2f2] text-[#b91c1c]"
                              }`}
                            >
                              {item.status}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Accepted Connections */}
              <div className="bg-white rounded-2xl border border-[#ececec] p-6 shadow-sm">
                <h2 className="text-[19px] font-extrabold text-[#191a18] mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#09c1a1]" />
                  Accepted Connections &amp; Contact Sharing ({acceptedConnections.length})
                </h2>
                {acceptedConnections.length === 0 ? (
                  <p className="text-[14px] text-[#777779]">
                    Accept an incoming interest or wait for a match to accept yours to start messaging.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {acceptedConnections.map((conn) => (
                      <div
                        key={conn.id}
                        className="p-4 rounded-xl border border-[#a7f3d0] bg-[#ecfdf5]/40 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={
                              conn.otherProfile?.profilePhoto ||
                              "/images/coupled/profile-1.jpg"
                            }
                            alt=""
                            className="w-14 h-14 rounded-xl object-cover shrink-0"
                          />
                          <div>
                            <Link
                              href={`/coupled/profile/${conn.otherProfile?.id}`}
                              className="text-[16px] font-bold text-[#191a18] hover:text-[#b91c1c]"
                            >
                              {conn.otherProfile?.fullName}
                            </Link>
                            <p className="text-[13px] text-[#404041]">
                              {conn.canViewOtherContact
                                ? `Shared Phone: ${conn.otherProfile?.contactPhone || "N/A"}`
                                : "Other member has not opted in to share phone/email yet"}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleInterestAction(
                                conn.id,
                                "toggle_share_contact"
                              )
                            }
                            className={`px-4 py-2 rounded-full text-[13px] font-bold border cursor-pointer ${
                              conn.mySharesContact
                                ? "bg-[#065f46] text-white border-[#065f46]"
                                : "bg-white text-[#191a18] border-[#c6c6c6]"
                            }`}
                          >
                            {conn.mySharesContact
                              ? "Sharing My Contact"
                              : "Share My Contact"}
                          </button>
                          <Link
                            href="/coupled/messages"
                            className="px-4 py-2 rounded-full bg-[#b91c1c] text-white text-[13px] font-bold"
                          >
                            Message
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Sent Interests */}
              <div className="bg-white rounded-2xl border border-[#ececec] p-6 shadow-sm">
                <h2 className="text-[19px] font-extrabold text-[#191a18] mb-4 flex items-center gap-2">
                  <Send className="w-5 h-5 text-[#009ecc]" />
                  Sent Interests ({sentInterests.length})
                </h2>
                {sentInterests.length === 0 ? (
                  <p className="text-[14px] text-[#777779]">
                    No sent interests yet.{" "}
                    <Link href="/coupled/browse" className="text-[#b91c1c] font-bold underline">
                      Browse profiles
                    </Link>
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {sentInterests.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl border border-[#ececec] flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={
                              item.otherProfile?.profilePhoto ||
                              "/images/coupled/profile-1.jpg"
                            }
                            alt=""
                            className="w-12 h-12 rounded-xl object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <Link
                              href={`/coupled/profile/${item.otherProfile?.id || item.receiverProfileId}`}
                              className="text-[15px] font-bold text-[#191a18] truncate block hover:text-[#b91c1c]"
                            >
                              {item.otherProfile?.fullName || "Member"}
                            </Link>
                            <p className="text-[12px] text-[#777779] truncate">
                              {item.otherProfile?.denominationName}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-[12px] font-bold capitalize shrink-0 ${
                            item.status === "accepted"
                              ? "bg-[#ecfdf5] text-[#065f46]"
                              : item.status === "declined"
                                ? "bg-[#fef2f2] text-[#b91c1c]"
                                : "bg-[#f6f6f6] text-[#404041]"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: SHORTLISTED PROFILES */}
          {activeTab === "shortlisted" && (
            <div className="bg-white rounded-2xl border border-[#ececec] p-6 shadow-sm">
              <h2 className="text-[20px] font-extrabold text-[#191a18] mb-5">
                Shortlisted Profiles ({shortlisted.length})
              </h2>
              {shortlisted.length === 0 ? (
                <p className="text-[14px] text-[#777779]">
                  You haven&apos;t shortlisted any profiles yet.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {shortlisted.map((p) => (
                    <ProfileCard
                      key={p.id}
                      profile={p}
                      onToggleShortlist={handleRemoveShortlist}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <div className="bg-white rounded-2xl border border-[#ececec] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-[20px] font-extrabold text-[#191a18]">
                  Activity Notifications
                </h2>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={() => handleMarkNotificationsRead()}
                    className="px-4 py-2 rounded-full border border-[#c6c6c6] text-[13px] font-bold hover:bg-[#f6f6f6] cursor-pointer"
                  >
                    Mark All Read
                  </button>
                )}
              </div>

              {notifications.length === 0 ? (
                <p className="text-[14px] text-[#777779]">No notifications yet.</p>
              ) : (
                <ul className="space-y-3">
                  {notifications.map((n) => (
                    <li
                      key={n.id}
                      className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        n.isRead
                          ? "bg-white border-[#ececec]"
                          : "bg-[#fef2f2]/60 border-[#fecaca]"
                      }`}
                    >
                      <div>
                        <p className="text-[15px] font-bold text-[#191a18]">
                          {n.title}
                        </p>
                        <p className="text-[14px] text-[#404041] mt-0.5">
                          {n.message}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {n.linkHref && (
                          <Link
                            href={n.linkHref}
                            className="px-3.5 py-1.5 rounded-full bg-[#191a18] text-white text-[12px] font-bold"
                          >
                            Open
                          </Link>
                        )}
                        {!n.isRead && (
                          <button
                            type="button"
                            onClick={() => handleMarkNotificationsRead(n.id)}
                            className="px-3.5 py-1.5 rounded-full border border-[#c6c6c6] text-[12px] font-semibold cursor-pointer"
                          >
                            Mark read
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* TAB 6: PRIVACY & VISIBILITY (HIDE / DEACTIVATE / MARK AS MARRIED) */}
          {activeTab === "privacy" && (
            <div className="bg-white rounded-2xl border border-[#ececec] p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h2 className="text-[20px] font-extrabold text-[#191a18]">
                  Profile Visibility &amp; Celebration Status
                </h2>
                <p className="text-[14px] text-[#666667] mt-1">
                  Control whether your profile appears in browse listings or celebrate your marriage milestone.
                </p>
              </div>

              {ownProfile ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleVisibilityChange("active")}
                    className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                      ownProfile.visibilityStatus === "active"
                        ? "border-[#09c1a1] bg-[#ecfdf5]/50"
                        : "border-[#e5e5e5] hover:border-[#191a18]"
                    }`}
                  >
                    <p className="text-[16px] font-bold text-[#191a18] flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#09c1a1]" />
                      Active &amp; Listed Publicly
                    </p>
                    <p className="text-[13px] text-[#666667] mt-1">
                      Visible to verified members matching your preferences.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleVisibilityChange("hidden")}
                    className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                      ownProfile.visibilityStatus === "hidden"
                        ? "border-[#b91c1c] bg-[#fef2f2]"
                        : "border-[#e5e5e5] hover:border-[#191a18]"
                    }`}
                  >
                    <p className="text-[16px] font-bold text-[#191a18] flex items-center gap-2">
                      <EyeOff className="w-5 h-5 text-[#777779]" />
                      Hide Matrimony Profile
                    </p>
                    <p className="text-[13px] text-[#666667] mt-1">
                      Temporarily pause public visibility while keeping existing chats active.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleVisibilityChange("deactivated")}
                    className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                      ownProfile.visibilityStatus === "deactivated"
                        ? "border-[#b91c1c] bg-[#fef2f2]"
                        : "border-[#e5e5e5] hover:border-[#191a18]"
                    }`}
                  >
                    <p className="text-[16px] font-bold text-[#191a18] flex items-center gap-2">
                      <ShieldAlert className="w-5 h-5 text-[#b91c1c]" />
                      Deactivate Profile
                    </p>
                    <p className="text-[13px] text-[#666667] mt-1">
                      Step away from matrimony search until you reactivate later.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleVisibilityChange("married")}
                    className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                      ownProfile.visibilityStatus === "married"
                        ? "border-[#b91c1c] bg-[#fef2f2]"
                        : "border-[#e5e5e5] hover:border-[#b91c1c]"
                    }`}
                  >
                    <p className="text-[16px] font-bold text-[#b91c1c] flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      Mark Profile as Married
                    </p>
                    <p className="text-[13px] text-[#666667] mt-1">
                      Found your match through Qoupled or church community? Archive your profile with joy.
                    </p>
                  </button>
                </div>
              ) : (
                <p className="text-[14px] text-[#777779]">
                  Create and save your matrimony profile first to configure visibility controls.
                </p>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function CoupledDashboardPage() {
  return (
    <CoupledShell>
      <Suspense
        fallback={
          <div className="lc-container py-12">
            <div className="h-96 bg-white rounded-2xl border border-[#ececec] animate-pulse" />
          </div>
        }
      >
        <DashboardContent />
      </Suspense>
    </CoupledShell>
  );
}
