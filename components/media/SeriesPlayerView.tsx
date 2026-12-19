"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  MEDIA_SERIES_CATALOG,
  MediaSeriesEntry,
} from "@/lib/media-catalog";
import {
  LifeGroupCircleIcon,
  NewHereCircleIcon,
  PrayerHandsCircleIcon,
} from "@/components/Icons";

export function SeriesPlayerView({
  series,
}: {
  series: MediaSeriesEntry;
}) {
  const searchParams = useSearchParams();
  const initialPart = Number(searchParams.get("part")) || 1;
  const safeIndex = Math.max(
    0,
    Math.min(series.parts.length - 1, initialPart - 1)
  );
  const [activePartIndex, setActivePartIndex] = useState(safeIndex);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressPct, setProgressPct] = useState(18);
  const [talkItOverOpen, setTalkItOverOpen] = useState(false);

  const activePart = series.parts[activePartIndex] ?? series.parts[0];
  const relatedSeries = MEDIA_SERIES_CATALOG.filter(
    (s) => s.slug !== series.slug
  ).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 w-full">
        {/* Top Search Link Bar */}
        <section
          aria-label="Series search"
          className="bg-white w-full py-3 sm:py-4 border-t border-[#f0f0f0]"
        >
          <div className="lc-container flex items-center justify-between gap-4">
            <Link
              href="/media/messages"
              className="text-[14px] font-semibold text-[#009ecc] hover:underline whitespace-nowrap"
            >
              ← All Message Series
            </Link>
            <Link
              href="/media"
              className="text-[14px] font-semibold text-[#404041] hover:text-[#009ecc] whitespace-nowrap"
            >
              Browse Media Library
            </Link>
          </div>
        </section>

        {/* Full-Width Dark Theater Video Player Stage */}
        <section
          aria-label="Video player"
          className="w-full bg-[#3d3d3d] py-5 sm:py-8"
        >
          <div className="max-w-[980px] mx-auto px-4">
            <div className="relative aspect-video w-full rounded-[8px] overflow-hidden bg-black shadow-2xl">
              <Image
                src={activePart.image}
                alt={activePart.title}
                fill
                sizes="(max-width: 980px) 100vw, 980px"
                priority
                className={`object-cover object-center transition-opacity duration-300 ${
                  isPlaying ? "opacity-55" : "opacity-80"
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35"
              />

              {/* Play/Pause Overlay Button */}
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="absolute inset-0 flex items-center justify-center cursor-pointer group"
              >
                <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 text-[#191a18] flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
                  {isPlaying ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-7 h-7"
                      aria-hidden="true"
                    >
                      <rect x="6" y="5" width="4" height="14" />
                      <rect x="14" y="5" width="4" height="14" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-7 h-7 ml-1"
                      aria-hidden="true"
                    >
                      <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                  )}
                </span>
              </button>

              {/* Player Controls Bar */}
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-black/95 to-transparent text-white">
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold mb-2">
                  <span>
                    PART {activePart.part} • {activePart.title}
                  </span>
                  <span className="text-white/80">
                    {isPlaying ? "Playing Preview" : "Paused"} •{" "}
                    {activePart.duration}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={progressPct}
                  onChange={(e) => setProgressPct(Number(e.target.value))}
                  aria-label="Seek video progress"
                  className="w-full accent-[#00a8d8] cursor-pointer h-1.5"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4 Quick Action Cards */}
        <section className="w-full bg-white py-6 border-b border-[#ececec]">
          <div className="lc-container">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link
                href="/new"
                className="lc-action-card p-3 flex items-center gap-3"
              >
                <NewHereCircleIcon className="w-14 h-14 shrink-0" />
                <div>
                  <p className="text-[15px] font-bold text-[#191a18]">
                    I’m New
                  </p>
                  <p className="text-[13px] text-[#404041]">
                    Tell us about yourself
                  </p>
                </div>
              </Link>

              <Link
                href="/prayer"
                className="lc-action-card p-3 flex items-center gap-3"
              >
                <PrayerHandsCircleIcon className="w-14 h-14 shrink-0" />
                <div>
                  <p className="text-[15px] font-bold text-[#191a18]">
                    Ask for Prayer
                  </p>
                  <p className="text-[13px] text-[#404041]">
                    We’d love to pray with you
                  </p>
                </div>
              </Link>

              <Link
                href="/yes"
                className="lc-action-card p-3 flex items-center gap-3"
              >
                <span className="w-14 h-14 rounded-full bg-[#004e7c] text-white flex items-center justify-center font-black text-xl shrink-0">
                  +
                </span>
                <div>
                  <p className="text-[15px] font-bold text-[#191a18]">
                    Commit to Christ
                  </p>
                  <p className="text-[13px] text-[#404041]">
                    Share your decision
                  </p>
                </div>
              </Link>

              <Link
                href="/#next-step"
                className="lc-action-card p-3 flex items-center gap-3"
              >
                <LifeGroupCircleIcon className="w-14 h-14 shrink-0" />
                <div>
                  <p className="text-[15px] font-bold text-[#191a18]">
                    Find Your Next Step
                  </p>
                  <p className="text-[13px] text-[#404041]">
                    More ways to connect
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Episode Metadata + Additional Resources */}
        <section className="w-full bg-white py-10">
          <div className="lc-container max-w-[960px]">
            <p className="text-[13px] font-bold uppercase tracking-wider text-[#009ecc] mb-1">
              {series.title} • Part {activePart.part}
            </p>
            <h1 className="text-[28px] sm:text-[38px] font-black text-[#191a18] leading-tight mb-2">
              {activePart.title}
            </h1>
            <p className="text-[15px] font-semibold text-[#777779] mb-4">
              {activePart.speaker} • {activePart.duration}
            </p>
            <p className="text-[17px] sm:text-[18px] leading-[1.6] text-[#404041] mb-8">
              {activePart.description} {series.description}
            </p>

            <h2 className="text-[18px] font-bold text-[#191a18] mb-3">
              Additional Resources
            </h2>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setTalkItOverOpen((v) => !v)}
                className="px-5 py-2 rounded-full border border-[#191a18] text-[14px] font-semibold text-[#191a18] hover:bg-[#191a18] hover:text-white transition-colors cursor-pointer"
              >
                {talkItOverOpen ? "Hide Talk It Over Guide" : "Talk It Over"}
              </button>
              <Link
                href="/biblestudy"
                className="px-5 py-2 rounded-full border border-[#191a18] text-[14px] font-semibold text-[#191a18] hover:bg-[#191a18] hover:text-white transition-colors"
              >
                Bible Plan
              </Link>
              <Link
                href="/churches"
                className="px-5 py-2 rounded-full border border-[#191a18] text-[14px] font-semibold text-[#191a18] hover:bg-[#191a18] hover:text-white transition-colors"
              >
                Church Resources
              </Link>
              <Link
                href="/lifegroups"
                className="px-5 py-2 rounded-full border border-[#191a18] text-[14px] font-semibold text-[#191a18] hover:bg-[#191a18] hover:text-white transition-colors"
              >
                LifeGroups
              </Link>
              <Link
                href="/locations"
                className="px-5 py-2 rounded-full border border-[#191a18] text-[14px] font-semibold text-[#191a18] hover:bg-[#191a18] hover:text-white transition-colors"
              >
                Attend Life.Church
              </Link>
            </div>

            {talkItOverOpen && (
              <div className="mt-6 rounded-xl bg-[#f6f6f6] p-6 border border-[#ececec]">
                <h3 className="text-[18px] font-bold text-[#191a18] mb-3">
                  Talk It Over — Discussion Questions
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-[16px] text-[#404041]">
                  {series.discussionQuestions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* In This Series Carousel */}
        <section className="w-full bg-white pb-12">
          <div className="lc-container max-w-[960px]">
            <h2 className="text-[22px] font-bold text-[#191a18] mb-5">
              In This Series ({series.parts.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {series.parts.map((part, idx) => {
                const isSelected = idx === activePartIndex;
                return (
                  <button
                    key={part.part}
                    type="button"
                    onClick={() => {
                      setActivePartIndex(idx);
                      setIsPlaying(true);
                      window.scrollTo({ top: 80, behavior: "smooth" });
                    }}
                    className={`text-left group rounded-lg p-2 transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#e7faff] ring-2 ring-[#009ecc]"
                        : "hover:bg-[#f7f7f7]"
                    }`}
                  >
                    <div className="relative aspect-video w-full rounded-[6px] overflow-hidden mb-2.5">
                      <Image
                        src={part.image}
                        alt={part.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 300px"
                        className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <span className="absolute right-2 bottom-2 px-2 py-0.5 rounded bg-black/80 text-white text-[11px] font-semibold">
                        {part.duration}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#777779]">
                      PART {part.part}
                    </p>
                    <p className="text-[15px] font-bold text-[#191a18] mt-0.5">
                      {part.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* About Life.Church Light-Gray Band */}
        <section className="w-full bg-[#f6f6f6] py-12">
          <div className="max-w-[680px] mx-auto px-4 text-center">
            <h2 className="text-[24px] sm:text-[30px] font-bold text-[#191a18] mb-3">
              About Life.Church
            </h2>
            <p className="text-[17px] text-[#404041] leading-[1.55] mb-6">
              Our mission is to lead people to become fully devoted followers of
              Christ. Wherever you are on your spiritual journey, you’re welcome
              here.
            </p>
            <Link
              href="/who-we-are"
              className="lc-btn-primary-light inline-flex items-center justify-center px-7 py-2.5 text-[15px]"
            >
              Learn More
            </Link>
          </div>
        </section>

        {/* Tags & Related Series */}
        <section className="w-full bg-white py-12">
          <div className="lc-container">
            <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
              {series.tags.map((tag) => (
                <Link
                  key={tag}
                  href="/media/messages"
                  className="px-4 py-1.5 rounded-full bg-[#f2fafc] text-[#009ecc] text-[14px] font-semibold hover:bg-[#e7faff]"
                >
                  #{tag}
                </Link>
              ))}
            </div>

            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[22px] sm:text-[26px] font-bold text-[#191a18]">
                Related Series
              </h2>
              <Link
                href="/media/messages"
                className="text-[14px] font-semibold text-[#009ecc] hover:underline"
              >
                View All
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedSeries.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/media/messages/${rel.slug}`}
                  className="group relative block aspect-video rounded-[8px] overflow-hidden shadow-md"
                >
                  <Image
                    src={rel.image}
                    alt={rel.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 384px"
                    className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-300"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{ background: rel.overlayTint }}
                  />
                  <div className="relative z-10 h-full w-full p-5 flex flex-col justify-end text-white">
                    <p className="text-[20px] font-black uppercase leading-tight">
                      {rel.title}
                    </p>
                    <p className="text-xs text-white/85 mt-1">{rel.subtitle}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
