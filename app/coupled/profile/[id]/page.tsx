"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Ban,
  Bookmark,
  Briefcase,
  CheckCircle2,
  Church,
  Flag,
  GraduationCap,
  Heart,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import { CoupledShell } from "@/components/coupled/CoupledShell";
import { useAuth } from "@/components/AuthContext";
import { formatMaritalStatus, type MatrimonyProfile } from "@/lib/coupled-types";

function ProfileDetailsContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const profileId = Number(params.id);

  const [profile, setProfile] = useState<MatrimonyProfile | null>(null);
  const [activePhoto, setActivePhoto] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [interestModalOpen, setInterestModalOpen] = useState(false);
  const [interestMsg, setInterestMsg] = useState("");
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState("Inaccurate profile details");
  const [reportDetails, setReportDetails] = useState("");
  const [banner, setBanner] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const loadProfile = useCallback(async () => {
    if (!profileId) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/coupled/profiles/${profileId}`, {
        cache: "no-store",
      });
      if (!res.ok) {
        setProfile(null);
        return;
      }
      const data = await res.json();
      setProfile(data.profile);
      setActivePhoto(
        data.profile?.profilePhoto || "/images/coupled/profile-1.jpg"
      );
    } finally {
      setLoading(false);
    }
  }, [profileId]);

  useEffect(() => {
    const t = setTimeout(() => {
      void loadProfile();
    }, 0);
    return () => clearTimeout(t);
  }, [loadProfile, user?.id]);

  async function submitInterest(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      router.push(`/login?redirect=/coupled/profile/${profileId}`);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/coupled/interests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profileId,
          message:
            interestMsg ||
            `Warm greetings! I would love to express interest in connecting with your family.`,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setBanner({ type: "err", text: json.error || "Failed to send interest." });
      } else {
        setBanner({ type: "ok", text: "Interest sent successfully!" });
        setInterestModalOpen(false);
        await loadProfile();
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleShortlist() {
    if (!user) {
      router.push(`/login?redirect=/coupled/profile/${profileId}`);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/coupled/shortlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId }),
      });
      const json = await res.json();
      if (res.ok) {
        setBanner({
          type: "ok",
          text: json.shortlisted
            ? "Added profile to your shortlist."
            : "Removed profile from your shortlist.",
        });
        await loadProfile();
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleBlock() {
    if (!user) {
      router.push(`/login?redirect=/coupled/profile/${profileId}`);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/coupled/block", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId, reason: "Blocked from profile view" }),
      });
      if (res.ok) {
        router.push("/coupled/browse");
      }
    } finally {
      setBusy(false);
    }
  }

  async function submitReport(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      router.push(`/login?redirect=/coupled/profile/${profileId}`);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/coupled/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profileId,
          reason: reportReason,
          details: reportDetails || reportReason,
        }),
      });
      if (res.ok) {
        setReportModalOpen(false);
        setReportDetails("");
        setBanner({
          type: "ok",
          text: "Thank you. Our church matrimony moderation team will review this report.",
        });
      }
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <CoupledShell>
        <div className="lc-container py-12">
          <div className="h-[520px] rounded-2xl bg-white border border-[#ececec] animate-pulse" />
        </div>
      </CoupledShell>
    );
  }

  if (!profile) {
    return (
      <CoupledShell>
        <div className="lc-container py-16 text-center">
          <h1 className="text-[28px] font-bold text-[#191a18]">
            Profile Not Found
          </h1>
          <p className="text-[15px] text-[#666667] mt-2 mb-6">
            This profile may be hidden, pending verification, or unavailable.
          </p>
          <Link
            href="/coupled/browse"
            className="px-6 py-3 rounded-full bg-[#b91c1c] text-white text-[14px] font-bold"
          >
            Back to Browse Profiles
          </Link>
        </div>
      </CoupledShell>
    );
  }

  const gallery = Array.from(
    new Set([profile.profilePhoto, ...(profile.additionalPhotos || [])].filter(Boolean))
  );
  const isOwn = user?.id === profile.userId;

  return (
    <CoupledShell>
      <div className="lc-container py-8 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/coupled/browse"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#404041] hover:text-[#b91c1c]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Browse Profiles
          </Link>
          {isOwn && (
            <Link
              href="/coupled/dashboard?tab=profile"
              className="px-4 py-2 rounded-full bg-[#191a18] text-white text-[13px] font-bold"
            >
              Edit My Profile
            </Link>
          )}
        </div>

        {banner && (
          <div
            role="status"
            className={`p-4 rounded-xl border text-[14px] font-semibold ${
              banner.type === "ok"
                ? "bg-[#ecfdf5] border-[#a7f3d0] text-[#065f46]"
                : "bg-[#fef2f2] border-[#fecaca] text-[#b91c1c]"
            }`}
          >
            {banner.text}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-8 items-start">
          {/* Left: Gallery & Actions */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-[#ececec] overflow-hidden shadow-sm">
              <div className="aspect-[4/4.6] bg-[#ececec] relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activePhoto || profile.profilePhoto}
                  alt={profile.fullName}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#191a18] text-[12px] font-bold shadow">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#09c1a1]" />
                  {profile.verificationStatus === "approved"
                    ? "Verified Profile"
                    : profile.verificationStatus}
                </span>
              </div>

              {gallery.length > 1 && (
                <div className="p-3 flex items-center gap-2 overflow-x-auto bg-[#fafafa] border-t border-[#ececec]">
                  {gallery.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActivePhoto(imgUrl)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer ${
                        activePhoto === imgUrl
                          ? "border-[#b91c1c]"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {!isOwn && (
              <div className="bg-white rounded-2xl border border-[#ececec] p-5 space-y-3 shadow-sm">
                {profile.interestStatus === "accepted" ? (
                  <Link
                    href="/coupled/messages"
                    className="w-full min-h-[46px] rounded-full bg-[#09c1a1] text-white text-[14px] font-bold flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Message Connected Match
                  </Link>
                ) : profile.interestStatus === "sent_pending" ? (
                  <div className="w-full py-3 rounded-full bg-[#fef2f2] border border-[#fecaca] text-[#b91c1c] text-[14px] font-bold text-center">
                    Interest Sent (Awaiting Response)
                  </div>
                ) : profile.interestStatus === "received_pending" ? (
                  <Link
                    href="/coupled/dashboard?tab=interests"
                    className="w-full min-h-[46px] rounded-full bg-[#191a18] text-white text-[14px] font-bold flex items-center justify-center gap-2"
                  >
                    Respond to Interest Request
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => {
                      if (!user) {
                        router.push(`/login?redirect=/coupled/profile/${profileId}`);
                        return;
                      }
                      setInterestModalOpen(true);
                    }}
                    className="w-full min-h-[46px] rounded-full bg-[#b91c1c] hover:bg-[#991b1b] text-white text-[14px] font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <Heart className="w-4 h-4 fill-current" />
                    Send Interest
                  </button>
                )}

                <button
                  type="button"
                  disabled={busy}
                  onClick={handleShortlist}
                  className={`w-full min-h-[44px] rounded-full border text-[14px] font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                    profile.isShortlisted
                      ? "bg-[#fef2f2] border-[#b91c1c] text-[#b91c1c]"
                      : "border-[#c6c6c6] text-[#191a18] hover:bg-[#f6f6f6]"
                  }`}
                >
                  <Bookmark
                    className={`w-4 h-4 ${profile.isShortlisted ? "fill-current" : ""}`}
                  />
                  {profile.isShortlisted ? "Shortlisted" : "Shortlist Profile"}
                </button>

                <div className="pt-2 border-t border-[#f0f0f0] grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!user) {
                        router.push(`/login?redirect=/coupled/profile/${profileId}`);
                        return;
                      }
                      setReportModalOpen(true);
                    }}
                    className="py-2 px-3 rounded-lg border border-[#e5e5e5] text-[13px] font-semibold text-[#666667] hover:text-[#b91c1c] hover:border-[#fecaca] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    Report
                  </button>
                  <button
                    type="button"
                    onClick={handleBlock}
                    className="py-2 px-3 rounded-lg border border-[#e5e5e5] text-[13px] font-semibold text-[#666667] hover:text-[#191a18] hover:bg-[#f6f6f6] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Ban className="w-3.5 h-3.5" />
                    Block
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Complete Matrimony Dossier */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#ececec] p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f0f0f0] pb-6 mb-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#fef2f2] text-[#b91c1c] text-[12px] font-bold uppercase tracking-wider mb-2">
                    {profile.religion} &bull; {profile.denominationName}
                  </span>
                  <h1 className="text-[30px] sm:text-[36px] font-black text-[#191a18]">
                    {profile.fullName}, {profile.age}
                  </h1>
                  <p className="text-[15px] text-[#666667] mt-1">
                    {formatMaritalStatus(profile.maritalStatus)} &bull; {profile.heightLabel} &bull;{" "}
                    {profile.city}, {profile.state}, {profile.country}
                  </p>
                </div>
                {profile.matchScore && (
                  <div className="px-4 py-2 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-center">
                    <span className="block text-[20px] font-black text-[#b91c1c]">
                      {profile.matchScore}%
                    </span>
                    <span className="text-[11px] font-bold uppercase text-[#991b1b]">
                      Match Score
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="text-[18px] font-bold text-[#191a18] mb-2">
                    About Myself
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#404041]">
                    {profile.aboutMyself}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#f0f0f0]">
                  <div className="flex items-start gap-3">
                    <Church className="w-5 h-5 text-[#b91c1c] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[12px] font-bold uppercase text-[#777779]">
                        Church / Parish
                      </p>
                      <p className="text-[15px] font-semibold text-[#191a18]">
                        {profile.churchParishName}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#b91c1c] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[12px] font-bold uppercase text-[#777779]">
                        Location
                      </p>
                      <p className="text-[15px] font-semibold text-[#191a18]">
                        {profile.city}, {profile.state}, {profile.country}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-[#b91c1c] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[12px] font-bold uppercase text-[#777779]">
                        Education
                      </p>
                      <p className="text-[15px] font-semibold text-[#191a18]">
                        {profile.education}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Briefcase className="w-5 h-5 text-[#b91c1c] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[12px] font-bold uppercase text-[#777779]">
                        Occupation &amp; Employer
                      </p>
                      <p className="text-[15px] font-semibold text-[#191a18]">
                        {profile.occupation}
                        {profile.employer ? ` at ${profile.employer}` : ""}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#f0f0f0]">
                  <h2 className="text-[18px] font-bold text-[#191a18] mb-2 flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#b91c1c]" />
                    Family Background
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#404041]">
                    {profile.familyDetails}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#f0f0f0]">
                  <h2 className="text-[18px] font-bold text-[#191a18] mb-3">
                    Partner Preferences
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#f7f7f7] p-4 rounded-xl text-[14px]">
                    <div>
                      <span className="font-bold text-[#191a18]">Preferred Age: </span>
                      <span className="text-[#404041]">
                        {profile.partnerPreferences.ageMin} –{" "}
                        {profile.partnerPreferences.ageMax} yrs
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-[#191a18]">Location: </span>
                      <span className="text-[#404041]">
                        {profile.partnerPreferences.location || "Open"}
                      </span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="font-bold text-[#191a18]">Denominations: </span>
                      <span className="text-[#404041]">
                        {profile.partnerPreferences.denominations?.length
                          ? profile.partnerPreferences.denominations.join(", ")
                          : "Open across Christian denominations"}
                      </span>
                    </div>
                    {profile.partnerPreferences.notes && (
                      <div className="sm:col-span-2 text-[#404041]">
                        <span className="font-bold text-[#191a18]">Notes: </span>
                        {profile.partnerPreferences.notes}
                      </div>
                    )}
                  </div>
                </div>

                {/* Privacy-Protected Contact Information */}
                <div className="pt-4 border-t border-[#f0f0f0]">
                  <h2 className="text-[18px] font-bold text-[#191a18] mb-3 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-[#b91c1c]" />
                    Contact Information
                  </h2>

                  {profile.contactVisible ? (
                    <div className="p-4 rounded-xl bg-[#ecfdf5] border border-[#a7f3d0] space-y-2 text-[14px]">
                      <p className="font-bold text-[#065f46]">
                        Contact details unlocked for this connection:
                      </p>
                      <div className="flex flex-wrap gap-6 text-[#191a18]">
                        <span className="inline-flex items-center gap-1.5 font-semibold">
                          <Phone className="w-4 h-4 text-[#065f46]" />
                          {profile.contactPhone || "Not provided"}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-semibold">
                          <Mail className="w-4 h-4 text-[#065f46]" />
                          {profile.contactEmail || "Not provided"}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-[#f7f7f7] border border-[#e5e5e5] flex items-start gap-3">
                      <Lock className="w-5 h-5 text-[#777779] shrink-0 mt-0.5" />
                      <div className="text-[14px] text-[#666667]">
                        <p className="font-bold text-[#191a18]">
                          Contact details are private
                        </p>
                        <p className="mt-0.5">
                          Phone number, WhatsApp, and email are never publicly visible. Once both users accept an interest, they can communicate via Qoupled Messages and choose to share contact details.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Send Interest Modal */}
      {interestModalOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/65 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="interest-modal-title"
        >
          <form
            onSubmit={submitInterest}
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4"
          >
            <h2 id="interest-modal-title" className="text-[20px] font-bold text-[#191a18]">
              Send Interest to {profile.fullName}
            </h2>
            <p className="text-[14px] text-[#666667]">
              Include a brief, respectful introduction sharing a little about your faith walk and family.
            </p>
            <div>
              <label
                htmlFor="interest-message"
                className="block text-[13px] font-semibold text-[#191a18] mb-1"
              >
                Introduction Note
              </label>
              <textarea
                id="interest-message"
                rows={4}
                value={interestMsg}
                onChange={(e) => setInterestMsg(e.target.value)}
                placeholder="Greetings! I admired your church involvement and family values..."
                className="w-full rounded-lg border border-[#c6c6c6] p-3 text-[14px]"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setInterestModalOpen(false)}
                className="px-4 py-2 rounded-full border border-[#c6c6c6] text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busy}
                className="px-5 py-2 rounded-full bg-[#b91c1c] text-white text-[13px] font-bold cursor-pointer"
              >
                {busy ? "Sending..." : "Confirm & Send"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Report Profile Modal */}
      {reportModalOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/65 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-modal-title"
        >
          <form
            onSubmit={submitReport}
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4"
          >
            <h2 id="report-modal-title" className="text-[20px] font-bold text-[#191a18]">
              Report Profile
            </h2>
            <div>
              <label
                htmlFor="report-reason"
                className="block text-[13px] font-semibold text-[#191a18] mb-1"
              >
                Reason
              </label>
              <select
                id="report-reason"
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                className="w-full min-h-[42px] rounded-lg border border-[#c6c6c6] px-3 text-[14px]"
              >
                <option value="Inaccurate profile details">Inaccurate profile details</option>
                <option value="Unverified church affiliation">Unverified church affiliation</option>
                <option value="Inappropriate behavior or photos">Inappropriate behavior or photos</option>
                <option value="Already married / duplicate account">Already married / duplicate account</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="report-details"
                className="block text-[13px] font-semibold text-[#191a18] mb-1"
              >
                Additional Details
              </label>
              <textarea
                id="report-details"
                rows={3}
                value={reportDetails}
                onChange={(e) => setReportDetails(e.target.value)}
                required
                placeholder="Please help moderators understand the concern..."
                className="w-full rounded-lg border border-[#c6c6c6] p-3 text-[14px]"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setReportModalOpen(false)}
                className="px-4 py-2 rounded-full border border-[#c6c6c6] text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busy}
                className="px-5 py-2 rounded-full bg-[#b91c1c] text-white text-[13px] font-bold cursor-pointer"
              >
                {busy ? "Submitting..." : "Submit Report"}
              </button>
            </div>
          </form>
        </div>
      )}
    </CoupledShell>
  );
}

export default function ProfileDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f7f7f7] p-8">
          <div className="lc-container h-[520px] rounded-2xl bg-white border border-[#ececec] animate-pulse" />
        </div>
      }
    >
      <ProfileDetailsContent />
    </Suspense>
  );
}
