"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ageGroupLabel,
  challengeTypeLabel,
} from "@/lib/interactive/constants";
import type { SessionUser } from "@/lib/interactive/server/session";

interface ChallengeRunnerProps {
  challenge: {
    id: number;
    title: string;
    description: string | null;
    coverImage: string | null;
    type: "quiz" | "location" | "pedometer" | "photo";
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
  };
  questions: {
    id: number;
    question: string;
    options: { id: number; optionText: string }[];
  }[];
  initialProgress: {
    status: "in_progress" | "completed";
    currentStep: number;
    pointsEarned: number;
    lastFeedback: string | null;
  } | null;
  user: SessionUser | null;
}

export function ChallengeRunnerView({
  challenge,
  questions,
  initialProgress,
  user,
}: ChallengeRunnerProps) {
  const [completed, setCompleted] = useState(
    initialProgress?.status === "completed"
  );
  const [pointsEarned, setPointsEarned] = useState(
    initialProgress?.pointsEarned ?? 0
  );
  const [feedback, setFeedback] = useState(initialProgress?.lastFeedback ?? "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Quiz state
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answerResult, setAnswerResult] = useState<{
    isCorrect: boolean;
    correctOptionId: number | null;
  } | null>(null);

  // Pedometer state
  const targetSteps = challenge.targetSteps || 500;
  const [steps, setSteps] = useState(initialProgress?.currentStep ?? 0);
  const [trackingSteps, setTrackingSteps] = useState(false);
  const lastAccelRef = useRef<number>(0);

  // Photo state
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  // Live motion step counter
  useEffect(() => {
    if (!trackingSteps) return;
    const handleMotion = (event: DeviceMotionEvent) => {
      const acc = event.accelerationIncludingGravity;
      if (!acc) return;
      const mag = Math.sqrt(
        (acc.x ?? 0) ** 2 + (acc.y ?? 0) ** 2 + (acc.z ?? 0) ** 2
      );
      if (Math.abs(mag - lastAccelRef.current) > 12) {
        setSteps((prev) => prev + 1);
      }
      lastAccelRef.current = mag;
    };
    window.addEventListener("devicemotion", handleMotion);
    return () => window.removeEventListener("devicemotion", handleMotion);
  }, [trackingSteps]);

  // Quiz auto-advance timer ref
  const advanceTimerRef = useRef<number | null>(null);
  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
    };
  }, []);

  async function submitQuizAnswer() {
    const q = questions[qIndex];
    if (!q || !selectedOption) return;
    setError("");
    setBusy(true);
    try {
      const res = await fetch(
        `/api/interactive/challenges/${challenge.id}/progress`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "quiz_answer",
            questionId: q.id,
            optionId: selectedOption,
            questionIndex: qIndex,
          }),
        }
      );
      const data = (await res.json()) as {
        error?: string;
        isCorrect?: boolean;
        correctOptionId?: number | null;
        totalPointsEarned?: number;
        isCompleted?: boolean;
      };
      if (!res.ok) {
        setError(data.error || "Unable to submit answer.");
      } else {
        setAnswerResult({
          isCorrect: Boolean(data.isCorrect),
          correctOptionId: data.correctOptionId ?? null,
        });
        setPointsEarned(data.totalPointsEarned ?? pointsEarned);
        if (data.isCompleted) {
          advanceTimerRef.current = window.setTimeout(() => {
            setCompleted(true);
          }, 1100);
        } else if (qIndex + 1 < questions.length) {
          advanceTimerRef.current = window.setTimeout(() => {
            setQIndex((prev) => prev + 1);
            setSelectedOption(null);
            setAnswerResult(null);
          }, 1100);
        }
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function syncSteps(completeNow = false) {
    setError("");
    setBusy(true);
    try {
      const res = await fetch(
        `/api/interactive/challenges/${challenge.id}/progress`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: completeNow ? "pedometer_complete" : "pedometer_update",
            steps,
          }),
        }
      );
      const data = (await res.json()) as {
        error?: string;
        currentStep?: number;
        isCompleted?: boolean;
        pointsEarned?: number;
      };
      if (!res.ok) {
        setError(data.error || "Unable to save steps.");
      } else {
        setSteps(data.currentStep ?? steps);
        if (data.isCompleted) {
          setCompleted(true);
          setPointsEarned(data.pointsEarned ?? challenge.points);
          setFeedback("Step goal reached! Your points have been added to your profile.");
        } else {
          setFeedback(`Progress saved: ${data.currentStep ?? steps} / ${targetSteps} steps.`);
        }
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function verifyLocation() {
    setError("");
    if (!navigator.geolocation) {
      setError(
        "Your browser does not support GPS location. Please open this challenge on a mobile device with location enabled."
      );
      return;
    }
    setBusy(true);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(
            `/api/interactive/challenges/${challenge.id}/progress`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                action: "location_verify",
                latitude: pos.coords.latitude,
                longitude: pos.coords.longitude,
              }),
            }
          );
          const data = (await res.json()) as {
            error?: string;
            isCompleted?: boolean;
            pointsEarned?: number;
            feedback?: string;
          };
          if (!res.ok) {
            setError(data.error || "Location check failed.");
          } else {
            setFeedback(data.feedback || "");
            if (data.isCompleted) {
              setCompleted(true);
              setPointsEarned(data.pointsEarned ?? challenge.points);
            }
          }
        } catch {
          setError("Network error. Please try again.");
        } finally {
          setBusy(false);
        }
      },
      () => {
        setBusy(false);
        setError(
          "Location access is required to complete this challenge. Please allow GPS permission in your browser settings and try again."
        );
      },
      { enableHighAccuracy: true, timeout: 12000 }
    );
  }

  async function submitPhoto(e: React.FormEvent) {
    e.preventDefault();
    if (!photoFile) {
      setError("Please select a photo first.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const formData = new FormData();
      formData.append("photo", photoFile);
      const res = await fetch(
        `/api/interactive/challenges/${challenge.id}/progress`,
        {
          method: "POST",
          body: formData,
        }
      );
      const data = (await res.json()) as {
        error?: string;
        isValid?: boolean;
        isCompleted?: boolean;
        pointsEarned?: number;
        feedback?: string;
      };
      if (!res.ok) {
        setError(data.error || "Unable to upload photo.");
      } else {
        setFeedback(data.feedback || "");
        if (data.isCompleted) {
          setCompleted(true);
          setPointsEarned(data.pointsEarned ?? challenge.points);
        }
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const currentQuestion = questions[qIndex];
  const stepPct = Math.min(100, Math.round((steps / targetSteps) * 100));

  return (
    <div className="bg-[#f8f6f2] py-10 sm:py-14">
      <div className="jsc-container max-w-[920px]">
        <Link
          href="/interactive#challenges"
          className="text-[14px] font-semibold text-[#7d1422] hover:underline"
        >
          Back to Challenges
        </Link>

        <div className="mt-6 overflow-hidden rounded-xl border border-[#e3dcd0] bg-white">
          <div className="relative h-[220px] w-full bg-[#181716] sm:h-[260px]">
            <Image
              src={challenge.coverImage || "/images/jacobite/gallery-4.jpg"}
              alt={challenge.title}
              fill
              priority
              sizes="(max-width: 920px) 100vw, 920px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-[#141210]/30 to-transparent"
            />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <p className="text-[13px] font-semibold text-white/90">
                {challengeTypeLabel(challenge.type)} &middot;{" "}
                {ageGroupLabel(challenge.ageGroup)} &middot; {challenge.points}{" "}
                points
              </p>
              <h1 className="mt-1 text-[26px] font-bold leading-[1.15] sm:text-[34px]">
                {challenge.title}
              </h1>
            </div>
          </div>

          <div className="p-6 sm:p-9">
            {challenge.description && (
              <p className="text-[16px] leading-[1.65] text-[#55524d]">
                {challenge.description}
              </p>
            )}

            {completed && (
              <div className="mt-6 rounded-lg border border-[#b9dec5] bg-[#eef7f1] px-5 py-4 text-[#1e4d2e]">
                <p className="text-[16px] font-bold">
                  Challenge Completed — {pointsEarned} Points Earned
                </p>
                {feedback && <p className="mt-1 text-[14px]">{feedback}</p>}
              </div>
            )}

            {!completed && feedback && (
              <div className="mt-6 rounded-lg border border-[#e3dcd0] bg-[#f8f6f2] px-5 py-3.5 text-[14.5px] text-[#3a3835]">
                {feedback}
              </div>
            )}

            {error && (
              <p className="mt-5 rounded-md border border-[#f0c7cc] bg-[#fdf2f3] px-4 py-3 text-[14px] text-[#7d1422]">
                {error}
              </p>
            )}

            {!user && (
              <div className="mt-7 rounded-xl border border-[#e3dcd0] bg-[#f8f6f2] p-6">
                <p className="text-[15px] font-semibold text-[#181716]">
                  Sign in to participate and earn points on your profile.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    href={`/interactive/login?next=/interactive/challenges/${challenge.id}`}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#7d1422] px-5 text-[14px] font-bold text-white hover:bg-[#5f0f19]"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/interactive/register"
                    className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#d6cec0] bg-white px-5 text-[14px] font-semibold text-[#181716] hover:border-[#7d1422]"
                  >
                    Create Account
                  </Link>
                </div>
              </div>
            )}

            {/* QUIZ UI */}
            {user && challenge.type === "quiz" && currentQuestion && !completed && (
              <div className="mt-8 border-t border-[#ece7de] pt-7">
                <p className="text-[13.5px] font-semibold text-[#6a655e]">
                  Question {qIndex + 1} of {questions.length}
                </p>
                <h2 className="mt-2 text-[22px] font-bold leading-[1.3] text-[#181716]">
                  {currentQuestion.question}
                </h2>
                <div className="mt-5 space-y-3">
                  {currentQuestion.options.map((opt) => {
                    const isPicked = selectedOption === opt.id;
                    const isRight =
                      answerResult && opt.id === answerResult.correctOptionId;
                    const isWrong =
                      answerResult && isPicked && !answerResult.isCorrect;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={Boolean(answerResult)}
                        onClick={() => setSelectedOption(opt.id)}
                        className={`w-full cursor-pointer rounded-lg border px-5 py-3.5 text-left text-[15px] transition-colors ${
                          isRight
                            ? "border-[#2f6f44] bg-[#eef7f1] font-semibold text-[#1e4d2e]"
                            : isWrong
                            ? "border-[#b42336] bg-[#fdf2f3] text-[#7d1422]"
                            : isPicked
                            ? "border-[#7d1422] bg-[#faf4f5] font-semibold text-[#181716]"
                            : "border-[#dfd8cc] bg-white text-[#2a2825] hover:border-[#7d1422]/60"
                        }`}
                      >
                        {opt.optionText}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {!answerResult ? (
                    <button
                      type="button"
                      disabled={!selectedOption || busy}
                      onClick={submitQuizAnswer}
                      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-md bg-[#7d1422] px-6 text-[14.5px] font-bold text-white hover:bg-[#5f0f19] disabled:opacity-50"
                    >
                      {busy ? "Checking..." : "Submit Answer"}
                    </button>
                  ) : qIndex + 1 < questions.length ? (
                    <button
                      type="button"
                      onClick={() => {
                        setQIndex((prev) => prev + 1);
                        setSelectedOption(null);
                        setAnswerResult(null);
                      }}
                      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-md bg-[#181716] px-6 text-[14.5px] font-bold text-white hover:bg-[#7d1422]"
                    >
                      Next Question
                    </button>
                  ) : null}
                </div>
              </div>
            )}

            {/* LOCATION UI */}
            {user && challenge.type === "location" && !completed && (
              <div className="mt-8 space-y-6 border-t border-[#ece7de] pt-7">
                <div className="rounded-xl border border-[#e3dcd0] bg-[#f8f6f2] p-5 text-[15px]">
                  <p className="font-bold text-[#181716]">
                    Target Location: {challenge.locationName || "Church Site"}
                  </p>
                  {challenge.radiusMeters && (
                    <p className="mt-1 text-[14px] text-[#55524d]">
                      Visit in person (GPS check-in radius:{" "}
                      {challenge.radiusMeters} m).
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void verifyLocation()}
                    className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-md bg-[#7d1422] px-6 text-[14.5px] font-bold text-white hover:bg-[#5f0f19] disabled:opacity-60"
                  >
                    {busy ? "Verifying GPS location..." : "Enable GPS & Check In"}
                  </button>
                </div>
              </div>
            )}

            {/* STEP COUNTER UI */}
            {user && challenge.type === "pedometer" && !completed && (
              <div className="mt-8 space-y-6 border-t border-[#ece7de] pt-7">
                <div>
                  <div className="flex items-end justify-between">
                    <p className="text-[36px] font-bold leading-none text-[#181716]">
                      {steps.toLocaleString()}
                    </p>
                    <p className="text-[14px] text-[#55524d]">
                      Goal: {targetSteps.toLocaleString()} steps ({stepPct}%)
                    </p>
                  </div>
                  <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#e6e0d6]">
                    <div
                      className="h-full rounded-full bg-[#7d1422] transition-all"
                      style={{ width: `${stepPct}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setTrackingSteps((p) => !p)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border border-[#d6cec0] bg-white px-5 text-[14px] font-semibold text-[#181716] hover:border-[#7d1422]"
                  >
                    {trackingSteps ? "Pause Live Counter" : "Start Live Counter"}
                  </button>
                  <input
                    type="number"
                    min={0}
                    max={100000}
                    value={steps}
                    onChange={(e) =>
                      setSteps(Math.max(0, Number(e.target.value) || 0))
                    }
                    aria-label="Log step count"
                    className="w-32 rounded-md border border-[#d6cec0] px-3 py-2.5 text-[14.5px] text-[#181716]"
                  />
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void syncSteps(steps >= targetSteps)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-[#7d1422] px-6 text-[14px] font-bold text-white hover:bg-[#5f0f19] disabled:opacity-60"
                  >
                    {busy ? "Saving..." : "Save Steps"}
                  </button>
                </div>
              </div>
            )}

            {/* PHOTO UPLOAD UI (Silent Backend Review — Never mentions AI) */}
            {user && challenge.type === "photo" && !completed && (
              <form
                onSubmit={submitPhoto}
                className="mt-8 space-y-5 border-t border-[#ece7de] pt-7"
              >
                {challenge.photoInstruction && (
                  <p className="rounded-lg border border-[#e3dcd0] bg-[#f8f6f2] px-5 py-3.5 text-[15px] text-[#3a3835]">
                    {challenge.photoInstruction}
                  </p>
                )}

                <div>
                  <label className="mb-2 block text-[14px] font-semibold text-[#181716]">
                    Upload Your Photo
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const f = e.target.files?.[0] ?? null;
                      setPhotoFile(f);
                      setPhotoPreview(f ? URL.createObjectURL(f) : null);
                    }}
                    className="block w-full text-[14px] text-[#55524d] file:mr-4 file:rounded-md file:border-0 file:bg-[#181716] file:px-4 file:py-2 file:text-[13.5px] file:font-semibold file:text-white hover:file:bg-[#7d1422]"
                  />
                </div>

                {photoPreview && (
                  <div className="relative h-[220px] w-full max-w-[360px] overflow-hidden rounded-lg border border-[#e3dcd0]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photoPreview}
                      alt="Selected upload preview"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!photoFile || busy}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-md bg-[#7d1422] px-6 text-[14.5px] font-bold text-white hover:bg-[#5f0f19] disabled:opacity-50"
                >
                  {busy ? "Checking photo..." : "Submit Photo"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
