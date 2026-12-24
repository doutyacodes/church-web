"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { ChallengeDto } from "@/lib/interactive/server/queries";
import {
  ageGroupLabel,
  challengeTypeLabel,
} from "@/lib/interactive/constants";

interface KeekuChallengeCardProps {
  challenge: ChallengeDto;
}

export function KeekuChallengeCard({ challenge }: KeekuChallengeCardProps) {
  const isCompleted = challenge.userStatus === "completed";
  const goalText =
    challenge.type === "quiz"
      ? `Answer quiz questions`
      : challenge.type === "pedometer"
      ? `Walk ${(challenge.targetSteps || 500).toLocaleString()} steps`
      : challenge.type === "photo"
      ? "Upload & verify a photo"
      : `Visit ${challenge.locationName || "location"}`;

  return (
    <Link
      href={`/interactive/challenges/${challenge.id}`}
      className="group block h-full w-full"
    >
      <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#e3dcd0] bg-white shadow-[0_2px_10px_rgba(24,23,22,0.04)] transition-all hover:border-[#7d1422]/45 hover:shadow-[0_10px_24px_rgba(24,23,22,0.09)]">
        <div>
          <div className="relative h-40 w-full overflow-hidden bg-[#eae4d9]">
            <Image
              src={challenge.coverImage || "/images/jacobite/gallery-4.jpg"}
              alt={challenge.title}
              fill
              sizes="(max-width: 640px) 78vw, (max-width: 1024px) 40vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100f]/45 via-transparent to-transparent"
            />
            <span className="absolute left-2.5 top-2.5 rounded-md bg-[#181716]/80 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.04em] text-white backdrop-blur-sm">
              {challengeTypeLabel(challenge.type)}
            </span>
            <span className="absolute right-2.5 top-2.5 rounded-md bg-[#7d1422] px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              +{challenge.points} pts
            </span>
          </div>

          <div className="p-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#7d1422]">
              {ageGroupLabel(challenge.ageGroup)}
            </p>
            <h3 className="mt-1 line-clamp-1 text-[16px] font-bold leading-snug text-[#181716] transition-colors group-hover:text-[#7d1422]">
              {challenge.title}
            </h3>
            <p className="mt-1 line-clamp-1 text-[13px] text-[#6a655e]">
              {goalText}
            </p>
          </div>
        </div>

        <div className="border-t border-[#f0ebe2] px-4 py-3">
          <div className="flex items-center justify-between text-[12.5px] font-bold">
            <span
              className={
                isCompleted
                  ? "text-[#1e5c33]"
                  : challenge.userStatus === "in_progress"
                  ? "text-[#7d1422]"
                  : "text-[#181716]"
              }
            >
              {isCompleted
                ? `Completed (${challenge.userPoints ?? challenge.points} pts)`
                : challenge.userStatus === "in_progress"
                ? "Continue"
                : "Play Challenge"}
            </span>
            <span className="text-[#8a8378] transition-colors group-hover:text-[#7d1422]">
              Open
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
