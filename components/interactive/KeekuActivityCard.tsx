"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { ActivityDto } from "@/lib/interactive/server/queries";

interface KeekuActivityCardProps {
  activity: ActivityDto;
}

export function KeekuActivityCard({ activity }: KeekuActivityCardProps) {
  const locationLabel = activity.locationName
    ? activity.locationName.split(",").pop()?.trim() || activity.locationName
    : "Church Event";

  return (
    <Link
      href={`/interactive/activities/${activity.id}`}
      className="group block h-full w-full"
    >
      <article className="flex h-full flex-col rounded-2xl border border-[#e3dcd0] bg-white p-2.5 shadow-[0_2px_10px_rgba(24,23,22,0.04)] transition-all hover:border-[#7d1422]/45 hover:shadow-[0_10px_24px_rgba(24,23,22,0.09)]">
        <div className="relative aspect-[4/4.2] w-full shrink-0 overflow-hidden rounded-xl bg-[#eae4d9]">
          <Image
            src={activity.coverImage || "/images/jacobite/gallery-1.jpg"}
            alt={activity.title}
            fill
            sizes="(max-width: 640px) 75vw, (max-width: 1024px) 38vw, 24vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute left-2.5 top-2.5 inline-flex max-w-[calc(100%-20px)] items-center truncate rounded-md bg-[#7d1422]/90 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.04em] text-white backdrop-blur-sm">
            {locationLabel}
          </span>
        </div>

        <div className="px-1 pt-3 pb-1">
          <h3 className="line-clamp-1 text-[15.5px] font-bold leading-snug text-[#181716] transition-colors group-hover:text-[#7d1422]">
            {activity.title}
          </h3>
          {activity.subtitle && (
            <p className="mt-0.5 line-clamp-1 text-[13px] text-[#6a655e]">
              {activity.subtitle}
            </p>
          )}
          {activity.eventDateText && (
            <p className="mt-2 text-[12px] font-semibold text-[#55524d]">
              {activity.eventDateText}
            </p>
          )}
        </div>
      </article>
    </Link>
  );
}
