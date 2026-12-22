"use client";

import React from "react";
import Link from "next/link";
import {
  Bookmark,
  Briefcase,
  CheckCircle2,
  Church,
  GraduationCap,
  Heart,
  MapPin,
} from "lucide-react";
import { formatMaritalStatus, type MatrimonyProfile } from "@/lib/coupled-types";

interface ProfileCardProps {
  profile: MatrimonyProfile;
  onSendInterest?: (profile: MatrimonyProfile) => void;
  onToggleShortlist?: (profile: MatrimonyProfile) => void;
  busyProfileId?: number | null;
}

export function ProfileCard({
  profile,
  onSendInterest,
  onToggleShortlist,
  busyProfileId,
}: ProfileCardProps) {
  const isBusy = busyProfileId === profile.id;

  return (
    <article className="bg-white rounded-2xl border border-[#ececec] overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)] transition-shadow flex flex-col">
      <div className="relative aspect-[4/4.5] bg-[#ececec] overflow-hidden">
        <Link href={`/coupled/profile/${profile.id}`} className="block w-full h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.profilePhoto || "/images/coupled/profile-1.jpg"}
            alt={`${profile.fullName}, ${profile.age}`}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
        </Link>

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-[#191a18] text-[11px] font-bold shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#09c1a1]" />
            Verified
          </span>
          {profile.matchScore && (
            <span className="px-2.5 py-1 rounded-full bg-[#b91c1c]/95 text-white text-[11px] font-bold shadow-sm">
              {profile.matchScore}% Match
            </span>
          )}
        </div>

        {/* Shortlist quick button */}
        {onToggleShortlist && (
          <button
            type="button"
            disabled={isBusy}
            onClick={() => onToggleShortlist(profile)}
            aria-label={
              profile.isShortlisted
                ? `Remove ${profile.fullName} from shortlist`
                : `Shortlist ${profile.fullName}`
            }
            aria-pressed={Boolean(profile.isShortlisted)}
            className={`absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-colors cursor-pointer ${
              profile.isShortlisted
                ? "bg-[#b91c1c] text-white"
                : "bg-white/95 text-[#404041] hover:text-[#b91c1c]"
            }`}
          >
            <Bookmark
              className={`w-4 h-4 ${profile.isShortlisted ? "fill-current" : ""}`}
            />
          </button>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-baseline justify-between gap-2 mb-1">
          <Link
            href={`/coupled/profile/${profile.id}`}
            className="text-[19px] font-extrabold text-[#191a18] hover:text-[#b91c1c] transition-colors leading-snug"
          >
            {profile.fullName}, {profile.age}
          </Link>
        </div>

        <p className="text-[12px] font-semibold uppercase tracking-wider text-[#b91c1c] mb-3">
          {formatMaritalStatus(profile.maritalStatus)} &bull; {profile.heightLabel}
        </p>

        <ul className="space-y-1.5 text-[13.5px] text-[#404041] mb-4 flex-1">
          <li className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-[#777779] shrink-0 mt-0.5" />
            <span>
              {profile.city}, {profile.state}
            </span>
          </li>
          <li className="flex items-start gap-2">
            <Church className="w-4 h-4 text-[#777779] shrink-0 mt-0.5" />
            <span className="line-clamp-1">{profile.denominationName}</span>
          </li>
          <li className="flex items-start gap-2">
            <GraduationCap className="w-4 h-4 text-[#777779] shrink-0 mt-0.5" />
            <span className="line-clamp-1">{profile.education}</span>
          </li>
          <li className="flex items-start gap-2">
            <Briefcase className="w-4 h-4 text-[#777779] shrink-0 mt-0.5" />
            <span className="line-clamp-1">{profile.occupation}</span>
          </li>
        </ul>

        <div className="pt-3 border-t border-[#f0f0f0] flex items-center gap-2">
          <Link
            href={`/coupled/profile/${profile.id}`}
            className="flex-1 text-center py-2.5 px-2.5 rounded-full border border-[#c6c6c6] text-[12.5px] font-bold text-[#191a18] hover:border-[#191a18] hover:bg-[#f6f6f6] transition-colors whitespace-nowrap"
          >
            View Profile
          </Link>

          {onSendInterest && (
            <>
              {profile.interestStatus === "accepted" ? (
                <Link
                  href="/coupled/messages"
                  className="flex-1 text-center py-2.5 px-2.5 rounded-full bg-[#09c1a1] text-white text-[12.5px] font-bold hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Connected
                </Link>
              ) : profile.interestStatus === "sent_pending" ? (
                <span className="flex-1 text-center py-2.5 px-2.5 rounded-full bg-[#fef2f2] text-[#b91c1c] border border-[#fecaca] text-[12.5px] font-bold whitespace-nowrap">
                  Interest Sent
                </span>
              ) : profile.interestStatus === "received_pending" ? (
                <Link
                  href="/coupled/dashboard?tab=interests"
                  className="flex-1 text-center py-2.5 px-2.5 rounded-full bg-[#191a18] text-white text-[12.5px] font-bold whitespace-nowrap"
                >
                  Respond
                </Link>
              ) : (
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => onSendInterest(profile)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-2.5 rounded-full bg-[#b91c1c] hover:bg-[#991b1b] text-white text-[12.5px] font-bold transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
                >
                  <Heart className="w-3.5 h-3.5 fill-current shrink-0" />
                  Send Interest
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  );
}
