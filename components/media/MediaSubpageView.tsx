"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  MEDIA_SERIES_CATALOG,
  MediaSeriesEntry,
} from "@/lib/media-catalog";

interface MediaSubpageConfig {
  category: MediaSeriesEntry["category"];
  pageTitle: string;
  showSearchBar: boolean;
  heroStyle: "split-white" | "split-gray" | "theater";
  showInThisSeries?: boolean;
  accentColor?: string;
}

export function MediaSubpageView({ config }: { config: MediaSubpageConfig }) {
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(9);

  const categoryItems = useMemo(() => {
    const primary = MEDIA_SERIES_CATALOG.filter(
      (item) => item.category === config.category
    );
    // Supplement so grids comfortably populate 9+ cards and "Show More" expands cleanly
    const others = MEDIA_SERIES_CATALOG.filter(
      (item) => item.category !== config.category
    );
    return [...primary, ...others];
  }, [config.category]);

  const featured = categoryItems[0];

  const filteredGridItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base =
      config.heroStyle === "theater" ? categoryItems : categoryItems.slice(1);
    if (!q) return base;
    return categoryItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }, [categoryItems, config.heroStyle, query]);

  const shownItems = filteredGridItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredGridItems.length;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 w-full">
        {/* Optional Top Search Pill */}
        {config.showSearchBar && (
          <section
            aria-label="Search messages and media"
            className="bg-white w-full py-4 sm:py-5 border-t border-[#f0f0f0]"
          >
            <div className="lc-container">
              <search>
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="max-w-[700px] mx-auto h-[60px] sm:h-[72px] bg-white rounded-full shadow-[0_4px_18px_rgba(0,0,0,0.1)] border border-[#ececec] flex items-center overflow-hidden"
                >
                  <div className="flex items-center flex-1 min-w-0 pl-4 sm:pl-7 pr-2 sm:pr-3">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="w-4 h-4 sm:w-5 sm:h-5 text-[#777779] shrink-0 mr-2.5 sm:mr-3"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <line x1="16.65" y1="16.65" x2="21" y2="21" />
                    </svg>
                    <label htmlFor="submedia-search" className="sr-only">
                      Search Life.Church Messages
                    </label>
                    <input
                      id="submedia-search"
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search Life.Church Messages"
                      className="w-full bg-transparent text-[13.5px] sm:text-[17px] text-[#2d2d2e] placeholder:text-[#777779] focus:outline-none truncate"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="h-8 w-px bg-[#e5e5e5] shrink-0"
                  />
                  <button
                    type="submit"
                    className="h-full px-4 sm:px-8 text-[14px] sm:text-[16px] font-semibold text-[#404041] hover:text-[#009ecc] hover:bg-[#f8f8f8] transition-colors cursor-pointer shrink-0"
                  >
                    Search
                  </button>
                </form>
              </search>
            </div>
          </section>
        )}

        {/* Featured Hero Section */}
        {featured && config.heroStyle === "theater" ? (
          <section className="w-full bg-white pb-10">
            <div className="w-full bg-[#3d3d3d] py-6 sm:py-8">
              <div className="max-w-[960px] mx-auto px-4">
                <Link
                  href={`/media/messages/${featured.slug}`}
                  className="group relative block aspect-video w-full rounded-[8px] overflow-hidden bg-black shadow-2xl"
                >
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 960px) 100vw, 960px"
                    priority
                    className="object-cover object-center opacity-85 group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/35 flex items-center justify-center"
                  >
                    <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 text-[#191a18] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-7 h-7 sm:w-8 sm:h-8 ml-1"
                        aria-hidden="true"
                      >
                        <polygon points="6 4 20 12 6 20 6 4" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </div>
            </div>

            <div className="lc-container pt-8">
              <h1 className="text-[28px] sm:text-[36px] font-bold text-[#191a18] mb-2">
                {featured.title}
              </h1>
              <p className="text-[16px] sm:text-[18px] text-[#404041] max-w-[760px] leading-[1.55]">
                {featured.description}
              </p>
            </div>
          </section>
        ) : (
          featured && (
            <section
              className={`w-full py-10 sm:py-14 border-t border-[#f0f0f0] ${
                config.heroStyle === "split-gray" ? "bg-[#f5f5f5]" : "bg-white"
              }`}
            >
              <div className="lc-container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-5">
                    {config.heroStyle === "split-gray" ? (
                      <p className="text-[14px] font-bold uppercase tracking-wider text-[#009ecc] mb-2">
                        Latest Episode
                      </p>
                    ) : (
                      <p className="text-[13px] font-bold uppercase tracking-wider text-[#777779] mb-2">
                        {config.pageTitle}
                      </p>
                    )}

                    <h1 className="text-[30px] sm:text-[42px] font-black leading-[1.1] text-[#191a18] mb-4">
                      {featured.title}
                    </h1>
                    <p className="text-[16px] sm:text-[18px] leading-[1.55] text-[#404041] mb-6">
                      {featured.description}
                    </p>
                    <Link
                      href={`/media/messages/${featured.slug}`}
                      className="lc-btn-primary-light inline-flex items-center justify-center px-7 py-2.5 text-[15px]"
                    >
                      Watch Now
                    </Link>
                  </div>

                  <div className="lg:col-span-7">
                    <Link
                      href={`/media/messages/${featured.slug}`}
                      className="group relative block aspect-video w-full rounded-[10px] overflow-hidden shadow-[0_6px_22px_rgba(0,0,0,0.16)]"
                    >
                      <Image
                        src={featured.image}
                        alt={featured.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 720px"
                        priority
                        className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{ background: featured.overlayTint }}
                      />
                      <div className="relative z-10 h-full w-full p-6 sm:p-8 flex flex-col justify-between text-white">
                        <span className="inline-block self-start px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded bg-white/90 text-[#191a18]">
                          {featured.badge ?? featured.subtitle}
                        </span>
                        <div>
                          <p className="text-[26px] sm:text-[38px] font-black uppercase tracking-tight leading-none">
                            {featured.title}
                          </p>
                          <p className="text-sm sm:text-base text-white/85 mt-2">
                            {featured.tagline}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>

                {/* Optional "In This Series" horizontal strip */}
                {config.showInThisSeries && featured.parts.length > 0 && (
                  <div className="mt-10 pt-8 border-t border-[#ececec]">
                    <h2 className="text-[18px] font-bold text-[#191a18] mb-4">
                      In This Series
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                      {featured.parts.map((p) => (
                        <Link
                          key={p.part}
                          href={`/media/messages/${featured.slug}?part=${p.part}`}
                          className="group block"
                        >
                          <div className="relative aspect-video w-full rounded-[8px] overflow-hidden mb-2.5 shadow-sm">
                            <Image
                              src={p.image}
                              alt={p.title}
                              fill
                              sizes="(max-width: 640px) 100vw, 280px"
                              className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-300"
                            />
                            <span className="absolute right-2 bottom-2 px-2 py-0.5 rounded bg-black/80 text-white text-[11px] font-semibold">
                              {p.duration}
                            </span>
                          </div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#777779]">
                            PART {p.part}
                          </p>
                          <p className="text-[15px] font-bold text-[#191a18] group-hover:text-[#009ecc] transition-colors leading-snug mt-0.5">
                            {p.title}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )
        )}

        {/* 3-Column Series / Episode Grid + Show More */}
        <section className="w-full bg-white py-12 sm:py-16">
          <div className="lc-container">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="text-[22px] sm:text-[26px] font-bold text-[#191a18]">
                {query.trim()
                  ? `Results for “${query.trim()}”`
                  : `More ${config.pageTitle}`}
              </h2>
              <Link
                href="/media"
                className="text-[14px] font-semibold text-[#009ecc] hover:underline"
              >
                ← Back to All Media
              </Link>
            </div>

            {shownItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {shownItems.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/media/messages/${item.slug}`}
                    className="group relative block aspect-video w-full rounded-[8px] overflow-hidden shadow-[0_3px_12px_rgba(0,0,0,0.14)]"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px"
                      loading="lazy"
                      className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ background: item.overlayTint }}
                    />
                    <div className="relative z-10 h-full w-full p-5 flex flex-col justify-between text-white">
                      <span className="inline-block self-start px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded bg-black/55 text-white border border-white/20">
                        {item.badge ?? item.subtitle}
                      </span>
                      <div>
                        <p className="text-[20px] sm:text-[22px] font-black leading-tight uppercase">
                          {item.title}
                        </p>
                        <p className="text-xs sm:text-sm text-white/85 mt-1">
                          {item.parts.length}{" "}
                          {item.parts.length === 1 ? "Part" : "Parts"}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-[#404041] py-8">
                No videos matched your search.{" "}
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-[#009ecc] font-semibold hover:underline cursor-pointer"
                >
                  Reset search
                </button>
              </p>
            )}

            {hasMore && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + 9)}
                  className="lc-btn-primary-light px-8 py-2.5 text-[15px] cursor-pointer"
                >
                  Show More
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
