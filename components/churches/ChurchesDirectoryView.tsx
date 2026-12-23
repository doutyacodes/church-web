"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CampusLocation, STATE_LOCATIONS } from "@/lib/locations";

const LocationsMap = dynamic(() => import("@/components/LocationsMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#eae6dd] flex items-center justify-center text-[14.5px] font-medium text-[#55524d]">
      Loading interactive churches map...
    </div>
  ),
});

interface FlatChurchEntry {
  campus: CampusLocation;
  stateName: string;
}

export function ChurchesDirectoryView() {
  const searchParams = useSearchParams();
  const initialStateParam = searchParams.get("open");

  const resolvedInitialState = useMemo(() => {
    if (!initialStateParam) return null;
    const match = STATE_LOCATIONS.find(
      (s) => s.state.toLowerCase() === initialStateParam.toLowerCase()
    );
    return match ? match.state : null;
  }, [initialStateParam]);

  const [selectedStateName, setSelectedStateName] = useState<string | null>(
    resolvedInitialState
  );
  const [selectedCampusId, setSelectedCampusId] = useState<string | null>(null);
  const [directoryQuery, setDirectoryQuery] = useState("");

  const totalCampuses = useMemo(
    () => STATE_LOCATIONS.reduce((sum, item) => sum + item.campuses.length, 0),
    []
  );

  const normalizedQuery = directoryQuery.trim().toLowerCase();

  const matchingChurches = useMemo<FlatChurchEntry[]>(() => {
    if (!normalizedQuery) return [];
    const results: FlatChurchEntry[] = [];
    for (const region of STATE_LOCATIONS) {
      const regionMatch =
        region.state.toLowerCase().includes(normalizedQuery) ||
        region.abbr.toLowerCase().includes(normalizedQuery);
      for (const campus of region.campuses) {
        if (
          regionMatch ||
          campus.name.toLowerCase().includes(normalizedQuery) ||
          campus.address.toLowerCase().includes(normalizedQuery)
        ) {
          results.push({ campus, stateName: region.state });
        }
      }
    }
    return results;
  }, [normalizedQuery]);

  const activeState = selectedStateName
    ? STATE_LOCATIONS.find((s) => s.state === selectedStateName) || null
    : null;

  const handleStateClick = (stateName: string) => {
    setSelectedStateName(stateName);
    setSelectedCampusId(null);
  };

  const handleBackToStates = () => {
    setSelectedStateName(null);
    setSelectedCampusId(null);
    setDirectoryQuery("");
  };

  const handleSelectSearchResult = (entry: FlatChurchEntry) => {
    setSelectedStateName(entry.stateName);
    setSelectedCampusId(entry.campus.id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181716]">
      <Header />

      <main className="flex-1 w-full">
        <section
          aria-label="Churches directory and interactive map"
          className="w-full grid grid-cols-1 lg:grid-cols-[400px_1fr] xl:grid-cols-[420px_1fr]"
        >
          {/* Interactive Map Canvas — Top on mobile, Right side flush on desktop */}
          <div
            role="region"
            aria-label="Interactive map of church locations"
            className="order-1 lg:order-2 h-[420px] sm:h-[500px] lg:h-[calc(100dvh-77px)] lg:min-h-[640px] w-full relative z-0"
          >
            <LocationsMap
              selectedStateName={selectedStateName}
              selectedCampusId={selectedCampusId}
              onSelectCampus={(id) => {
                const owner = STATE_LOCATIONS.find((s) =>
                  s.campuses.some((c) => c.id === id)
                );
                if (owner && owner.state !== selectedStateName) {
                  setSelectedStateName(owner.state);
                }
                setSelectedCampusId(id);
              }}
            />
          </div>

          {/* Left Directory Sidebar */}
          <aside className="order-2 lg:order-1 bg-white flex flex-col max-h-[560px] lg:max-h-none lg:h-[calc(100dvh-77px)] lg:min-h-[640px] border-t lg:border-t-0 lg:border-r border-[#e5dfd5] min-w-0">
            {/* Compact Sidebar Header */}
            <div className="px-5 py-4 bg-[#f8f6f2] border-b border-[#e5dfd5] flex items-center justify-between gap-3">
              <h1 className="text-[19px] font-bold text-[#181716] leading-snug">
                Churches &amp; Parishes
              </h1>
              <span className="text-[13px] font-semibold text-[#6e6a64] shrink-0">
                {STATE_LOCATIONS.length} Regions &bull; {totalCampuses}
              </span>
            </div>

            {/* Directory Search Filter */}
            <div className="px-5 py-3.5 bg-white border-b border-[#ece6dc] space-y-2">
              <label htmlFor="church-directory-filter" className="visually-hidden">
                Filter churches by state, city, or address
              </label>
              <div className="relative flex items-center">
                <input
                  id="church-directory-filter"
                  type="search"
                  value={directoryQuery}
                  onChange={(e) => setDirectoryQuery(e.target.value)}
                  placeholder="Filter by state, city, or address..."
                  className="w-full min-h-11 pl-3.5 pr-16 rounded-lg bg-[#faf9f6] border border-[#ddd5c8] text-[14px] text-[#181716] placeholder-[#78726a] focus:outline-none focus:bg-white focus:border-[#7d1422] focus:ring-2 focus:ring-[#7d1422]/15"
                />
                {directoryQuery && (
                  <button
                    type="button"
                    onClick={() => setDirectoryQuery("")}
                    className="absolute right-2 px-2.5 py-1 rounded text-[12.5px] font-semibold text-[#7d1422] hover:bg-[#f4f0e8] cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              {normalizedQuery && (
                <p className="text-[12.5px] font-medium text-[#55524d]">
                  {matchingChurches.length} matching location
                  {matchingChurches.length === 1 ? "" : "s"}
                </p>
              )}
            </div>

            {/* Scrollable Region / Church Directory */}
            <div className="flex-1 overflow-y-auto overscroll-contain">
              {normalizedQuery ? (
                matchingChurches.length === 0 ? (
                  <div className="p-8 text-center space-y-3">
                    <p className="text-[15px] font-semibold text-[#181716]">
                      No churches matched &ldquo;{directoryQuery.trim()}&rdquo;.
                    </p>
                    <button
                      type="button"
                      onClick={() => setDirectoryQuery("")}
                      className="px-4 py-2 rounded-md bg-[#7d1422] text-white text-[13.5px] font-semibold cursor-pointer"
                    >
                      Reset Filter
                    </button>
                  </div>
                ) : (
                  <ul className="list-none m-0 p-0">
                    {matchingChurches.map((entry) => {
                      const isSelected = entry.campus.id === selectedCampusId;
                      return (
                        <li
                          key={entry.campus.id}
                          className={`border-b border-[#ece6dc] transition-colors ${
                            isSelected ? "bg-[#f8f3ee]" : "hover:bg-[#faf9f6]"
                          }`}
                        >
                          <div className="px-5 py-3.5 flex items-start justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => handleSelectSearchResult(entry)}
                              className="flex items-start gap-3 text-left min-w-0 flex-1 min-h-11 cursor-pointer"
                            >
                              <span
                                className={`w-7 h-7 rounded-full text-white text-[12.5px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                                  isSelected ? "bg-[#520a14]" : "bg-[#7d1422]"
                                }`}
                              >
                                {entry.campus.letter}
                              </span>
                              <div className="min-w-0">
                                <p className="text-[15.5px] font-bold text-[#181716] leading-snug">
                                  {entry.campus.name}
                                </p>
                                <p className="text-[13px] text-[#55524d] leading-snug mt-0.5">
                                  {entry.campus.address} &bull; {entry.stateName}
                                </p>
                              </div>
                            </button>

                            <Link
                              href={`/locations/${entry.campus.id}`}
                              className="text-[13px] font-bold text-[#7d1422] hover:underline whitespace-nowrap shrink-0 min-h-11 inline-flex items-center px-1"
                            >
                              Details
                            </Link>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )
              ) : !activeState ? (
                <ul className="list-none m-0 p-0">
                  {STATE_LOCATIONS.map((item) => (
                    <li
                      key={item.state}
                      className="border-b border-[#ece6dc] last:border-b-0"
                    >
                      <button
                        type="button"
                        onClick={() => handleStateClick(item.state)}
                        className="w-full min-h-[54px] px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#f8f6f2] group transition-colors cursor-pointer"
                      >
                        <span className="text-[16.5px] font-bold text-[#181716] group-hover:text-[#7d1422] transition-colors">
                          {item.state}
                        </span>
                        <span className="text-[13px] font-medium text-[#6e6a64] shrink-0">
                          {item.campuses.length}{" "}
                          {item.campuses.length === 1 ? "church" : "churches"}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div>
                  <div className="px-5 py-3 bg-[#f8f6f2] border-b border-[#ece6dc] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleBackToStates}
                      className="min-h-10 inline-flex items-center gap-2 text-[14px] font-bold text-[#7d1422] hover:underline cursor-pointer"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="w-4 h-4 shrink-0"
                      >
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                      <span>All Regions</span>
                    </button>

                    <span className="text-[13px] font-medium text-[#6e6a64]">
                      {activeState.campuses.length}{" "}
                      {activeState.campuses.length === 1
                        ? "location"
                        : "locations"}
                    </span>
                  </div>

                  <div className="px-5 py-3.5 border-b border-[#ece6dc]">
                    <h2 className="text-[20px] font-bold text-[#181716]">
                      {activeState.state}
                    </h2>
                  </div>

                  <ul className="list-none m-0 p-0">
                    {activeState.campuses.map((campus) => {
                      const isSelected = campus.id === selectedCampusId;
                      return (
                        <li
                          key={campus.id}
                          className={`border-b border-[#ece6dc] last:border-b-0 transition-colors ${
                            isSelected ? "bg-[#f8f3ee]" : "hover:bg-[#faf9f6]"
                          }`}
                        >
                          <div className="px-5 py-3.5 flex items-start justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setSelectedCampusId(campus.id)}
                              className="flex items-start gap-3.5 text-left min-w-0 flex-1 min-h-11 cursor-pointer"
                            >
                              <span
                                className={`w-7 h-7 rounded-full text-white text-[13px] font-bold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                  isSelected ? "bg-[#520a14]" : "bg-[#7d1422]"
                                }`}
                              >
                                {campus.letter}
                              </span>
                              <div className="min-w-0">
                                <p className="text-[16px] font-bold text-[#181716] leading-snug">
                                  {campus.name}
                                </p>
                                <p className="text-[13.5px] text-[#55524d] leading-snug mt-0.5">
                                  {campus.address}
                                </p>
                              </div>
                            </button>

                            <Link
                              href={`/locations/${campus.id}`}
                              aria-label={`View ${campus.name} church details`}
                              className="text-[13.5px] font-bold text-[#7d1422] hover:underline whitespace-nowrap shrink-0 min-h-11 inline-flex items-center px-1"
                            >
                              Details
                            </Link>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            {/* Clean Minimal Footer Strip Inside Sidebar */}
            <div className="px-5 py-3.5 bg-[#f8f6f2] border-t border-[#e5dfd5] flex flex-wrap items-center justify-between gap-3 text-[13.5px]">
              <Link
                href="/media"
                className="font-semibold text-[#7d1422] hover:underline min-h-9 inline-flex items-center"
              >
                Online Worship &amp; Media
              </Link>
              <a
                href="https://wa.me/918606815628"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#4a4744] hover:text-[#181716] min-h-9 inline-flex items-center"
              >
                Parish Support
              </a>
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </div>
  );
}
