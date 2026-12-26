"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ageGroupLabel,
  challengeTypeLabel,
  type ChallengeType,
} from "@/lib/interactive/constants";

type AdminTab = "challenges" | "activities" | "slides" | "users";

interface SlideRow {
  id: number;
  title: string;
  subtitle: string | null;
  imageUrl: string;
  ctaLabel: string | null;
  ctaHref: string | null;
  displayOrder: number;
  isActive: boolean;
}

interface ActivityRow {
  id: number;
  title: string;
  subtitle: string | null;
  description: string | null;
  locationName: string | null;
  eventDateText: string | null;
  priceText: string | null;
  isFree: boolean;
  coverImage: string | null;
  hostName: string | null;
  hostTitle: string | null;
  whatToExpect: string[] | null;
  registrationNotes: string | null;
  maxParticipants: number | null;
  isActive: boolean;
}

interface RegRow {
  id: number;
  activityTitle: string;
  registrationNumber: string;
  name: string;
  email: string;
  phone: string | null;
  parish: string | null;
  attendeesCount: number;
}

interface ChallengeRow {
  id: number;
  title: string;
  description: string | null;
  coverImage: string | null;
  type: ChallengeType;
  ageGroup: "kids" | "youth" | "all";
  points: number;
  pointsPerQuestion: number;
  targetSteps: number | null;
  locationName: string | null;
  latitude: string | null;
  longitude: string | null;
  radiusMeters: number | null;
  requirePhoto: boolean;
  photoInstruction: string | null;
  verificationPrompt: string | null;
  isActive: boolean;
}

interface QuestionRow {
  id: number;
  question: string;
  options: { id: number; optionText: string; isCorrect: boolean }[];
}

interface UserRow {
  id: number;
  name: string;
  email: string;
  ageGroup: string;
  parish: string | null;
  role: string;
  totalPoints: number;
  completedChallenges: number;
}

export default function InteractiveAdminPage() {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("challenges");
  const [authorized, setAuthorized] = useState<boolean | null>(null);
  const [statusMsg, setStatusMsg] = useState("");

  const [slides, setSlides] = useState<SlideRow[]>([]);
  const [activities, setActivities] = useState<ActivityRow[]>([]);
  const [registrations, setRegistrations] = useState<RegRow[]>([]);
  const [challenges, setChallenges] = useState<ChallengeRow[]>([]);
  const [users, setUsers] = useState<UserRow[]>([]);

  // Slide form (supports linking to existing Challenge or Activity!)
  const [slideSource, setSlideSource] = useState<string>("custom");
  const [slideTitle, setSlideTitle] = useState("");
  const [slideSubtitle, setSlideSubtitle] = useState("");
  const [slideImage, setSlideImage] = useState("/images/jacobite/gallery-3.jpg");
  const [slideCtaLabel, setSlideCtaLabel] = useState("Explore");
  const [slideCtaHref, setSlideCtaHref] = useState("/interactive/challenges");

  // Activity create/edit form
  const [editingActId, setEditingActId] = useState<number | null>(null);
  const [actTitle, setActTitle] = useState("");
  const [actSubtitle, setActSubtitle] = useState("");
  const [actDesc, setActDesc] = useState("");
  const [actLocation, setActLocation] = useState("");
  const [actDate, setActDate] = useState("");
  const [actImage, setActImage] = useState("/images/jacobite/gallery-1.jpg");
  const [actHostName, setActHostName] = useState("");
  const [actHostTitle, setActHostTitle] = useState("");
  const [actExpectText, setActExpectText] = useState("");
  const [actNotes, setActNotes] = useState("");
  const [actMax, setActMax] = useState("");
  const [actIsFree, setActIsFree] = useState(true);
  const [actPrice, setActPrice] = useState("Free");

  // Challenge create/edit form
  const [editingChId, setEditingChId] = useState<number | null>(null);
  const [chTitle, setChTitle] = useState("");
  const [chDesc, setChDesc] = useState("");
  const [chType, setChType] = useState<ChallengeType>("quiz");
  const [chGroup, setChGroup] = useState<"kids" | "youth" | "all">("kids");
  const [chPoints, setChPoints] = useState(20);
  const [chPointsPerQ, setChPointsPerQ] = useState(5);
  const [chTargetSteps, setChTargetSteps] = useState(1000);
  const [chLocationName, setChLocationName] = useState("");
  const [chLat, setChLat] = useState("");
  const [chLng, setChLng] = useState("");
  const [chRadius, setChRadius] = useState(150);
  const [chRequirePhoto, setChRequirePhoto] = useState(false);
  const [chPhotoInstruction, setChPhotoInstruction] = useState("");
  const [chVerifyPrompt, setChVerifyPrompt] = useState("");
  const [chImage, setChImage] = useState("/images/jacobite/gallery-4.jpg");

  // Quiz Question Manager
  const [managingQuizId, setManagingQuizId] = useState<number | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<QuestionRow[]>([]);
  const [newQText, setNewQText] = useState("");
  const [newOptA, setNewOptA] = useState("");
  const [newOptB, setNewOptB] = useState("");
  const [newOptC, setNewOptC] = useState("");
  const [newOptD, setNewOptD] = useState("");
  const [newCorrectIdx, setNewCorrectIdx] = useState(0);

  const loadAll = useCallback(async () => {
    const [sRes, aRes, cRes, uRes] = await Promise.all([
      fetch("/api/interactive/admin/slides"),
      fetch("/api/interactive/admin/activities"),
      fetch("/api/interactive/admin/challenges"),
      fetch("/api/interactive/admin/users"),
    ]);
    if (sRes.ok) {
      const sd = (await sRes.json()) as { slides: SlideRow[] };
      setSlides(sd.slides);
    }
    if (aRes.ok) {
      const ad = (await aRes.json()) as {
        activities: ActivityRow[];
        registrations: RegRow[];
      };
      setActivities(ad.activities);
      setRegistrations(ad.registrations);
    }
    if (cRes.ok) {
      const cd = (await cRes.json()) as { challenges: ChallengeRow[] };
      setChallenges(cd.challenges);
    }
    if (uRes.ok) {
      const ud = (await uRes.json()) as { users: UserRow[] };
      setUsers(ud.users);
    }
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      const meRes = await fetch("/api/interactive/auth/me?kind=admin");
      const me = (await meRes.json()) as { user: { role: string } | null };
      if (!active) return;
      if (!me.user || me.user.role !== "admin") {
        setAuthorized(false);
        router.replace("/interactive/admin/login");
        return;
      }
      setAuthorized(true);
      await loadAll();
    })();
    return () => {
      active = false;
    };
  }, [loadAll, router]);

  async function handleLogout() {
    await fetch("/api/interactive/auth/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "admin" }),
    });
    router.push("/interactive/admin/login");
  }

  function handleSlideSourceChange(value: string) {
    setSlideSource(value);
    if (value.startsWith("challenge:")) {
      const id = Number(value.split(":")[1]);
      const c = challenges.find((x) => x.id === id);
      if (c) {
        setSlideTitle(c.title);
        setSlideSubtitle(c.description || "");
        setSlideImage(c.coverImage || "/images/jacobite/gallery-4.jpg");
        setSlideCtaLabel("Play Challenge");
        setSlideCtaHref(`/interactive/challenges/${c.id}`);
      }
    } else if (value.startsWith("activity:")) {
      const id = Number(value.split(":")[1]);
      const a = activities.find((x) => x.id === id);
      if (a) {
        setSlideTitle(a.title);
        setSlideSubtitle(a.subtitle || a.description || "");
        setSlideImage(a.coverImage || "/images/jacobite/gallery-1.jpg");
        setSlideCtaLabel("View Activity");
        setSlideCtaHref(`/interactive/activities/${a.id}`);
      }
    }
  }

  async function addSlide(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/interactive/admin/slides", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: slideTitle,
        subtitle: slideSubtitle,
        imageUrl: slideImage,
        ctaLabel: slideCtaLabel,
        ctaHref: slideCtaHref,
        displayOrder: slides.length + 1,
      }),
    });
    if (res.ok) {
      setSlideSource("custom");
      setSlideTitle("");
      setSlideSubtitle("");
      setStatusMsg("Carousel slide added.");
      void loadAll();
    }
  }

  async function deleteSlide(id: number) {
    await fetch(`/api/interactive/admin/slides?id=${id}`, { method: "DELETE" });
    setStatusMsg("Carousel slide deleted.");
    void loadAll();
  }

  function resetActivityForm() {
    setEditingActId(null);
    setActTitle("");
    setActSubtitle("");
    setActDesc("");
    setActLocation("");
    setActDate("");
    setActImage("/images/jacobite/gallery-1.jpg");
    setActHostName("");
    setActHostTitle("");
    setActExpectText("");
    setActNotes("");
    setActMax("");
    setActIsFree(true);
    setActPrice("Free");
  }

  function startEditActivity(a: ActivityRow) {
    setEditingActId(a.id);
    setActTitle(a.title);
    setActSubtitle(a.subtitle || "");
    setActDesc(a.description || "");
    setActLocation(a.locationName || "");
    setActDate(a.eventDateText || "");
    setActImage(a.coverImage || "/images/jacobite/gallery-1.jpg");
    setActHostName(a.hostName || "");
    setActHostTitle(a.hostTitle || "");
    setActExpectText(
      Array.isArray(a.whatToExpect) ? a.whatToExpect.join("\n") : ""
    );
    setActNotes(a.registrationNotes || "");
    setActMax(a.maxParticipants ? String(a.maxParticipants) : "");
    setActIsFree(a.isFree);
    setActPrice(a.priceText || "Free");
  }

  async function saveActivity(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      id: editingActId ?? undefined,
      title: actTitle,
      subtitle: actSubtitle,
      description: actDesc,
      locationName: actLocation,
      eventDateText: actDate,
      coverImage: actImage,
      hostName: actHostName,
      hostTitle: actHostTitle,
      whatToExpect: actExpectText
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
      registrationNotes: actNotes,
      maxParticipants: actMax ? Number(actMax) : null,
      isFree: actIsFree,
      priceText: actIsFree ? "Free" : actPrice,
    };

    const res = await fetch("/api/interactive/admin/activities", {
      method: editingActId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setStatusMsg(editingActId ? "Activity updated." : "Activity created.");
      resetActivityForm();
      void loadAll();
    }
  }

  async function toggleActivity(id: number, isActive: boolean) {
    await fetch("/api/interactive/admin/activities", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, isActive: !isActive }),
    });
    void loadAll();
  }

  async function deleteActivity(id: number) {
    await fetch(`/api/interactive/admin/activities?id=${id}`, {
      method: "DELETE",
    });
    setStatusMsg("Activity removed.");
    void loadAll();
  }

  function resetChallengeForm() {
    setEditingChId(null);
    setChTitle("");
    setChDesc("");
    setChType("quiz");
    setChGroup("kids");
    setChPoints(20);
    setChPointsPerQ(5);
    setChTargetSteps(1000);
    setChLocationName("");
    setChLat("");
    setChLng("");
    setChRadius(150);
    setChRequirePhoto(false);
    setChPhotoInstruction("");
    setChVerifyPrompt("");
    setChImage("/images/jacobite/gallery-4.jpg");
  }

  function startEditChallenge(c: ChallengeRow) {
    setEditingChId(c.id);
    setChTitle(c.title);
    setChDesc(c.description || "");
    setChType(c.type);
    setChGroup(c.ageGroup);
    setChPoints(c.points);
    setChPointsPerQ(c.pointsPerQuestion || 5);
    setChTargetSteps(c.targetSteps || 1000);
    setChLocationName(c.locationName || "");
    setChLat(c.latitude || "");
    setChLng(c.longitude || "");
    setChRadius(c.radiusMeters || 150);
    setChRequirePhoto(c.requirePhoto);
    setChPhotoInstruction(c.photoInstruction || "");
    setChVerifyPrompt(c.verificationPrompt || "");
    setChImage(c.coverImage || "/images/jacobite/gallery-4.jpg");
  }

  async function saveChallenge(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      id: editingChId ?? undefined,
      title: chTitle,
      description: chDesc,
      type: chType,
      ageGroup: chGroup,
      points: chPoints,
      pointsPerQuestion: chPointsPerQ,
      targetSteps: chTargetSteps,
      locationName: chLocationName,
      latitude: chLat,
      longitude: chLng,
      radiusMeters: chRadius,
      requirePhoto: chRequirePhoto || chType === "photo",
      photoInstruction: chPhotoInstruction,
      verificationPrompt: chVerifyPrompt,
      coverImage: chImage,
    };

    const res = await fetch("/api/interactive/admin/challenges", {
      method: editingChId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setStatusMsg(editingChId ? "Challenge updated." : "Challenge created.");
      resetChallengeForm();
      void loadAll();
    }
  }

  async function openQuizManager(challengeId: number) {
    setManagingQuizId(challengeId);
    const res = await fetch(
      `/api/interactive/admin/challenges/${challengeId}/questions`
    );
    if (res.ok) {
      const data = (await res.json()) as { questions: QuestionRow[] };
      setQuizQuestions(data.questions);
    }
  }

  async function addQuizQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!managingQuizId) return;
    const options = [newOptA, newOptB, newOptC, newOptD]
      .map((text, idx) => ({ text: text.trim(), isCorrect: idx === newCorrectIdx }))
      .filter((o) => o.text);
    const res = await fetch(
      `/api/interactive/admin/challenges/${managingQuizId}/questions`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: newQText, options }),
      }
    );
    if (res.ok) {
      setNewQText("");
      setNewOptA("");
      setNewOptB("");
      setNewOptC("");
      setNewOptD("");
      setNewCorrectIdx(0);
      setStatusMsg("Quiz question added.");
      void openQuizManager(managingQuizId);
    }
  }

  async function deleteQuizQuestion(questionId: number) {
    if (!managingQuizId) return;
    await fetch(
      `/api/interactive/admin/challenges/${managingQuizId}/questions?questionId=${questionId}`,
      { method: "DELETE" }
    );
    void openQuizManager(managingQuizId);
  }

  async function toggleChallenge(id: number, isActive: boolean) {
    await fetch("/api/interactive/admin/challenges", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, isActive: !isActive }),
    });
    void loadAll();
  }

  async function deleteChallenge(id: number) {
    await fetch(`/api/interactive/admin/challenges?id=${id}`, {
      method: "DELETE",
    });
    if (managingQuizId === id) setManagingQuizId(null);
    setStatusMsg("Challenge removed.");
    void loadAll();
  }

  if (authorized === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f1ec] text-[15px] text-[#55524d]">
        Loading admin panel...
      </div>
    );
  }
  if (!authorized) return null;

  const NAV_ITEMS: { id: AdminTab; label: string; count: number }[] = [
    { id: "challenges", label: "Challenges", count: challenges.length },
    { id: "activities", label: "Activities", count: activities.length },
    { id: "slides", label: "Carousel", count: slides.length },
    { id: "users", label: "Members", count: users.length },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f1ec] text-[#181716]">
      {/* Standalone Left Admin Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between bg-[#181716] text-white md:flex">
        <div>
          <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/jacobite/jschurch.png"
              alt="Jacobite Syriac Orthodox Church"
              width={36}
              height={36}
              className="h-9 w-9 rounded bg-white p-0.5 object-contain"
            />
            <div>
              <p className="text-[13.5px] font-extrabold uppercase tracking-[0.04em]">
                Interactive
              </p>
              <p className="text-[11px] text-white/60">Admin Panel</p>
            </div>
          </div>

          <nav className="space-y-1 p-4" aria-label="Admin sections">
            {NAV_ITEMS.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTab(item.id);
                    setStatusMsg("");
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-4 py-2.5 text-[14px] font-semibold transition-colors ${
                    active
                      ? "bg-[#7d1422] text-white"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-white/10 text-white/70"
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-white/10 p-4">
          <Link
            href="/interactive"
            className="flex min-h-[40px] w-full items-center justify-center rounded-lg border border-white/20 px-4 text-[13px] font-semibold text-white transition-colors hover:bg-white/10"
          >
            Open Interactive Site
          </Link>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="flex min-h-[40px] w-full cursor-pointer items-center justify-center rounded-lg bg-white/10 px-4 text-[13px] font-semibold text-white/85 transition-colors hover:bg-white/20 hover:text-white"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e3dcd0] bg-white px-5 py-4 sm:px-8">
          <div>
            <h1 className="text-[22px] font-bold text-[#181716]">
              {NAV_ITEMS.find((n) => n.id === tab)?.label}
            </h1>
            <p className="text-[13px] text-[#6a655e]">
              Create, edit, and manage Interactive content
            </p>
          </div>
          <div className="flex gap-2 md:hidden">
            <Link
              href="/interactive"
              className="rounded-lg border border-[#d6cec0] px-3 py-1.5 text-[12.5px] font-semibold"
            >
              User Site
            </Link>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="rounded-lg bg-[#181716] px-3 py-1.5 text-[12.5px] font-semibold text-white"
            >
              Sign Out
            </button>
          </div>
        </header>

        <div className="flex gap-1 overflow-x-auto border-b border-[#e3dcd0] bg-white px-4 py-2 md:hidden">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setStatusMsg("");
              }}
              className={`shrink-0 rounded-md px-3 py-1.5 text-[13px] font-semibold ${
                tab === item.id ? "bg-[#7d1422] text-white" : "text-[#55524d]"
              }`}
            >
              {item.label} ({item.count})
            </button>
          ))}
        </div>

        <main className="flex-1 p-5 sm:p-8">
          <div className="mx-auto max-w-[1280px] space-y-6">
            {statusMsg && (
              <p className="rounded-lg border border-[#b9dec5] bg-[#eef7f1] px-4 py-2.5 text-[14px] text-[#1e4d2e]">
                {statusMsg}
              </p>
            )}

            {/* CHALLENGES TAB */}
            {tab === "challenges" && (
              <div className="space-y-8">
                <div className="grid gap-8 lg:grid-cols-12">
                  <form
                    onSubmit={saveChallenge}
                    className="space-y-3.5 rounded-2xl border border-[#e3dcd0] bg-white p-6 lg:col-span-5"
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="text-[19px] font-bold text-[#181716]">
                        {editingChId ? "Edit Challenge" : "Create Challenge"}
                      </h2>
                      {editingChId && (
                        <button
                          type="button"
                          onClick={resetChallengeForm}
                          className="cursor-pointer text-[13px] font-semibold text-[#7d1422]"
                        >
                          Cancel Edit
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="Challenge Title"
                      value={chTitle}
                      onChange={(e) => setChTitle(e.target.value)}
                      className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                    />
                    <textarea
                      rows={2}
                      placeholder="Description"
                      value={chDesc}
                      onChange={(e) => setChDesc(e.target.value)}
                      className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                    />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <select
                        value={chType}
                        onChange={(e) =>
                          setChType(e.target.value as ChallengeType)
                        }
                        className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                      >
                        <option value="quiz">Quiz</option>
                        <option value="location">Location (GPS)</option>
                        <option value="pedometer">Step Counter</option>
                        <option value="photo">Photo (Camera 300x300)</option>
                      </select>
                      <select
                        value={chGroup}
                        onChange={(e) =>
                          setChGroup(
                            e.target.value as "kids" | "youth" | "all"
                          )
                        }
                        className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                      >
                        <option value="kids">Kids (under 13)</option>
                        <option value="youth">Youth (13+)</option>
                        <option value="all">Kids &amp; Youth</option>
                      </select>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="number"
                        min={1}
                        value={chPoints}
                        onChange={(e) => setChPoints(Number(e.target.value))}
                        placeholder="Total Points"
                        className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                      />
                      <input
                        type="text"
                        value={chImage}
                        onChange={(e) => setChImage(e.target.value)}
                        placeholder="Cover image URL"
                        className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                      />
                    </div>

                    {chType === "quiz" && (
                      <input
                        type="number"
                        min={1}
                        value={chPointsPerQ}
                        onChange={(e) => setChPointsPerQ(Number(e.target.value))}
                        placeholder="Points per correct answer"
                        className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                      />
                    )}

                    {chType === "pedometer" && (
                      <input
                        type="number"
                        min={10}
                        value={chTargetSteps}
                        onChange={(e) =>
                          setChTargetSteps(Number(e.target.value))
                        }
                        placeholder="Target Steps"
                        className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                      />
                    )}

                    {chType === "location" && (
                      <div className="space-y-2.5">
                        <input
                          type="text"
                          placeholder="Location Name"
                          value={chLocationName}
                          onChange={(e) => setChLocationName(e.target.value)}
                          className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                        />
                        <div className="grid gap-2 sm:grid-cols-3">
                          <input
                            type="text"
                            placeholder="Latitude"
                            value={chLat}
                            onChange={(e) => setChLat(e.target.value)}
                            className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[13.5px]"
                          />
                          <input
                            type="text"
                            placeholder="Longitude"
                            value={chLng}
                            onChange={(e) => setChLng(e.target.value)}
                            className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[13.5px]"
                          />
                          <input
                            type="number"
                            placeholder="Radius (m)"
                            value={chRadius}
                            onChange={(e) =>
                              setChRadius(Number(e.target.value))
                            }
                            className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[13.5px]"
                          />
                        </div>
                        <label className="flex items-center gap-2 text-[13.5px]">
                          <input
                            type="checkbox"
                            checked={chRequirePhoto}
                            onChange={(e) =>
                              setChRequirePhoto(e.target.checked)
                            }
                          />
                          Require proof camera photo after arrival
                        </label>
                      </div>
                    )}

                    {(chType === "photo" ||
                      (chType === "location" && chRequirePhoto)) && (
                      <div className="space-y-2">
                        <input
                          type="text"
                          placeholder="Photo instruction shown to user"
                          value={chPhotoInstruction}
                          onChange={(e) =>
                            setChPhotoInstruction(e.target.value)
                          }
                          className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                        />
                        <input
                          type="text"
                          placeholder="Hidden backend check prompt (never shown)"
                          value={chVerifyPrompt}
                          onChange={(e) => setChVerifyPrompt(e.target.value)}
                          className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-5 text-[14px] font-bold text-white hover:bg-[#5f0f19]"
                    >
                      {editingChId ? "Update Challenge" : "Save Challenge"}
                    </button>
                  </form>

                  <div className="space-y-3 lg:col-span-7">
                    {challenges.map((c) => (
                      <div
                        key={c.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e3dcd0] bg-white p-5"
                      >
                        <div>
                          <p className="text-[16px] font-bold text-[#181716]">
                            {c.title}
                          </p>
                          <p className="mt-0.5 text-[13px] text-[#6a655e]">
                            {challengeTypeLabel(c.type)} &middot;{" "}
                            {ageGroupLabel(c.ageGroup)} &middot; {c.points} pts
                            &middot; {c.isActive ? "Active" : "Hidden"}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => startEditChallenge(c)}
                            className="cursor-pointer rounded-lg border border-[#d6cec0] px-3 py-1.5 text-[13px] font-semibold hover:border-[#7d1422]"
                          >
                            Edit
                          </button>
                          {c.type === "quiz" && (
                            <button
                              type="button"
                              onClick={() => void openQuizManager(c.id)}
                              className="cursor-pointer rounded-lg border border-[#7d1422]/40 bg-[#faf1f2] px-3 py-1.5 text-[13px] font-semibold text-[#7d1422]"
                            >
                              Questions
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              void toggleChallenge(c.id, c.isActive)
                            }
                            className="cursor-pointer rounded-lg border border-[#d6cec0] px-3 py-1.5 text-[13px] font-semibold"
                          >
                            {c.isActive ? "Hide" : "Show"}
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteChallenge(c.id)}
                            className="cursor-pointer rounded-lg border border-[#f0c7cc] px-3 py-1.5 text-[13px] font-semibold text-[#7d1422]"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inline Quiz Question Editor */}
                {managingQuizId && (
                  <div className="rounded-2xl border border-[#e3dcd0] bg-white p-6">
                    <div className="flex items-center justify-between border-b border-[#ece7de] pb-4">
                      <h2 className="text-[19px] font-bold text-[#181716]">
                        Quiz Questions Editor (Challenge #{managingQuizId})
                      </h2>
                      <button
                        type="button"
                        onClick={() => setManagingQuizId(null)}
                        className="cursor-pointer text-[13px] font-semibold text-[#6a655e] hover:text-[#181716]"
                      >
                        Close
                      </button>
                    </div>

                    <div className="mt-6 grid gap-8 lg:grid-cols-12">
                      <form
                        onSubmit={addQuizQuestion}
                        className="space-y-3 lg:col-span-5"
                      >
                        <input
                          type="text"
                          required
                          placeholder="Question text"
                          value={newQText}
                          onChange={(e) => setNewQText(e.target.value)}
                          className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                        />
                        <input
                          type="text"
                          required
                          placeholder="Option A"
                          value={newOptA}
                          onChange={(e) => setNewOptA(e.target.value)}
                          className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[13.5px]"
                        />
                        <input
                          type="text"
                          required
                          placeholder="Option B"
                          value={newOptB}
                          onChange={(e) => setNewOptB(e.target.value)}
                          className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[13.5px]"
                        />
                        <input
                          type="text"
                          placeholder="Option C (optional)"
                          value={newOptC}
                          onChange={(e) => setNewOptC(e.target.value)}
                          className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[13.5px]"
                        />
                        <input
                          type="text"
                          placeholder="Option D (optional)"
                          value={newOptD}
                          onChange={(e) => setNewOptD(e.target.value)}
                          className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[13.5px]"
                        />
                        <select
                          value={newCorrectIdx}
                          onChange={(e) =>
                            setNewCorrectIdx(Number(e.target.value))
                          }
                          className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[13.5px]"
                        >
                          <option value={0}>Correct: Option A</option>
                          <option value={1}>Correct: Option B</option>
                          <option value={2}>Correct: Option C</option>
                          <option value={3}>Correct: Option D</option>
                        </select>
                        <button
                          type="submit"
                          className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-5 text-[14px] font-bold text-white"
                        >
                          Add Question
                        </button>
                      </form>

                      <div className="space-y-3 lg:col-span-7">
                        {quizQuestions.map((q) => (
                          <div
                            key={q.id}
                            className="rounded-xl border border-[#ece7de] bg-[#f8f6f2] p-4"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <p className="text-[15px] font-bold text-[#181716]">
                                {q.question}
                              </p>
                              <button
                                type="button"
                                onClick={() => void deleteQuizQuestion(q.id)}
                                className="shrink-0 cursor-pointer text-[12.5px] font-semibold text-[#7d1422]"
                              >
                                Remove
                              </button>
                            </div>
                            <ul className="mt-2 space-y-1 text-[13.5px]">
                              {q.options.map((o) => (
                                <li
                                  key={o.id}
                                  className={
                                    o.isCorrect
                                      ? "font-bold text-[#1e5c33]"
                                      : "text-[#55524d]"
                                  }
                                >
                                  {o.optionText}
                                  {o.isCorrect ? " (Correct)" : ""}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ACTIVITIES TAB */}
            {tab === "activities" && (
              <div className="space-y-8">
                <div className="grid gap-8 lg:grid-cols-12">
                  <form
                    onSubmit={saveActivity}
                    className="space-y-3 rounded-2xl border border-[#e3dcd0] bg-white p-6 lg:col-span-5"
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="text-[19px] font-bold text-[#181716]">
                        {editingActId ? "Edit Activity" : "Create Activity"}
                      </h2>
                      {editingActId && (
                        <button
                          type="button"
                          onClick={resetActivityForm}
                          className="cursor-pointer text-[13px] font-semibold text-[#7d1422]"
                        >
                          Cancel Edit
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="Activity Title"
                      value={actTitle}
                      onChange={(e) => setActTitle(e.target.value)}
                      className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                    />
                    <input
                      type="text"
                      placeholder="Subtitle"
                      value={actSubtitle}
                      onChange={(e) => setActSubtitle(e.target.value)}
                      className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                    />
                    <textarea
                      rows={3}
                      placeholder="Full description"
                      value={actDesc}
                      onChange={(e) => setActDesc(e.target.value)}
                      className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                    />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Location"
                        value={actLocation}
                        onChange={(e) => setActLocation(e.target.value)}
                        className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                      />
                      <input
                        type="text"
                        placeholder="Date & time"
                        value={actDate}
                        onChange={(e) => setActDate(e.target.value)}
                        className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                      />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Host Name"
                        value={actHostName}
                        onChange={(e) => setActHostName(e.target.value)}
                        className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                      />
                      <input
                        type="text"
                        placeholder="Host Role / Title"
                        value={actHostTitle}
                        onChange={(e) => setActHostTitle(e.target.value)}
                        className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                      />
                    </div>
                    <textarea
                      rows={3}
                      placeholder="What to expect (one item per line)"
                      value={actExpectText}
                      onChange={(e) => setActExpectText(e.target.value)}
                      className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                    />
                    <input
                      type="text"
                      placeholder="Registration notes"
                      value={actNotes}
                      onChange={(e) => setActNotes(e.target.value)}
                      className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                    />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Cover image URL"
                        value={actImage}
                        onChange={(e) => setActImage(e.target.value)}
                        className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                      />
                      <input
                        type="number"
                        placeholder="Max participants"
                        value={actMax}
                        onChange={(e) => setActMax(e.target.value)}
                        className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 text-[14px]">
                        <input
                          type="checkbox"
                          checked={actIsFree}
                          onChange={(e) => setActIsFree(e.target.checked)}
                        />
                        Free Event
                      </label>
                      {!actIsFree && (
                        <input
                          type="text"
                          placeholder="Fee (e.g. ₹250)"
                          value={actPrice}
                          onChange={(e) => setActPrice(e.target.value)}
                          className="flex-1 rounded-lg border border-[#d6cec0] px-3 py-1.5 text-[14px]"
                        />
                      )}
                    </div>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-5 text-[14px] font-bold text-white hover:bg-[#5f0f19]"
                    >
                      {editingActId ? "Update Activity" : "Save Activity"}
                    </button>
                  </form>

                  <div className="space-y-3 lg:col-span-7">
                    {activities.map((a) => (
                      <div
                        key={a.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e3dcd0] bg-white p-5"
                      >
                        <div>
                          <p className="text-[16px] font-bold text-[#181716]">
                            {a.title}
                          </p>
                          <p className="mt-0.5 text-[13px] text-[#6a655e]">
                            {a.eventDateText || "Date TBA"} &middot;{" "}
                            {a.locationName || "Church"} &middot;{" "}
                            {a.isActive ? "Open" : "Hidden"}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => startEditActivity(a)}
                            className="cursor-pointer rounded-lg border border-[#d6cec0] px-3 py-1.5 text-[13px] font-semibold hover:border-[#7d1422]"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              void toggleActivity(a.id, a.isActive)
                            }
                            className="cursor-pointer rounded-lg border border-[#d6cec0] px-3 py-1.5 text-[13px] font-semibold"
                          >
                            {a.isActive ? "Hide" : "Show"}
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteActivity(a.id)}
                            className="cursor-pointer rounded-lg border border-[#f0c7cc] px-3 py-1.5 text-[13px] font-semibold text-[#7d1422]"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#e3dcd0] bg-white p-6">
                  <h2 className="text-[19px] font-bold text-[#181716]">
                    Activity Registrations ({registrations.length})
                  </h2>
                  {registrations.length === 0 ? (
                    <p className="mt-3 text-[14px] text-[#55524d]">
                      No registrations yet.
                    </p>
                  ) : (
                    <div className="mt-4 divide-y divide-[#ece7de]">
                      {registrations.map((r) => (
                        <div
                          key={r.id}
                          className="flex flex-wrap justify-between gap-3 py-3 text-[14px]"
                        >
                          <div>
                            <strong className="text-[#181716]">{r.name}</strong>{" "}
                            ({r.attendeesCount}) — {r.activityTitle}
                            <p className="text-[13px] text-[#6a655e]">
                              {r.email}
                              {r.phone ? ` · ${r.phone}` : ""}
                              {r.parish ? ` · ${r.parish}` : ""}
                            </p>
                          </div>
                          <span className="font-mono text-[13px] font-semibold text-[#7d1422]">
                            {r.registrationNumber}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* CAROUSEL TAB (Feature existing Challenges / Activities like Keeku!) */}
            {tab === "slides" && (
              <div className="grid gap-8 lg:grid-cols-12">
                <form
                  onSubmit={addSlide}
                  className="space-y-3.5 rounded-2xl border border-[#e3dcd0] bg-white p-6 lg:col-span-5"
                >
                  <h2 className="text-[19px] font-bold text-[#181716]">
                    Add Carousel Feature
                  </h2>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#55524d]">
                      Feature an Existing Challenge or Activity
                    </label>
                    <select
                      value={slideSource}
                      onChange={(e) => handleSlideSourceChange(e.target.value)}
                      className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                    >
                      <option value="custom">Custom Slide</option>
                      <optgroup label="Challenges">
                        {challenges.map((c) => (
                          <option key={c.id} value={`challenge:${c.id}`}>
                            {c.title} ({challengeTypeLabel(c.type)})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Activities">
                        {activities.map((a) => (
                          <option key={a.id} value={`activity:${a.id}`}>
                            {a.title}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Headline"
                    value={slideTitle}
                    onChange={(e) => setSlideTitle(e.target.value)}
                    className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                  />
                  <textarea
                    rows={2}
                    placeholder="Subtitle"
                    value={slideSubtitle}
                    onChange={(e) => setSlideSubtitle(e.target.value)}
                    className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Image URL"
                    value={slideImage}
                    onChange={(e) => setSlideImage(e.target.value)}
                    className="w-full rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Button Label"
                      value={slideCtaLabel}
                      onChange={(e) => setSlideCtaLabel(e.target.value)}
                      className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                    />
                    <input
                      type="text"
                      placeholder="Button Link"
                      value={slideCtaHref}
                      onChange={(e) => setSlideCtaHref(e.target.value)}
                      className="rounded-lg border border-[#d6cec0] px-3 py-2 text-[14px]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-5 text-[14px] font-bold text-white"
                  >
                    Add to Carousel
                  </button>
                </form>
                <div className="space-y-3 lg:col-span-7">
                  {slides.map((s) => (
                    <div
                      key={s.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e3dcd0] bg-white p-5"
                    >
                      <div>
                        <p className="text-[16px] font-bold text-[#181716]">
                          {s.title}
                        </p>
                        <p className="text-[13px] text-[#6a655e]">
                          Links to: {s.ctaHref || "None"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void deleteSlide(s.id)}
                        className="cursor-pointer rounded-lg border border-[#f0c7cc] px-3 py-1.5 text-[13px] font-semibold text-[#7d1422]"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MEMBERS TAB */}
            {tab === "users" && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {users.map((u) => (
                  <div
                    key={u.id}
                    className="rounded-2xl border border-[#e3dcd0] bg-white p-5"
                  >
                    <p className="text-[16px] font-bold text-[#181716]">
                      {u.name}
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-[#6a655e]">
                      {u.email}
                    </p>
                    <p className="mt-2 text-[13.5px] text-[#3a3835]">
                      Group: <strong>{ageGroupLabel(u.ageGroup)}</strong>
                      {u.parish ? ` · ${u.parish}` : ""}
                    </p>
                    <p className="mt-1 text-[14px] font-bold text-[#7d1422]">
                      {u.totalPoints} pts &middot; {u.completedChallenges}{" "}
                      completed
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
