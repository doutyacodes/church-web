"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  PODCAST_EPISODES,
  PODCAST_TOPICS,
  PodcastEpisode,
} from "@/lib/media-catalog";

export function LeadershipPodcastView() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(8);
  const [activeEpisode, setActiveEpisode] = useState<PodcastEpisode | null>(
    null
  );
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [guideModalOpen, setGuideModalOpen] = useState(false);

  const newest = PODCAST_EPISODES[0];

  const listEpisodes = useMemo(() => {
    const rest = PODCAST_EPISODES.slice(1);
    if (!selectedTopic) return rest;
    return PODCAST_EPISODES.filter((ep) => ep.topic === selectedTopic);
  }, [selectedTopic]);

  const shownEpisodes = listEpisodes.slice(0, visibleCount);
  const hasMore = visibleCount < listEpisodes.length;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 w-full">
        {/* Top 2-Column Hero: Newest Episode */}
        <section className="w-full bg-white py-10 sm:py-16 border-t border-[#f0f0f0]">
          <div className="lc-container max-w-[1040px]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
              <div className="md:col-span-5">
                <div className="relative aspect-square w-full max-w-[380px] mx-auto rounded-[10px] overflow-hidden shadow-[0_8px_28px_rgba(0,0,0,0.16)] bg-[#009ecc]">
                  <Image
                    src={newest.image}
                    alt={newest.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    priority
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-tr from-[#004e7c]/85 via-[#009ecc]/55 to-transparent"
                  />
                  <div className="relative z-10 h-full w-full p-6 flex flex-col justify-between text-white">
                    <span className="inline-block self-start px-2.5 py-1 bg-[#00a8d8] text-white text-[11px] font-bold uppercase tracking-wider rounded">
                      CGLP • EP {newest.number}
                    </span>
                    <div>
                      <p className="text-[28px] sm:text-[32px] font-black leading-[1.05] uppercase">
                        Invisible Ceilings
                      </p>
                      <p className="text-sm font-semibold text-white/90 mt-1.5">
                        Craig Groeschel Leadership Podcast
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-7">
                <p className="text-[14px] font-bold uppercase tracking-wider text-[#009ecc] mb-2">
                  The Newest Episode
                </p>
                <h1 className="text-[28px] sm:text-[40px] font-black leading-[1.1] text-[#191a18] mb-4">
                  {newest.title}
                </h1>
                <p className="text-[17px] leading-[1.6] text-[#404041] mb-7">
                  {newest.summary}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveEpisode(newest)}
                    className="lc-btn-primary-light px-7 py-3 text-[15px] cursor-pointer"
                  >
                    Watch the Episode
                  </button>
                  <button
                    type="button"
                    onClick={() => setGuideModalOpen(true)}
                    className="px-7 py-3 rounded-full border border-[#191a18] text-[#191a18] text-[15px] font-semibold hover:bg-[#f6f6f6] transition-colors cursor-pointer"
                  >
                    Download Leader Guide
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Listen and Subscribe */}
        <section className="w-full bg-[#f7f7f7] py-8 border-y border-[#ececec]">
          <div className="lc-container max-w-[1040px] flex flex-col sm:flex-row items-center justify-between gap-4">
            <h2 className="text-[18px] font-bold text-[#191a18]">
              Listen and Subscribe
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-4 text-[14px] font-semibold">
              <a
                href="https://podcasts.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-white border border-[#dddddd] text-[#191a18] hover:border-[#009ecc] hover:text-[#009ecc]"
              >
                Apple Podcasts
              </a>
              <a
                href="https://open.spotify.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-white border border-[#dddddd] text-[#191a18] hover:border-[#009ecc] hover:text-[#009ecc]"
              >
                Spotify
              </a>
              <a
                href="https://www.youtube.com/user/LifeChurchtv"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-white border border-[#dddddd] text-[#191a18] hover:border-[#009ecc] hover:text-[#009ecc]"
              >
                YouTube
              </a>
              <Link
                href="/app"
                className="px-4 py-2 rounded-full bg-white border border-[#dddddd] text-[#191a18] hover:border-[#009ecc] hover:text-[#009ecc]"
              >
                Life.Church App
              </Link>
            </div>
          </div>
        </section>

        {/* Grow deeper with the Leader Guide (email UI) */}
        <section className="w-full bg-[#cbeaf7] py-12">
          <div className="max-w-[700px] mx-auto px-4 text-center">
            <h2 className="text-[24px] sm:text-[30px] font-black text-[#191a18] mb-2">
              Grow deeper with the Leader Guide.
            </h2>
            <p className="text-[16px] text-[#2d2d2e] mb-6">
              Get episode notes, team discussion questions, and practical next
              steps delivered with each new episode.
            </p>
            {subscribed ? (
              <p className="text-[16px] font-bold text-[#004e7c] bg-white/85 rounded-lg py-3 px-5 inline-block">
                Thanks! Your Leader Guide preview request for {email} is saved.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSubscribed(true);
                }}
                className="flex flex-col sm:flex-row gap-3 max-w-[520px] mx-auto"
              >
                <label htmlFor="leader-guide-email" className="sr-only">
                  Email Address
                </label>
                <input
                  id="leader-guide-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="flex-1 h-12 px-4 rounded-full bg-white text-[#191a18] border border-white focus:outline-none focus:ring-2 focus:ring-[#009ecc]"
                />
                <button
                  type="submit"
                  className="lc-btn-primary-light h-12 px-8 text-[15px] cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </section>

        {/* Dive in. Topic Filters + More Episodes List */}
        <section className="w-full bg-white py-12 sm:py-16">
          <div className="lc-container max-w-[920px]">
            <div className="mb-10">
              <h2 className="text-[24px] font-black text-[#191a18] mb-4">
                Dive in.
              </h2>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedTopic(null)}
                  className={`px-4 py-2 rounded-full text-[14px] font-semibold border transition-colors cursor-pointer ${
                    selectedTopic === null
                      ? "bg-[#191a18] text-white border-[#191a18]"
                      : "bg-white text-[#404041] border-[#dad8d6] hover:border-[#191a18]"
                  }`}
                >
                  All Topics
                </button>
                {PODCAST_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() =>
                      setSelectedTopic((prev) =>
                        prev === topic ? null : topic
                      )
                    }
                    className={`px-4 py-2 rounded-full text-[14px] font-semibold border transition-colors cursor-pointer ${
                      selectedTopic === topic
                        ? "bg-[#009ecc] text-white border-[#009ecc]"
                        : "bg-white text-[#404041] border-[#dad8d6] hover:border-[#009ecc]"
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <h2 className="text-[22px] font-bold text-[#191a18] mb-4">
              {selectedTopic ? `${selectedTopic} Episodes` : "More Episodes"}
            </h2>

            <ul className="list-none m-0 p-0 border-t border-[#ececec]">
              {shownEpisodes.map((ep) => (
                <li
                  key={ep.number}
                  className="border-b border-[#ececec] py-4 flex items-center justify-between gap-4 hover:bg-[#f9f9f9] px-2 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-[12px] font-bold uppercase tracking-wider text-[#009ecc]">
                      Episode {ep.number} • {ep.topic} • {ep.duration}
                    </p>
                    <p className="text-[17px] sm:text-[19px] font-bold text-[#191a18] mt-0.5">
                      {ep.title}
                    </p>
                    <p className="text-[14px] text-[#666667] mt-1 line-clamp-1">
                      {ep.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveEpisode(ep)}
                    aria-label={`Play episode ${ep.number}: ${ep.title}`}
                    className="w-10 h-10 rounded-full border border-[#191a18] text-[#191a18] hover:bg-[#191a18] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4 ml-0.5"
                      aria-hidden="true"
                    >
                      <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>

            {hasMore && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + 6)}
                  className="lc-btn-primary-light px-8 py-2.5 text-[15px] cursor-pointer"
                >
                  Show More
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Episode Player Modal */}
      {activeEpisode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeEpisode.title}
          className="fixed inset-0 z-[10000] bg-black/75 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl max-w-[680px] w-full overflow-hidden shadow-2xl">
            <div className="relative aspect-video bg-[#191a18]">
              <Image
                src={activeEpisode.image}
                alt={activeEpisode.title}
                fill
                sizes="680px"
                className="object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-black/45 flex flex-col justify-between p-5 text-white">
                <div className="flex justify-between items-center">
                  <span className="px-2.5 py-1 rounded bg-[#009ecc] text-xs font-bold uppercase">
                    Episode {activeEpisode.number}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveEpisode(null)}
                    aria-label="Close episode player"
                    className="w-8 h-8 rounded-full bg-black/60 text-white text-lg font-bold cursor-pointer"
                  >
                    ×
                  </button>
                </div>
                <div className="text-center">
                  <p className="text-xl font-black mb-1">
                    {activeEpisode.title}
                  </p>
                  <p className="text-sm text-white/85">
                    Audio/Video Preview • {activeEpisode.duration}
                  </p>
                </div>
                <div className="h-1.5 bg-white/25 rounded-full overflow-hidden">
                  <div className="h-full w-1/3 bg-[#00a8d8]" />
                </div>
              </div>
            </div>
            <div className="p-5 flex justify-between items-center gap-4">
              <p className="text-sm text-[#404041]">{activeEpisode.summary}</p>
              <button
                type="button"
                onClick={() => setActiveEpisode(null)}
                className="lc-btn-primary-light px-5 py-2 text-sm shrink-0 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Leader Guide Preview Modal */}
      {guideModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Leader Guide Preview"
          className="fixed inset-0 z-[10000] bg-black/70 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl max-w-[540px] w-full p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3 className="text-[20px] font-bold text-[#191a18]">
                Leader Guide — Ep. {newest.number}
              </h3>
              <button
                type="button"
                onClick={() => setGuideModalOpen(false)}
                aria-label="Close leader guide"
                className="text-xl text-[#777779] hover:text-black cursor-pointer"
              >
                ×
              </button>
            </div>
            <p className="text-[15px] text-[#404041] mb-4">
              Key takeaways & team discussion questions for{" "}
              <strong>{newest.title}</strong>:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-[15px] text-[#404041] mb-6">
              <li>Identify the unspoken assumption limiting your team’s pace.</li>
              <li>Replace perfectionism with rapid feedback loops.</li>
              <li>Schedule 30 minutes weekly for strategic thinking.</li>
            </ul>
            <button
              type="button"
              onClick={() => setGuideModalOpen(false)}
              className="lc-btn-primary-light w-full py-2.5 text-[15px] cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
