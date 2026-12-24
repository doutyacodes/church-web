"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ActivityDto } from "@/lib/interactive/server/queries";
import type { SessionUser } from "@/lib/interactive/server/session";

interface ActivityDetailViewProps {
  activity: ActivityDto;
  user: SessionUser | null;
}

export function ActivityDetailView({
  activity,
  user,
}: ActivityDetailViewProps) {
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [parish, setParish] = useState(user?.parish ?? "");
  const [attendeesCount, setAttendeesCount] = useState(1);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch(
        `/api/interactive/activities/${activity.id}/register`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            phone,
            parish,
            attendeesCount,
            notes,
          }),
        }
      );
      const data = (await res.json()) as {
        error?: string;
        registrationNumber?: string;
      };
      if (!res.ok) {
        setError(data.error || "Unable to complete registration.");
      } else {
        setConfirmation(data.registrationNumber || "CONFIRMED");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-[#f8f6f2] py-10 sm:py-14">
      <div className="jsc-container">
        <Link
          href="/interactive#activities"
          className="text-[14px] font-semibold text-[#7d1422] hover:underline"
        >
          Back to Activities
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Details Column */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#e5dfd5]">
              <Image
                src={activity.coverImage || "/images/jacobite/gallery-1.jpg"}
                alt={activity.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>

            <h1 className="mt-8 text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-[#181716] sm:text-[40px]">
              {activity.title}
            </h1>
            {activity.subtitle && (
              <p className="mt-3 text-[17px] leading-[1.6] text-[#55524d]">
                {activity.subtitle}
              </p>
            )}

            <dl className="mt-6 grid gap-4 rounded-xl border border-[#e3dcd0] bg-white p-6 sm:grid-cols-3 text-[14px]">
              <div>
                <dt className="font-semibold text-[#6a655e]">Date &amp; Time</dt>
                <dd className="mt-1 text-[#181716]">
                  {activity.eventDateText || "To be announced"}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#6a655e]">Location</dt>
                <dd className="mt-1 text-[#181716]">
                  {activity.locationName || "Church Campus"}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#6a655e]">Entry</dt>
                <dd className="mt-1 text-[#181716]">
                  {activity.isFree ? "Free" : activity.priceText || "Paid"}
                </dd>
              </div>
            </dl>

            {activity.description && (
              <div className="mt-8">
                <h2 className="text-[22px] font-bold text-[#181716]">
                  About this Activity
                </h2>
                <p className="mt-3 text-[16px] leading-[1.7] text-[#3a3835]">
                  {activity.description}
                </p>
              </div>
            )}

            {activity.whatToExpect.length > 0 && (
              <div className="mt-8 border-t border-[#dfd8cc] pt-7">
                <h2 className="text-[20px] font-bold text-[#181716]">
                  What to Expect
                </h2>
                <ul className="mt-3 space-y-2 pl-5 text-[15px] leading-[1.65] text-[#3a3835]">
                  {activity.whatToExpect.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {(activity.hostName || activity.registrationNotes) && (
              <div className="mt-8 rounded-xl border border-[#e3dcd0] bg-white p-6 text-[15px]">
                {activity.hostName && (
                  <p className="text-[#181716]">
                    <strong>Hosted by:</strong> {activity.hostName}
                    {activity.hostTitle ? `, ${activity.hostTitle}` : ""}
                  </p>
                )}
                {activity.registrationNotes && (
                  <p className="mt-2 text-[#55524d]">
                    {activity.registrationNotes}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Registration Form */}
          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-[#e3dcd0] bg-white p-6 sm:p-8">
              <h2 className="text-[22px] font-bold text-[#181716]">
                Register to Participate
              </h2>
              <p className="mt-1.5 text-[14px] text-[#55524d]">
                Open to all families, youth, and parish members.
              </p>

              {confirmation ? (
                <div className="mt-6 rounded-lg border border-[#b9dec5] bg-[#eef7f1] p-5">
                  <p className="text-[16px] font-bold text-[#1e4d2e]">
                    Registration Confirmed
                  </p>
                  <p className="mt-2 text-[14px] text-[#2c5c3c]">
                    Your registration number is{" "}
                    <strong className="font-mono">{confirmation}</strong>. We
                    look forward to welcoming you.
                  </p>
                  <Link
                    href="/interactive"
                    className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#181716] px-5 text-[13.5px] font-bold text-white hover:bg-[#7d1422]"
                  >
                    Back to Interactive
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {error && (
                    <p className="rounded-md border border-[#f0c7cc] bg-[#fdf2f3] px-4 py-2.5 text-[13.5px] text-[#7d1422]">
                      {error}
                    </p>
                  )}

                  <div>
                    <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-md border border-[#d6cec0] px-3.5 py-2.5 text-[14.5px] text-[#181716] outline-none focus:border-[#7d1422]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-md border border-[#d6cec0] px-3.5 py-2.5 text-[14.5px] text-[#181716] outline-none focus:border-[#7d1422]"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-md border border-[#d6cec0] px-3.5 py-2.5 text-[14.5px] text-[#181716] outline-none focus:border-[#7d1422]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
                        Attendees
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={attendeesCount}
                        onChange={(e) =>
                          setAttendeesCount(Number(e.target.value) || 1)
                        }
                        className="w-full rounded-md border border-[#d6cec0] px-3.5 py-2.5 text-[14.5px] text-[#181716] outline-none focus:border-[#7d1422]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
                      Home Parish
                    </label>
                    <input
                      type="text"
                      value={parish}
                      onChange={(e) => setParish(e.target.value)}
                      className="w-full rounded-md border border-[#d6cec0] px-3.5 py-2.5 text-[14.5px] text-[#181716] outline-none focus:border-[#7d1422]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
                      Notes (optional)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-md border border-[#d6cec0] px-3.5 py-2.5 text-[14.5px] text-[#181716] outline-none focus:border-[#7d1422]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-md bg-[#7d1422] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#5f0f19] disabled:opacity-60"
                  >
                    {submitting ? "Submitting..." : "Confirm Registration"}
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
