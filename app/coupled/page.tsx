"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Heart,
  Inbox,
  Send,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { CoupledShell } from "@/components/coupled/CoupledShell";
import { ProfileCard } from "@/components/coupled/ProfileCard";
import { useAuth } from "@/components/AuthContext";
import type { MatrimonyInterest, MatrimonyProfile } from "@/lib/coupled-types";

interface HomeMetaResponse {
  ownProfile: MatrimonyProfile | null;
  recommended: MatrimonyProfile[];
  recentlyJoined: MatrimonyProfile[];
  totalProfiles: number;
  receivedInterests: MatrimonyInterest[];
  sentInterests: MatrimonyInterest[];
  shortlisted: MatrimonyProfile[];
}

export default function CoupledHomePage() {
  const router = useRouter();
  const { user } = useAuth();
  const [data, setData] = useState<HomeMetaResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const loadData = useCallback(async () => {
    try {
      const res = await fetch("/api/coupled/meta", { cache: "no-store" });
      if (res.ok) {
        setData(await res.json());
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData, user?.id]);

  async function handleSendInterest(profile: MatrimonyProfile) {
    if (!user) {
      router.push(`/login?redirect=/coupled`);
      return;
    }
    setBusyId(profile.id);
    setToast(null);
    try {
      const res = await fetch("/api/coupled/interests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profileId: profile.id,
          message: `Hi ${profile.fullName.split(" ")[0]}, would love to connect our families through Qoupled.`,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setToast({ type: "err", text: json.error || "Could not send interest." });
      } else {
        setToast({
          type: "ok",
          text: `Interest sent to ${profile.fullName}!`,
        });
        await loadData();
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleToggleShortlist(profile: MatrimonyProfile) {
    if (!user) {
      router.push(`/login?redirect=/coupled`);
      return;
    }
    setBusyId(profile.id);
    try {
      const res = await fetch("/api/coupled/shortlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId: profile.id }),
      });
      if (res.ok) {
        await loadData();
      }
    } finally {
      setBusyId(null);
    }
  }

  return (
    <CoupledShell>
      {/* Hero Banner */}
      <section className="relative bg-[#191a18] text-white overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/coupled/hero-couple.jpg"
            alt="Christian couple smiling together"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#191a18] via-[#191a18]/85 to-[#7f1d1d]/55" />
        </div>

        <div className="relative lc-container py-14 sm:py-20">
          <div className="max-w-[680px]">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#b91c1c] text-white text-[12px] font-bold uppercase tracking-wider mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              QOUPLED &bull; Church-Verified Matrimony
            </span>
            <h1 className="text-[36px] sm:text-[50px] font-black leading-[1.08] tracking-tight mb-4">
              Grace-filled connections built on shared faith &amp; family.
            </h1>
            <p className="text-[17px] sm:text-[19px] text-white/85 font-light leading-relaxed mb-8">
              Discover trusted Christian matrimony profiles across parishes and denominations—verified by church moderators with private contact protection.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href={user ? "/coupled/dashboard?tab=profile" : "/register?redirect=/coupled/dashboard"}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#b91c1c] hover:bg-[#dc2626] text-white text-[15px] font-bold transition-colors shadow-lg"
              >
                <UserPlus className="w-4 h-4" />
                {data?.ownProfile ? "Edit Matrimony Profile" : "Create Matrimony Profile"}
              </Link>
              <Link
                href="/coupled/browse"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#191a18] hover:bg-[#f6f6f6] text-[15px] font-bold transition-colors"
              >
                Browse Profiles ({data?.totalProfiles ?? 8})
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {toast && (
        <div className="lc-container pt-6">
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
        </div>
      )}

      {/* Quick Action & Activity Hub */}
      <section className="lc-container py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <Link
            href={user ? "/coupled/dashboard?tab=profile" : "/register?redirect=/coupled/dashboard"}
            className="bg-white rounded-2xl border border-[#ececec] p-5 hover:border-[#b91c1c] transition-colors shadow-sm flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-[#fef2f2] text-[#b91c1c] flex items-center justify-center mb-3">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-[#191a18]">
                {data?.ownProfile ? "Edit My Profile" : "Create Profile"}
              </h2>
              <p className="text-[13px] text-[#777779] mt-1">
                {data?.ownProfile
                  ? `Status: ${data.ownProfile.verificationStatus}`
                  : "Submit details & cropped photos"}
              </p>
            </div>
          </Link>

          <Link
            href="/coupled/browse"
            className="bg-white rounded-2xl border border-[#ececec] p-5 hover:border-[#b91c1c] transition-colors shadow-sm flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-[#fef2f2] text-[#b91c1c] flex items-center justify-center mb-3">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-[#191a18]">Browse Profiles</h2>
              <p className="text-[13px] text-[#777779] mt-1">
                Search &amp; filter {data?.totalProfiles ?? 8} verified members
              </p>
            </div>
          </Link>

          <Link
            href="/coupled/dashboard?tab=interests"
            className="bg-white rounded-2xl border border-[#ececec] p-5 hover:border-[#b91c1c] transition-colors shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="w-10 h-10 rounded-xl bg-[#fef2f2] text-[#b91c1c] flex items-center justify-center">
                <Inbox className="w-5 h-5" />
              </span>
              <span className="text-[22px] font-black text-[#191a18]">
                {data?.receivedInterests.length ?? 0}
              </span>
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-[#191a18]">Received Interests</h2>
              <p className="text-[13px] text-[#777779] mt-1">
                Review &amp; accept requests
              </p>
            </div>
          </Link>

          <Link
            href="/coupled/dashboard?tab=interests"
            className="bg-white rounded-2xl border border-[#ececec] p-5 hover:border-[#b91c1c] transition-colors shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="w-10 h-10 rounded-xl bg-[#fef2f2] text-[#b91c1c] flex items-center justify-center">
                <Send className="w-5 h-5" />
              </span>
              <span className="text-[22px] font-black text-[#191a18]">
                {data?.sentInterests.length ?? 0}
              </span>
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-[#191a18]">Sent Interests</h2>
              <p className="text-[13px] text-[#777779] mt-1">
                Track pending &amp; accepted
              </p>
            </div>
          </Link>

          <Link
            href="/coupled/dashboard?tab=shortlisted"
            className="bg-white rounded-2xl border border-[#ececec] p-5 hover:border-[#b91c1c] transition-colors shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="w-10 h-10 rounded-xl bg-[#fef2f2] text-[#b91c1c] flex items-center justify-center">
                <Bookmark className="w-5 h-5" />
              </span>
              <span className="text-[22px] font-black text-[#191a18]">
                {data?.shortlisted.length ?? 0}
              </span>
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-[#191a18]">Shortlisted</h2>
              <p className="text-[13px] text-[#777779] mt-1">
                Saved profiles to revisit
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Recommended Matches */}
      <section className="lc-container pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-wider text-[#b91c1c]">
              Curated For Your Faith &amp; Preferences
            </p>
            <h2 className="text-[28px] sm:text-[32px] font-extrabold text-[#191a18]">
              Recommended Matches
            </h2>
          </div>
          <Link
            href="/coupled/browse"
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#b91c1c] hover:underline"
          >
            View all matches
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-[420px] rounded-2xl bg-white border border-[#ececec] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(data?.recommended || []).map((profile) => (
              <ProfileCard
                key={profile.id}
                profile={profile}
                onSendInterest={handleSendInterest}
                onToggleShortlist={handleToggleShortlist}
                busyProfileId={busyId}
              />
            ))}
          </div>
        )}
      </section>

      {/* Recently Joined Profiles */}
      <section className="bg-white border-y border-[#ececec] py-12">
        <div className="lc-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#009ecc]">
                New Verified Members
              </p>
              <h2 className="text-[28px] sm:text-[32px] font-extrabold text-[#191a18]">
                Recently Joined Profiles
              </h2>
            </div>
            <Link
              href="/coupled/browse"
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#191a18] hover:text-[#b91c1c]"
            >
              Filter by denomination &amp; parish
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(data?.recentlyJoined || []).map((profile) => (
              <ProfileCard
                key={profile.id}
                profile={profile}
                onSendInterest={handleSendInterest}
                onToggleShortlist={handleToggleShortlist}
                busyProfileId={busyId}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Signed-in Activity Summary (Received / Sent / Shortlisted) */}
      <section className="lc-container py-12">
        {user && data ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Received Interests */}
            <div className="bg-white rounded-2xl border border-[#ececec] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[18px] font-bold text-[#191a18]">
                  Received Interests
                </h3>
                <Link
                  href="/coupled/dashboard?tab=interests"
                  className="text-[13px] font-bold text-[#b91c1c] hover:underline"
                >
                  Manage
                </Link>
              </div>
              {data.receivedInterests.length === 0 ? (
                <p className="text-[14px] text-[#777779]">No interests received yet.</p>
              ) : (
                <ul className="space-y-3">
                  {data.receivedInterests.slice(0, 3).map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#f7f7f7]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.otherProfile?.profilePhoto || "/images/coupled/profile-1.jpg"}
                        alt=""
                        className="w-11 h-11 rounded-full object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[14px] font-bold text-[#191a18] truncate">
                          {item.otherProfile?.fullName || "Member"}
                        </p>
                        <p className="text-[12px] text-[#777779] capitalize">
                          Status: {item.status}
                        </p>
                      </div>
                      <Link
                        href="/coupled/dashboard?tab=interests"
                        className="px-3 py-1 rounded-full bg-white border border-[#dad8d6] text-[12px] font-semibold text-[#191a18]"
                      >
                        View
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Sent Interests */}
            <div className="bg-white rounded-2xl border border-[#ececec] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[18px] font-bold text-[#191a18]">
                  Sent Interests
                </h3>
                <Link
                  href="/coupled/dashboard?tab=interests"
                  className="text-[13px] font-bold text-[#b91c1c] hover:underline"
                >
                  View all
                </Link>
              </div>
              {data.sentInterests.length === 0 ? (
                <p className="text-[14px] text-[#777779]">
                  Browse matches to send your first interest.
                </p>
              ) : (
                <ul className="space-y-3">
                  {data.sentInterests.slice(0, 3).map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#f7f7f7]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.otherProfile?.profilePhoto || "/images/coupled/profile-1.jpg"}
                        alt=""
                        className="w-11 h-11 rounded-full object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[14px] font-bold text-[#191a18] truncate">
                          {item.otherProfile?.fullName || "Member"}
                        </p>
                        <p className="text-[12px] text-[#777779] capitalize">
                          Status: {item.status}
                        </p>
                      </div>
                      {item.otherProfile && (
                        <Link
                          href={`/coupled/profile/${item.otherProfile.id}`}
                          className="px-3 py-1 rounded-full bg-white border border-[#dad8d6] text-[12px] font-semibold text-[#191a18]"
                        >
                          Profile
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Shortlisted Profiles */}
            <div className="bg-white rounded-2xl border border-[#ececec] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[18px] font-bold text-[#191a18]">
                  Shortlisted Profiles
                </h3>
                <Link
                  href="/coupled/dashboard?tab=shortlisted"
                  className="text-[13px] font-bold text-[#b91c1c] hover:underline"
                >
                  Open
                </Link>
              </div>
              {data.shortlisted.length === 0 ? (
                <p className="text-[14px] text-[#777779]">
                  Tap the bookmark icon on any card to shortlist.
                </p>
              ) : (
                <ul className="space-y-3">
                  {data.shortlisted.slice(0, 3).map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#f7f7f7]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.profilePhoto}
                        alt=""
                        className="w-11 h-11 rounded-full object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[14px] font-bold text-[#191a18] truncate">
                          {item.fullName}, {item.age}
                        </p>
                        <p className="text-[12px] text-[#777779] truncate">
                          {item.denominationName}
                        </p>
                      </div>
                      <Link
                        href={`/coupled/profile/${item.id}`}
                        className="px-3 py-1 rounded-full bg-white border border-[#dad8d6] text-[12px] font-semibold text-[#191a18]"
                      >
                        View
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#ececec] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[13px] font-bold text-[#b91c1c] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                Trusted Church Matrimony Workflow
              </div>
              <h3 className="text-[24px] font-extrabold text-[#191a18]">
                Ready to start your Christian matrimony journey?
              </h3>
              <p className="text-[15px] text-[#666667]">
                Sign in or create an account to submit your profile for church admin verification, track received and sent interests, shortlist matches, and message accepted connections privately.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/login?redirect=/coupled"
                className="px-6 py-3 rounded-full bg-[#b91c1c] hover:bg-[#991b1b] text-white text-[14px] font-bold transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register?redirect=/coupled/dashboard"
                className="px-6 py-3 rounded-full border border-[#404041] text-[#191a18] hover:bg-[#191a18] hover:text-white text-[14px] font-bold transition-colors"
              >
                Create Account
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Safeguards Footer Strip */}
      <section className="bg-[#191a18] text-white py-10">
        <div className="lc-container grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#09c1a1] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[16px] font-bold">Church Admin Verification</h3>
              <p className="text-[14px] text-white/75 mt-1">
                Every newly created profile is reviewed by church leadership before appearing publicly.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#36d3e8] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[16px] font-bold">Contact Details Protected</h3>
              <p className="text-[14px] text-white/75 mt-1">
                Phone numbers and email remain hidden until you accept an interest and choose to share them.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Heart className="w-6 h-6 text-[#f87171] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[16px] font-bold">Purposeful Conversations</h3>
              <p className="text-[14px] text-white/75 mt-1">
                Built-in messaging opens only between mutually accepted connections, with block and report controls.
              </p>
            </div>
          </div>
        </div>
      </section>
    </CoupledShell>
  );
}
