"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { ChallengeDto } from "@/lib/interactive/server/queries";
import {
  ageGroupLabel,
  type ChallengeType,
} from "@/lib/interactive/constants";
import { KeekuChallengeCard } from "./KeekuChallengeCard";

const TYPE_FILTERS: { id: "all" | ChallengeType; label: string }[] = [
  { id: "all", label: "All Types" },
  { id: "quiz", label: "Quiz" },
  { id: "location", label: "Location" },
  { id: "pedometer", label: "Step Counter" },
  { id: "photo", label: "Photo" },
];

export function AllChallengesView({
  challenges,
  initialGroup,
}: {
  challenges: ChallengeDto[];
  initialGroup: "all" | "kids" | "youth";
}) {
  const [groupFilter, setGroupFilter] = useState<"all" | "kids" | "youth">(
    initialGroup
  );
  const [typeFilter, setTypeFilter] = useState<"all" | ChallengeType>("all");

  const filtered = useMemo(() => {
    return challenges.filter((c) => {
      const groupOk =
        groupFilter === "all" ||
        c.ageGroup === "all" ||
        c.ageGroup === groupFilter;
      const typeOk = typeFilter === "all" || c.type === typeFilter;
      return groupOk && typeOk;
    });
  }, [challenges, groupFilter, typeFilter]);

  return (
    <div className="bg-[#f8f6f2] py-10 sm:py-14">
      <div className="jsc-container">
        <Link
          href="/interactive"
          className="text-[14px] font-semibold text-[#7d1422] hover:underline"
        >
          Back to Interactive
        </Link>

        <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-[30px] font-bold tracking-[-0.02em] text-[#181716] sm:text-[40px]">
              All Challenges
            </h1>
            <p className="mt-2 max-w-[580px] text-[15.5px] text-[#55524d]">
              Filter by Kids or Youth and choose quizzes, GPS location visits,
              step counter goals, or photo missions.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter challenges by age group"
            className="inline-flex w-fit rounded-xl border border-[#d6cec0] bg-white p-1"
          >
            {(["all", "kids", "youth"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroupFilter(g)}
                className={`cursor-pointer rounded-lg px-4 py-2 text-[13.5px] font-bold transition-colors ${
                  groupFilter === g
                    ? "bg-[#7d1422] text-white"
                    : "text-[#55524d] hover:text-[#181716]"
                }`}
              >
                {g === "all" ? "All Ages" : ageGroupLabel(g)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-2 border-b border-[#dfd8cc]">
          {TYPE_FILTERS.map((tf) => (
            <button
              key={tf.id}
              type="button"
              onClick={() => setTypeFilter(tf.id)}
              className={`cursor-pointer border-b-2 px-4 py-3 text-[14.5px] font-semibold transition-colors ${
                typeFilter === tf.id
                  ? "border-[#7d1422] text-[#7d1422]"
                  : "border-transparent text-[#55524d] hover:text-[#181716]"
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#e3dcd0] bg-white p-8 text-[15px] text-[#55524d]">
            No challenges match your selected filters.
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((c) => (
              <KeekuChallengeCard key={c.id} challenge={c} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
