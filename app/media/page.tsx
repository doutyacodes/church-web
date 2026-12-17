"use client";

import React, { useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MediaCarouselSection } from "@/components/MediaCarousel";
import { MEDIA_SECTIONS } from "@/lib/media";

export default function MediaPage() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  const activeQuery = (submittedQuery || query).trim().toLowerCase();

  const filteredSections = useMemo(() => {
    if (!activeQuery) return MEDIA_SECTIONS;

    return MEDIA_SECTIONS.map((section) => {
      const sectionMatches =
        section.title.toLowerCase().includes(activeQuery) ||
        section.description?.toLowerCase().includes(activeQuery) ||
        section.subtitle?.toLowerCase().includes(activeQuery);

      if (sectionMatches) {
        return section;
      }

      const matchingItems = section.items.filter(
        (item) =>
          item.title.toLowerCase().includes(activeQuery) ||
          item.subtitle?.toLowerCase().includes(activeQuery)
      );

      if (matchingItems.length === 0) return null;
      return {
        ...section,
        items: matchingItems,
      };
    }).filter((s): s is NonNullable<typeof s> => s !== null);
  }, [activeQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(query);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 w-full">
        {/* Centered Media Search Pill */}
        <section
          aria-label="Search messages and media"
          className="bg-white w-full py-4 sm:py-5 border-t border-[#f0f0f0]"
        >
          <div className="lc-container">
            <search>
              <form
                onSubmit={handleSubmit}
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
                  <label htmlFor="media-search-input" className="sr-only">
                    Search Life.Church Messages
                  </label>
                  <input
                    id="media-search-input"
                    type="search"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      if (!e.target.value.trim()) setSubmittedQuery("");
                    }}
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

            {activeQuery && (
              <div className="max-w-[700px] mx-auto mt-3 flex items-center justify-between text-sm text-[#404041] px-2">
                <span>
                  Showing {filteredSections.length}{" "}
                  {filteredSections.length === 1 ? "category" : "categories"}{" "}
                  matching &ldquo;{activeQuery}&rdquo;
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSubmittedQuery("");
                  }}
                  className="text-[#009ecc] font-semibold hover:underline cursor-pointer"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 10 Media Category Carousels */}
        {filteredSections.length > 0 ? (
          filteredSections.map((section, sectionIdx) => (
            <MediaCarouselSection
              key={section.id}
              section={section}
              eager={sectionIdx === 0}
            />
          ))
        ) : (
          <section className="py-16 text-center px-4">
            <h2 className="text-2xl font-bold text-[#191a18] mb-2">
              No matching media found
            </h2>
            <p className="text-[#404041] mb-6">
              Try searching for &ldquo;Worship&rdquo;, &ldquo;Christmas&rdquo;,
              &ldquo;Leadership&rdquo;, or &ldquo;Kids&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSubmittedQuery("");
              }}
              className="lc-btn-primary-light px-6 py-2.5 text-sm cursor-pointer"
            >
              Show all categories
            </button>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
