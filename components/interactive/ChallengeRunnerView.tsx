"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  ageGroupLabel,
  challengeTypeLabel,
  haversineDistanceMeters,
} from "@/lib/interactive/constants";
import type { SessionUser } from "@/lib/interactive/server/session";

const LocationQuestMap = dynamic(
  () => import("./LocationQuestMap").then((m) => m.LocationQuestMap),
  { ssr: false }
);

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

function formatDistance(meters: number | null): string {
  if (meters === null || Number.isNaN(meters)) return "Waiting for GPS";
  if (meters >= 1000) return `${(meters / 1000).toFixed(2)} km away`;
  return `${Math.round(meters)} m away`;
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
  const [correctCount, setCorrectCount] = useState(0);
  const [answerResult, setAnswerResult] = useState<{
    isCorrect: boolean;
    correctOptionId: number | null;
  } | null>(null);
  const advanceTimerRef = useRef<number | null>(null);

  // Step counter state
  const targetSteps = challenge.targetSteps || 500;
  const [steps, setSteps] = useState(initialProgress?.currentStep ?? 0);
  const [trackingSteps, setTrackingSteps] = useState(false);
  const lastAccelRef = useRef<number>(0);

  // Camera state (300x300 live camera ONLY — no file picker)
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [capturedFile, setCapturedFile] = useState<File | null>(null);
  const [capturedPreview, setCapturedPreview] = useState<string | null>(null);

  // Location GPS watch state
  const watchIdRef = useRef<number | null>(null);
  const [trackingGps, setTrackingGps] = useState(false);
  const [userCoords, setUserCoords] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [distanceMeters, setDistanceMeters] = useState<number | null>(null);
  const [initialDistance, setInitialDistance] = useState<number | null>(null);
  const [arrivedAtTarget, setArrivedAtTarget] = useState(false);

  const targetLat = challenge.latitude ? Number(challenge.latitude) : null;
  const targetLng = challenge.longitude ? Number(challenge.longitude) : null;
  const radius = challenge.radiusMeters || 150;

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraOpen(false);
  }, []);

  const stopGps = useCallback(() => {
    if (watchIdRef.current !== null && typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setTrackingGps(false);
  }, []);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
      stopCamera();
      stopGps();
    };
  }, [stopCamera, stopGps]);

  useEffect(() => {
    if (cameraOpen && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      void videoRef.current.play().catch(() => {});
    }
  }, [cameraOpen]);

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

  async function startCamera() {
    setError("");
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setError("Camera is not available on this device or browser.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 600 },
          height: { ideal: 600 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOpen(true);
    } catch {
      setError(
        "Camera permission was denied or unavailable. Please allow camera access in your browser settings."
      );
      stopCamera();
    }
  }

  function captureSquarePhoto() {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = 300;
    canvas.height = 300;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const vw = video.videoWidth || 300;
    const vh = video.videoHeight || 300;
    const minDim = Math.min(vw, vh);
    const sx = (vw - minDim) / 2;
    const sy = (vh - minDim) / 2;

    ctx.drawImage(video, sx, sy, minDim, minDim, 0, 0, 300, 300);

    canvas.toBlob(
      (blob) => {
        if (blob) {
          const file = new File([blob], "challenge_capture.jpg", {
            type: "image/jpeg",
          });
          setCapturedFile(file);
          setCapturedPreview(URL.createObjectURL(file));
          setFeedback("");
          setError("");
        }
        stopCamera();
      },
      "image/jpeg",
      0.92
    );
  }

  async function submitCapturedPhoto() {
    if (!capturedFile) {
      setError("Please capture a photo using the camera first.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const formData = new FormData();
      formData.append("photo", capturedFile);
      const res = await fetch(
        `/api/interactive/challenges/${challenge.id}/progress`,
        { method: "POST", body: formData }
      );
      const data = (await res.json()) as {
        error?: string;
        isValid?: boolean;
        isCompleted?: boolean;
        pointsEarned?: number;
        feedback?: string;
      };
      if (!res.ok) {
        setError(data.error || "Unable to verify photo.");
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
        correctCount?: number;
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
        setCorrectCount(data.correctCount ?? correctCount);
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

  async function verifyGpsOnServer(lat: number, lng: number) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(
        `/api/interactive/challenges/${challenge.id}/progress`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "location_verify",
            latitude: lat,
            longitude: lng,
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
        setError(data.error || "Location verification failed.");
      } else {
        setFeedback(data.feedback || "");
        if (data.isCompleted) {
          setCompleted(true);
          setPointsEarned(data.pointsEarned ?? challenge.points);
          stopGps();
        }
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function startLocationQuest() {
    setError("");
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setError(
        "GPS location is not supported on this device. Please open this quest on a phone with GPS enabled."
      );
      return;
    }
    if (targetLat === null || targetLng === null) {
      setError("Target coordinates are not configured for this location yet.");
      return;
    }

    setTrackingGps(true);
    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setUserCoords({ lat, lng });

        const dist = haversineDistanceMeters(lat, lng, targetLat, targetLng);
        setDistanceMeters(dist);
        setInitialDistance((prev) => (prev === null || dist > prev ? dist : prev));

        if (dist <= radius) {
          setArrivedAtTarget(true);
          if (!challenge.requirePhoto && !completed) {
            void verifyGpsOnServer(lat, lng);
          }
        }
      },
      () => {
        setTrackingGps(false);
        setError(
          "Location access was denied. Enable GPS permissions in your browser settings to play this quest."
        );
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 }
    );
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
          setFeedback("Goal reached! Your points have been added to your profile.");
        } else {
          setFeedback(`Saved: ${data.currentStep ?? steps} of ${targetSteps} steps.`);
        }
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const currentQuestion = questions[qIndex];
  const quizPct =
    questions.length > 0
      ? Math.round(((qIndex + (answerResult ? 1 : 0)) / questions.length) * 100)
      : 0;
  const stepPct = Math.min(100, Math.round((steps / targetSteps) * 100));
  const ringCircumference = 2 * Math.PI * 56;
  const ringOffset = ringCircumference - (stepPct / 100) * ringCircumference;

  const locationPct =
    distanceMeters === null
      ? 0
      : distanceMeters <= radius
      ? 100
      : initialDistance && initialDistance > radius
      ? Math.max(
          5,
          Math.min(
            95,
            Math.round(
              ((initialDistance - distanceMeters) / (initialDistance - radius)) *
                100
            )
          )
        )
      : 10;

  return (
    <div className="bg-[#f8f6f2] py-10 sm:py-14">
      <div className="jsc-container max-w-[820px]">
        <Link
          href="/interactive/challenges"
          className="text-[14px] font-semibold text-[#7d1422] hover:underline"
        >
          Back to Challenges
        </Link>

        <div className="mt-5 overflow-hidden rounded-2xl border border-[#e3dcd0] bg-white shadow-[0_8px_28px_rgba(24,23,22,0.06)]">
          {/* Quest Header */}
          <div className="relative h-[220px] w-full bg-[#181716] sm:h-[250px]">
            <Image
              src={challenge.coverImage || "/images/jacobite/gallery-4.jpg"}
              alt={challenge.title}
              fill
              priority
              sizes="(max-width: 820px) 100vw, 820px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#12100f]/92 via-[#12100f]/45 to-transparent"
            />
            <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
              <span className="rounded-md bg-black/65 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.05em] text-white backdrop-blur-sm">
                {challengeTypeLabel(challenge.type)} &middot;{" "}
                {ageGroupLabel(challenge.ageGroup)}
              </span>
              <span className="rounded-md bg-[#7d1422] px-3 py-1 text-[12px] font-bold text-white shadow-sm">
                +{challenge.points} pts
              </span>
            </div>
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <h1 className="text-[26px] font-bold leading-[1.15] sm:text-[34px]">
                {challenge.title}
              </h1>
              {challenge.description && (
                <p className="mt-1.5 max-w-[640px] text-[14.5px] text-white/85">
                  {challenge.description}
                </p>
              )}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {/* Completion Card */}
            {completed && (
              <div className="rounded-xl border border-[#b9dec5] bg-[#eef7f1] p-6 text-center text-[#1e4d2e]">
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#28633b]">
                  Quest Complete
                </p>
                <p className="mt-1 text-[28px] font-bold text-[#184426]">
                  +{pointsEarned} Points Earned
                </p>
                {challenge.type === "quiz" && questions.length > 0 && (
                  <p className="mt-1 text-[15px] font-medium">
                    You answered {correctCount} of {questions.length} correctly.
                  </p>
                )}
                {feedback && (
                  <p className="mx-auto mt-2 max-w-[500px] text-[14.5px] text-[#285739]">
                    {feedback}
                  </p>
                )}
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/interactive/challenges"
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#1e4d2e] px-5 text-[14px] font-bold text-white hover:bg-[#153921]"
                  >
                    More Challenges
                  </Link>
                  <Link
                    href="/interactive/profile"
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-[#9ac7a9] bg-white px-5 text-[14px] font-semibold text-[#1e4d2e]"
                  >
                    View My Points
                  </Link>
                </div>
              </div>
            )}

            {!completed && feedback && (
              <div className="mb-5 rounded-lg border border-[#e3dcd0] bg-[#f8f6f2] px-5 py-3.5 text-[14.5px] text-[#3a3835]">
                {feedback}
              </div>
            )}

            {error && (
              <div className="mb-5 rounded-lg border border-[#f0c7cc] bg-[#fdf2f3] px-4 py-3 text-[14px] text-[#7d1422]">
                {error}
              </div>
            )}

            {!user && (
              <div className="rounded-xl border border-[#e3dcd0] bg-[#f8f6f2] p-6 text-center">
                <p className="text-[16px] font-bold text-[#181716]">
                  Sign in to play this challenge and earn points.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  <Link
                    href={`/interactive/login?next=/interactive/challenges/${challenge.id}`}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#7d1422] px-6 text-[14px] font-bold text-white hover:bg-[#5f0f19]"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/interactive/register"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#d6cec0] bg-white px-6 text-[14px] font-semibold text-[#181716]"
                  >
                    Create Account
                  </Link>
                </div>
              </div>
            )}

            {/* QUIZ RUNNER */}
            {user && challenge.type === "quiz" && currentQuestion && !completed && (
              <div className="space-y-6">
                <div>
                  <div className="mb-2 flex items-center justify-between text-[13px] font-semibold text-[#6a655e]">
                    <span>
                      Question {qIndex + 1} of {questions.length}
                    </span>
                    <span className="text-[#7d1422]">
                      Score: {pointsEarned} pts
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#e8e1d6]">
                    <div
                      className="h-full rounded-full bg-[#7d1422] transition-all duration-300"
                      style={{ width: `${quizPct}%` }}
                    />
                  </div>
                </div>

                <h2 className="text-[22px] font-bold leading-[1.3] text-[#181716]">
                  {currentQuestion.question}
                </h2>

                <div className="space-y-3">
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
                        className={`w-full cursor-pointer rounded-xl border-2 px-5 py-4 text-left text-[15.5px] transition-all ${
                          isRight
                            ? "border-[#2f6f44] bg-[#eef7f1] font-bold text-[#1e4d2e]"
                            : isWrong
                            ? "border-[#b42336] bg-[#fdf2f3] font-semibold text-[#7d1422]"
                            : isPicked
                            ? "border-[#7d1422] bg-[#faf2f3] font-bold text-[#181716]"
                            : "border-[#e3dcd0] bg-white text-[#2a2825] hover:border-[#7d1422]/60 hover:bg-[#fcfaf7]"
                        }`}
                      >
                        {opt.optionText}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    disabled={!selectedOption || busy || Boolean(answerResult)}
                    onClick={submitQuizAnswer}
                    className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-7 text-[15px] font-bold text-white transition-colors hover:bg-[#5f0f19] disabled:opacity-50"
                  >
                    {busy
                      ? "Checking..."
                      : answerResult
                      ? "Moving to next..."
                      : "Submit Answer"}
                  </button>
                </div>
              </div>
            )}

            {/* STEP COUNTER RUNNER */}
            {user && challenge.type === "pedometer" && !completed && (
              <div className="flex flex-col items-center space-y-6 text-center">
                <div className="relative flex h-40 w-40 items-center justify-center">
                  <svg className="h-40 w-40 -rotate-90" viewBox="0 0 132 132">
                    <circle
                      cx="66"
                      cy="66"
                      r="56"
                      fill="none"
                      stroke="#ece6db"
                      strokeWidth="12"
                    />
                    <circle
                      cx="66"
                      cy="66"
                      r="56"
                      fill="none"
                      stroke="#7d1422"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringOffset}
                      className="transition-all duration-300"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[28px] font-bold text-[#181716]">
                      {steps.toLocaleString()}
                    </span>
                    <span className="text-[12px] font-semibold text-[#6a655e]">
                      of {targetSteps.toLocaleString()} steps
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setTrackingSteps((p) => !p)}
                    className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg px-5 text-[14px] font-bold transition-colors ${
                      trackingSteps
                        ? "bg-[#181716] text-white"
                        : "border border-[#d6cec0] bg-white text-[#181716] hover:border-[#7d1422]"
                    }`}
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
                    className="w-28 rounded-lg border border-[#d6cec0] px-3 py-2.5 text-center text-[15px] font-semibold text-[#181716]"
                  />
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void syncSteps(steps >= targetSteps)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-6 text-[14px] font-bold text-white hover:bg-[#5f0f19] disabled:opacity-60"
                  >
                    {busy ? "Saving..." : "Save Steps"}
                  </button>
                </div>
              </div>
            )}

            {/* LOCATION QUEST RUNNER (Interactive Map + Live GPS + Optional 300x300 Camera) */}
            {user && challenge.type === "location" && !completed && (
              <div className="space-y-6">
                {/* Live Distance Radar Card */}
                <div className="rounded-xl border border-[#e3dcd0] bg-[#f8f6f2] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#7d1422]">
                        Target Destination
                      </p>
                      <p className="mt-0.5 text-[18px] font-bold text-[#181716]">
                        {challenge.locationName || "Church Site"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[22px] font-bold text-[#181716]">
                        {arrivedAtTarget ? "Arrived!" : formatDistance(distanceMeters)}
                      </p>
                      <p className="text-[12.5px] text-[#6a655e]">
                        Check-in radius: {radius} m
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#e3dcd0]">
                    <div
                      className="h-full rounded-full bg-[#7d1422] transition-all duration-300"
                      style={{ width: `${locationPct}%` }}
                    />
                  </div>
                </div>

                {/* Live Leaflet Map */}
                {targetLat !== null && targetLng !== null && (
                  <LocationQuestMap
                    targetLat={targetLat}
                    targetLng={targetLng}
                    radiusMeters={radius}
                    locationName={challenge.locationName || challenge.title}
                    userLat={userCoords?.lat ?? null}
                    userLng={userCoords?.lng ?? null}
                  />
                )}

                {/* Quest Checklist */}
                <div className="grid gap-3 sm:grid-cols-3 text-[13.5px]">
                  <div
                    className={`rounded-lg border p-3.5 font-semibold ${
                      trackingGps || userCoords
                        ? "border-[#2f6f44] bg-[#eef7f1] text-[#1e4d2e]"
                        : "border-[#e3dcd0] bg-white text-[#55524d]"
                    }`}
                  >
                    1. Enable GPS Tracking
                  </div>
                  <div
                    className={`rounded-lg border p-3.5 font-semibold ${
                      arrivedAtTarget
                        ? "border-[#2f6f44] bg-[#eef7f1] text-[#1e4d2e]"
                        : "border-[#e3dcd0] bg-white text-[#55524d]"
                    }`}
                  >
                    2. Reach within {radius} m
                  </div>
                  <div className="rounded-lg border border-[#e3dcd0] bg-white p-3.5 font-semibold text-[#55524d]">
                    3. {challenge.requirePhoto ? "Snap Proof Photo" : "Claim Points"}
                  </div>
                </div>

                {!arrivedAtTarget ? (
                  <div className="flex flex-wrap gap-3">
                    {!trackingGps ? (
                      <button
                        type="button"
                        onClick={startLocationQuest}
                        className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-7 text-[15px] font-bold text-white hover:bg-[#5f0f19]"
                      >
                        Start Live GPS Quest
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={stopGps}
                        className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-lg border border-[#d6cec0] bg-white px-6 text-[14.5px] font-semibold text-[#181716]"
                      >
                        Pause Tracking
                      </button>
                    )}
                  </div>
                ) : challenge.requirePhoto ? (
                  <div className="space-y-4 rounded-xl border border-[#e3dcd0] bg-[#f8f6f2] p-6 text-center">
                    <p className="text-[15px] font-bold text-[#181716]">
                      You have arrived! Now capture your proof photo.
                    </p>
                    {challenge.photoInstruction && (
                      <p className="text-[14px] text-[#55524d]">
                        {challenge.photoInstruction}
                      </p>
                    )}
                    {/* 300x300 Live Camera */}
                    <div className="mx-auto flex h-[300px] w-[300px] items-center justify-center overflow-hidden rounded-2xl border-2 border-[#d6cec0] bg-[#181716]">
                      {cameraOpen ? (
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          muted
                          className="h-[300px] w-[300px] object-cover"
                        />
                      ) : capturedPreview ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={capturedPreview}
                          alt="Captured proof"
                          className="h-[300px] w-[300px] object-cover"
                        />
                      ) : (
                        <span className="px-6 text-[13.5px] text-white/75">
                          300 × 300 Camera Window
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                      {!cameraOpen && !capturedPreview && (
                        <button
                          type="button"
                          onClick={() => void startCamera()}
                          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-6 text-[14px] font-bold text-white"
                        >
                          Open Camera
                        </button>
                      )}
                      {cameraOpen && (
                        <button
                          type="button"
                          onClick={captureSquarePhoto}
                          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-6 text-[14px] font-bold text-white"
                        >
                          Capture Photo
                        </button>
                      )}
                      {capturedPreview && !cameraOpen && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setCapturedFile(null);
                              setCapturedPreview(null);
                              void startCamera();
                            }}
                            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#d6cec0] bg-white px-5 text-[14px] font-semibold"
                          >
                            Retake
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => void submitCapturedPhoto()}
                            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-6 text-[14px] font-bold text-white disabled:opacity-60"
                          >
                            {busy ? "Checking..." : "Submit Proof Photo"}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ) : null}
              </div>
            )}

            {/* PHOTO MISSION RUNNER (300x300 LIVE CAMERA ONLY — NO FILE UPLOAD) */}
            {user && challenge.type === "photo" && !completed && (
              <div className="flex flex-col items-center space-y-5 text-center">
                {challenge.photoInstruction && (
                  <p className="max-w-[560px] rounded-xl border border-[#e3dcd0] bg-[#f8f6f2] px-5 py-3.5 text-[15px] text-[#3a3835]">
                    {challenge.photoInstruction}
                  </p>
                )}

                <div className="relative flex h-[300px] w-[300px] items-center justify-center overflow-hidden rounded-2xl border-2 border-[#d6cec0] bg-[#181716] shadow-md">
                  {cameraOpen ? (
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="h-[300px] w-[300px] object-cover"
                    />
                  ) : capturedPreview ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={capturedPreview}
                      alt="Captured mission photo"
                      className="h-[300px] w-[300px] object-cover"
                    />
                  ) : (
                    <span className="px-6 text-[14px] text-white/75">
                      Open camera to capture a square 300 × 300 photo
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  {!cameraOpen && !capturedPreview && (
                    <button
                      type="button"
                      onClick={() => void startCamera()}
                      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-7 text-[15px] font-bold text-white hover:bg-[#5f0f19]"
                    >
                      Open Camera
                    </button>
                  )}
                  {cameraOpen && (
                    <>
                      <button
                        type="button"
                        onClick={captureSquarePhoto}
                        className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-7 text-[15px] font-bold text-white hover:bg-[#5f0f19]"
                      >
                        Capture Photo
                      </button>
                      <button
                        type="button"
                        onClick={stopCamera}
                        className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg border border-[#d6cec0] bg-white px-5 text-[14px] font-semibold"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  {capturedPreview && !cameraOpen && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setCapturedFile(null);
                          setCapturedPreview(null);
                          void startCamera();
                        }}
                        className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg border border-[#d6cec0] bg-white px-6 text-[14.5px] font-semibold text-[#181716]"
                      >
                        Retake Photo
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void submitCapturedPhoto()}
                        className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-7 text-[15px] font-bold text-white hover:bg-[#5f0f19] disabled:opacity-60"
                      >
                        {busy ? "Verifying photo..." : "Submit Photo"}
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
