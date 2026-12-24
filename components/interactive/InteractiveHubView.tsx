"use client";

import React from "react";
import Link from "next/link";
import type {
  ActivityDto,
  ChallengeDto,
  HeroSlideDto,
} from "@/lib/interactive/server/queries";
import type { SessionUser } from "@/lib/interactive/server/session";
import { ageGroupLabel } from "@/lib/interactive/constants";
import { InteractiveHeroCarousel } from "./InteractiveHeroCarousel";
import { KeekuActivityCard } from "./KeekuActivityCard";
import { KeekuChallengeCard } from "./KeekuChallengeCard";

interface InteractiveHubViewProps {
  slides: HeroSlideDto[];
  activities: ActivityDto[];
  challenges: ChallengeDto[];
  user: SessionUser | null;
  summary: {
    totalPoints: number;
    completedCount: number;
    registrationsCount: number;
  };
}

export function InteractiveHubView({
  slides,
  activities,
  challenges,
  user,
  summary,
}: InteractiveHubViewProps) {
  return (
    <div className="bg-[#f8f6f2] pb-20 text-[#2a2825]">
      <InteractiveHeroCarousel slides={slides} />

      {/* Compact User / Points Bar */}
      <section className="py-4">
        <div className="jsc-container">
          <div className="flex flex-col gap-3 rounded-2xl border border-[#e3dcd0] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            {user ? (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
                <p className="font-bold text-[#181716]">{user.name}</p>
                <span className="rounded-full bg-[#faf1f2] px-3 py-0.5 text-[12px] font-bold text-[#7d1422]">
                  {ageGroupLabel(user.ageGroup)}
                </span>
                <span className="text-[#55524d]">
                  <strong className="text-[#181716]">
                    {summary.totalPoints}
                  </strong>{" "}
                  points
                </span>
                <span className="text-[#55524d]">
                  <strong className="text-[#181716]">
                    {summary.completedCount}
                  </strong>{" "}
                  completed
                </span>
              </div>
            ) : (
              <p className="text-[14.5px] text-[#3a3835]">
                Sign in or create an account to earn points on Kids &amp; Youth
                challenges and track your activities.
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              {user ? (
                <Link
                  href="/interactive/profile"
                  className="inline-flex min-h-[38px] items-center justify-center rounded-lg bg-[#7d1422] px-4 text-[13.5px] font-bold text-white transition-colors hover:bg-[#5f0f19]"
                >
                  My Profile
                </Link>
              ) : (
                <>
                  <Link
                    href="/interactive/login"
                    className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-[#d6cec0] bg-white px-4 text-[13.5px] font-semibold text-[#181716] transition-colors hover:border-[#7d1422] hover:text-[#7d1422]"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/interactive/register"
                    className="inline-flex min-h-[38px] items-center justify-center rounded-lg bg-[#7d1422] px-4 text-[13.5px] font-bold text-white transition-colors hover:bg-[#5f0f19]"
                  >
                    Create Account
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Latest Challenges Row (Keeku-style horizontal scroll + View All) */}
      <section id="challenges" className="scroll-mt-24 pt-8 pb-4">
        <div className="jsc-container">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-[24px] font-bold tracking-[-0.015em] text-[#181716] sm:text-[28px]">
                Latest Challenges
              </h2>
              <p className="mt-1 text-[14.5px] text-[#6a655e]">
                Quizzes, location check-ins, step goals, and photo missions for
                Kids &amp; Youth.
              </p>
            </div>
            <Link
              href="/interactive/challenges"
              className="shrink-0 rounded-lg border border-[#d6cec0] bg-white px-4 py-2 text-[13.5px] font-bold text-[#7d1422] transition-colors hover:border-[#7d1422] hover:bg-[#faf1f2]"
            >
              View All
            </Link>
          </div>

          {challenges.length === 0 ? (
            <div className="rounded-2xl border border-[#e3dcd0] bg-white p-8 text-[14.5px] text-[#55524d]">
              No challenges are available right now.
            </div>
          ) : (
            <div className="jsc-no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
              {challenges.slice(0, 4).map((challenge) => (
                <div
                  key={challenge.id}
                  className="w-[78vw] max-w-[290px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                >
                  <KeekuChallengeCard challenge={challenge} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Latest Activities Row (Keeku-style horizontal scroll + View All) */}
      <section id="activities" className="scroll-mt-24 pt-10">
        <div className="jsc-container">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-[24px] font-bold tracking-[-0.015em] text-[#181716] sm:text-[28px]">
                Latest Activities
              </h2>
              <p className="mt-1 text-[14.5px] text-[#6a655e]">
                Church field trips, pilgrimages, retreats, and heritage days
                open to all.
              </p>
            </div>
            <Link
              href="/interactive/activities"
              className="shrink-0 rounded-lg border border-[#d6cec0] bg-white px-4 py-2 text-[13.5px] font-bold text-[#7d1422] transition-colors hover:border-[#7d1422] hover:bg-[#faf1f2]"
            >
              View All
            </Link>
          </div>

          {activities.length === 0 ? (
            <div className="rounded-2xl border border-[#e3dcd0] bg-white p-8 text-[14.5px] text-[#55524d]">
              No activities are currently scheduled.
            </div>
          ) : (
            <div className="jsc-no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
              {activities.slice(0, 6).map((activity) => (
                <div
                  key={activity.id}
                  className="w-[75vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                >
                  <KeekuActivityCard activity={activity} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
