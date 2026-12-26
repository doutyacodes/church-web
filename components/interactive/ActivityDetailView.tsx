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
  const [participantNames, setParticipantNames] = useState<string[]>([
    user?.name ?? "",
  ]);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<string | null>(null);

  function updateAttendees(count: number) {
    const safe = Math.max(1, Math.min(10, count || 1));
    setAttendeesCount(safe);
    setParticipantNames((prev) => {
      const next = [...prev];
      while (next.length < safe) next.push("");
      return next.slice(0, safe);
    });
  }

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
            participantNames: participantNames.filter((n) => n.trim()),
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
          href="/interactive/activities"
          className="text-[14px] font-semibold text-[#7d1422] hover:underline"
        >
          Back to All Activities
        </Link>

        {/* Hero Banner */}
        <div className="relative mt-5 aspect-[21/9] min-h-[260px] w-full overflow-hidden rounded-2xl bg-[#181716] shadow-[0_12px_30px_rgba(24,23,22,0.12)]">
          <Image
            src={activity.coverImage || "/images/jacobite/gallery-1.jpg"}
            alt={activity.title}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#12100f]/92 via-[#12100f]/45 to-transparent"
          />
          <div className="absolute bottom-6 left-6 right-6 text-white sm:bottom-8 sm:left-8 sm:right-8">
            <div className="flex flex-wrap gap-2 text-[11.5px] font-bold uppercase tracking-[0.04em]">
              <span className="rounded-md bg-[#7d1422] px-2.5 py-1">
                {activity.isFree ? "Free Event" : activity.priceText || "Paid"}
              </span>
              {activity.locationName && (
                <span className="rounded-md bg-black/55 px-2.5 py-1 backdrop-blur-sm">
                  {activity.locationName}
                </span>
              )}
            </div>
            <h1 className="mt-3 max-w-[780px] text-[28px] font-bold leading-[1.12] tracking-[-0.02em] sm:text-[42px]">
              {activity.title}
            </h1>
            {activity.subtitle && (
              <p className="mt-2 max-w-[660px] text-[15.5px] text-white/90 sm:text-[17px]">
                {activity.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Details Column */}
          <div className="space-y-8 lg:col-span-7">
            {/* Key Event Info */}
            <dl className="grid gap-5 rounded-2xl border border-[#e3dcd0] bg-white p-6 sm:grid-cols-3 text-[14px]">
              <div>
                <dt className="font-semibold text-[#6a655e]">Date &amp; Time</dt>
                <dd className="mt-1 font-bold text-[#181716]">
                  {activity.eventDateText || "To be announced"}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#6a655e]">Venue</dt>
                <dd className="mt-1 font-bold text-[#181716]">
                  {activity.locationName || "Church Campus"}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#6a655e]">Capacity</dt>
                <dd className="mt-1 font-bold text-[#181716]">
                  {activity.maxParticipants
                    ? `${activity.maxParticipants} participants`
                    : "Open registration"}
                </dd>
              </div>
            </dl>

            {/* About */}
            {activity.description && (
              <section className="rounded-2xl border border-[#e3dcd0] bg-white p-6 sm:p-8">
                <h2 className="text-[22px] font-bold text-[#181716]">
                  About this Activity
                </h2>
                <p className="mt-3 whitespace-pre-line text-[15.5px] leading-[1.72] text-[#3a3835]">
                  {activity.description}
                </p>
              </section>
            )}

            {/* What You Will Get / Expect */}
            {activity.whatToExpect.length > 0 && (
              <section className="rounded-2xl border border-[#e3dcd0] bg-white p-6 sm:p-8">
                <h2 className="text-[22px] font-bold text-[#181716]">
                  What to Expect
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {activity.whatToExpect.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-[#ece6db] bg-[#f8f6f2] p-4 text-[14.5px] font-medium text-[#2a2825]"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Host Card */}
            {(activity.hostName || activity.registrationNotes) && (
              <section className="rounded-2xl border border-[#e3dcd0] bg-white p-6 sm:p-8">
                <h2 className="text-[20px] font-bold text-[#181716]">
                  Hosted By &amp; Notes
                </h2>
                {activity.hostName && (
                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#7d1422] text-[18px] font-bold text-white">
                      {activity.hostName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-[16px] font-bold text-[#181716]">
                        {activity.hostName}
                      </p>
                      {activity.hostTitle && (
                        <p className="text-[13.5px] text-[#6a655e]">
                          {activity.hostTitle}
                        </p>
                      )}
                    </div>
                  </div>
                )}
                {activity.registrationNotes && (
                  <p className="mt-4 border-t border-[#ece7de] pt-4 text-[14.5px] leading-[1.65] text-[#55524d]">
                    {activity.registrationNotes}
                  </p>
                )}
              </section>
            )}
          </div>

          {/* Right Registration Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#e3dcd0] bg-white p-6 sm:p-8 shadow-[0_8px_24px_rgba(24,23,22,0.06)]">
              <h2 className="text-[22px] font-bold text-[#181716]">
                Register to Participate
              </h2>
              <p className="mt-1 text-[14px] text-[#6a655e]">
                {activity.isFree
                  ? "Free entry for all parish families and members."
                  : `Fee: ${activity.priceText || "Paid event"}`}
              </p>

              {confirmation ? (
                <div className="mt-6 rounded-xl border border-[#b9dec5] bg-[#eef7f1] p-6 text-center">
                  <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#28633b]">
                    Registration Pass
                  </p>
                  <p className="mt-1 font-mono text-[22px] font-bold text-[#184426]">
                    {confirmation}
                  </p>
                  <p className="mt-2 text-[14px] text-[#285739]">
                    Registered for <strong>{activity.title}</strong> (
                    {attendeesCount}{" "}
                    {attendeesCount === 1 ? "attendee" : "attendees"}).
                  </p>
                  <Link
                    href="/interactive/activities"
                    className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#1e4d2e] px-5 text-[14px] font-bold text-white"
                  >
                    Browse More Activities
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {error && (
                    <p className="rounded-lg border border-[#f0c7cc] bg-[#fdf2f3] px-4 py-2.5 text-[13.5px] text-[#7d1422]">
                      {error}
                    </p>
                  )}

                  <div>
                    <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
                      Contact Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-[#d6cec0] px-3.5 py-2.5 text-[14.5px] text-[#181716] outline-none focus:border-[#7d1422]"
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
                      className="w-full rounded-lg border border-[#d6cec0] px-3.5 py-2.5 text-[14.5px] text-[#181716] outline-none focus:border-[#7d1422]"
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
                        className="w-full rounded-lg border border-[#d6cec0] px-3.5 py-2.5 text-[14.5px] text-[#181716] outline-none focus:border-[#7d1422]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
                        Attendees
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={attendeesCount}
                        onChange={(e) =>
                          updateAttendees(Number(e.target.value))
                        }
                        className="w-full rounded-lg border border-[#d6cec0] px-3.5 py-2.5 text-[14.5px] text-[#181716] outline-none focus:border-[#7d1422]"
                      />
                    </div>
                  </div>

                  {attendeesCount > 1 && (
                    <div className="space-y-2 rounded-xl border border-[#ece6db] bg-[#f8f6f2] p-4">
                      <p className="text-[12.5px] font-bold text-[#181716]">
                        Participant Names
                      </p>
                      {participantNames.map((pn, i) => (
                        <input
                          key={i}
                          type="text"
                          placeholder={`Participant ${i + 1} name`}
                          value={pn}
                          onChange={(e) => {
                            const val = e.target.value;
                            setParticipantNames((prev) =>
                              prev.map((item, idx) => (idx === i ? val : item))
                            );
                          }}
                          className="w-full rounded-md border border-[#d6cec0] bg-white px-3 py-2 text-[13.5px]"
                        />
                      ))}
                    </div>
                  )}

                  <div>
                    <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
                      Home Parish
                    </label>
                    <input
                      type="text"
                      value={parish}
                      onChange={(e) => setParish(e.target.value)}
                      className="w-full rounded-lg border border-[#d6cec0] px-3.5 py-2.5 text-[14.5px] text-[#181716] outline-none focus:border-[#7d1422]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
                      Notes (optional)
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-lg border border-[#d6cec0] px-3.5 py-2.5 text-[14.5px] text-[#181716] outline-none focus:border-[#7d1422]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#5f0f19] disabled:opacity-60"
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
