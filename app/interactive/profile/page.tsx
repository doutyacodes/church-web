"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  ageGroupLabel,
  challengeTypeLabel,
} from "@/lib/interactive/constants";

interface ProfileResponse {
  user: {
    name: string;
    email: string;
    dob: string | null;
    ageGroup: "kids" | "youth";
    parish: string | null;
  };
  summary: {
    totalPoints: number;
    completedCount: number;
    registrationsCount: number;
  };
  progress: {
    id: number;
    challengeId: number;
    title: string;
    type: string;
    ageGroup: string;
    status: string;
    pointsEarned: number;
    maxPoints: number;
  }[];
  registrations: {
    id: number;
    activityId: number;
    activityTitle: string;
    eventDateText: string | null;
    locationName: string | null;
    registrationNumber: string;
    attendeesCount: number;
  }[];
}

export default function InteractiveProfilePage() {
  const router = useRouter();
  const [data, setData] = useState<ProfileResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch("/api/interactive/profile");
        if (res.status === 401) {
          router.replace("/interactive/login?next=/interactive/profile");
          return;
        }
        if (res.ok) {
          setData((await res.json()) as ProfileResponse);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  async function handleLogout() {
    await fetch("/api/interactive/auth/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "user" }),
    });
    router.push("/interactive");
    router.refresh();
  }

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-[#f8f6f2] py-12 sm:py-16">
        <div className="jsc-container max-w-[1000px]">
          {loading ? (
            <p className="text-[15px] text-[#55524d]">Loading profile...</p>
          ) : !data ? (
            <div className="rounded-xl border border-[#e3dcd0] bg-white p-8">
              <p className="text-[16px] text-[#181716]">
                Sign in to view your points and registrations.
              </p>
              <Link
                href="/interactive/login"
                className="mt-4 inline-flex min-h-[42px] items-center rounded-md bg-[#7d1422] px-5 text-[14px] font-bold text-white"
              >
                Sign In
              </Link>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Top Profile Header */}
              <div className="flex flex-col gap-5 rounded-xl border border-[#e3dcd0] bg-white p-7 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="text-[28px] font-bold text-[#181716]">
                    {data.user.name}
                  </h1>
                  <p className="mt-1 text-[14.5px] text-[#55524d]">
                    {data.user.email}
                    {data.user.parish ? ` · ${data.user.parish}` : ""}
                  </p>
                  <p className="mt-2 inline-block rounded-full border border-[#d6cec0] bg-[#f8f6f2] px-3 py-1 text-[12.5px] font-semibold text-[#7d1422]">
                    {ageGroupLabel(data.user.ageGroup)} Group
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/interactive"
                    className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#d6cec0] bg-white px-5 text-[14px] font-semibold text-[#181716] hover:border-[#7d1422]"
                  >
                    Back to Interactive
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-md bg-[#181716] px-5 text-[14px] font-semibold text-white hover:bg-[#7d1422]"
                  >
                    Sign Out
                  </button>
                </div>
              </div>

              {/* Points Summary */}
              <div className="grid gap-5 sm:grid-cols-3">
                <div className="rounded-xl border border-[#e3dcd0] bg-white p-6">
                  <p className="text-[13.5px] font-semibold text-[#6a655e]">
                    Total Points
                  </p>
                  <p className="mt-2 text-[36px] font-bold text-[#7d1422]">
                    {data.summary.totalPoints}
                  </p>
                </div>
                <div className="rounded-xl border border-[#e3dcd0] bg-white p-6">
                  <p className="text-[13.5px] font-semibold text-[#6a655e]">
                    Challenges Completed
                  </p>
                  <p className="mt-2 text-[36px] font-bold text-[#181716]">
                    {data.summary.completedCount}
                  </p>
                </div>
                <div className="rounded-xl border border-[#e3dcd0] bg-white p-6">
                  <p className="text-[13.5px] font-semibold text-[#6a655e]">
                    Activities Registered
                  </p>
                  <p className="mt-2 text-[36px] font-bold text-[#181716]">
                    {data.summary.registrationsCount}
                  </p>
                </div>
              </div>

              {/* Challenge Progress */}
              <section className="rounded-xl border border-[#e3dcd0] bg-white p-7">
                <h2 className="text-[20px] font-bold text-[#181716]">
                  My Challenges &amp; Points
                </h2>
                {data.progress.length === 0 ? (
                  <p className="mt-3 text-[14.5px] text-[#55524d]">
                    You have not started any challenges yet.
                  </p>
                ) : (
                  <div className="mt-5 divide-y divide-[#ece7de]">
                    {data.progress.map((p) => (
                      <div
                        key={p.id}
                        className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <Link
                            href={`/interactive/challenges/${p.challengeId}`}
                            className="text-[16px] font-bold text-[#181716] hover:text-[#7d1422]"
                          >
                            {p.title}
                          </Link>
                          <p className="text-[13.5px] text-[#6a655e]">
                            {challengeTypeLabel(p.type)} &middot;{" "}
                            {ageGroupLabel(p.ageGroup)} &middot;{" "}
                            {p.status === "completed"
                              ? "Completed"
                              : "In Progress"}
                          </p>
                        </div>
                        <p className="text-[15px] font-bold text-[#7d1422]">
                          {p.pointsEarned} / {p.maxPoints} pts
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Activity Registrations */}
              <section className="rounded-xl border border-[#e3dcd0] bg-white p-7">
                <h2 className="text-[20px] font-bold text-[#181716]">
                  Activity Registrations
                </h2>
                {data.registrations.length === 0 ? (
                  <p className="mt-3 text-[14.5px] text-[#55524d]">
                    You have not registered for any activities yet.
                  </p>
                ) : (
                  <div className="mt-5 divide-y divide-[#ece7de]">
                    {data.registrations.map((r) => (
                      <div
                        key={r.id}
                        className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <Link
                            href={`/interactive/activities/${r.activityId}`}
                            className="text-[16px] font-bold text-[#181716] hover:text-[#7d1422]"
                          >
                            {r.activityTitle}
                          </Link>
                          <p className="text-[13.5px] text-[#6a655e]">
                            {r.eventDateText || "Date TBA"}
                            {r.locationName ? ` · ${r.locationName}` : ""}
                          </p>
                        </div>
                        <p className="font-mono text-[13px] font-semibold text-[#181716]">
                          {r.registrationNumber}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
