"use client";

import React, { Suspense, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { STATE_LOCATIONS } from "@/lib/locations";

const LocationsMap = dynamic(() => import("@/components/LocationsMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#e6ebe4] flex items-center justify-center text-sm text-[#404041]">
      Loading interactive campus map...
    </div>
  ),
});

function GlobeIconSvg() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="w-[25px] h-[25px] shrink-0"
    >
      <circle cx="12" cy="12" r="10" fill="#77CCE7" />
      <path
        d="M12 2C9.5 4.8 8.2 8.2 8.2 12C8.2 15.8 9.5 19.2 12 22M12 2C14.5 4.8 15.8 8.2 15.8 12C15.8 15.8 14.5 19.2 12 22M2.6 9H21.4M2.6 15H21.4"
        stroke="#ffffff"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function LocationsInner() {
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
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 w-full mb-12 lg:mb-[72px]">
        <section
          aria-label="Church campus locations directory and map"
          className="w-full grid grid-cols-1 lg:grid-cols-[404px_1fr] border-t border-[#ececec]"
        >
          {/* Map Panel: Top on mobile (506px), Right on desktop (801px) */}
          <div className="order-1 lg:order-2 h-[460px] sm:h-[506px] lg:h-[801px] w-full relative z-0">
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

          {/* Left Directory Panel: Below map on mobile, 404px left sidebar on desktop */}
          <aside className="order-2 lg:order-1 bg-white lg:h-[801px] lg:overflow-y-auto border-r border-[#ececec] flex flex-col">
            {/* Heading */}
            <div className="px-5 py-4 border-b border-[#ececec] text-center">
              <h1 className="text-[18px] font-bold text-[#191a18] leading-snug">
                One church in multiple locations
              </h1>
            </div>

            {/* Life.Church Online Row */}
            <div className="px-5 py-3.5 border-b border-[#ececec] flex items-center justify-between gap-3">
              <Link
                href="/#online"
                className="inline-flex items-center gap-2.5 text-[15px] font-bold text-[#191a18] hover:text-[#009ecc] transition-colors"
              >
                <GlobeIconSvg />
                <span>Life.Church Online</span>
              </Link>
              <Link
                href="/#online"
                className="inline-flex items-center justify-center bg-[#fdeae6] text-[#e33300] text-[10px] font-bold uppercase px-2.5 py-1 rounded-full tracking-wide whitespace-nowrap hover:bg-[#fbd7cf] transition-colors"
              >
                LIVE NOW
              </Link>
            </div>

            {/* Directory Content: All States OR Drill-Down State Campuses */}
            <div className="flex-1">
              {!activeState ? (
                <ul className="list-none m-0 p-0">
                  {STATE_LOCATIONS.map((item) => (
                    <li
                      key={item.state}
                      className="border-b border-[#ececec]"
                    >
                      <button
                        type="button"
                        onClick={() => handleStateClick(item.state)}
                        className="w-full text-left px-6 py-4 text-[18px] font-bold text-[#191a18] hover:bg-[#f7f7f7] hover:text-[#009ecc] transition-colors cursor-pointer"
                      >
                        {item.state}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div>
                  <div className="px-6 py-3.5 border-b border-[#ececec]">
                    <button
                      type="button"
                      onClick={handleBackToStates}
                      className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-[#009ecc] hover:underline cursor-pointer"
                    >
                      <span
                        aria-hidden="true"
                        className="w-6 h-6 rounded-full bg-[#0caee8] text-white inline-flex items-center justify-center shrink-0"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-3.5 h-3.5"
                        >
                          <polyline points="15 18 9 12 15 6" />
                        </svg>
                      </span>
                      <span>View all states</span>
                    </button>
                  </div>

                  <div className="px-6 py-3.5 border-b border-[#ececec]">
                    <h2 className="text-[22px] font-bold text-[#191a18]">
                      {activeState.state}
                    </h2>
                  </div>

                  <ul className="list-none m-0 p-0">
                    {activeState.campuses.map((campus) => {
                      const isSelected = campus.id === selectedCampusId;
                      return (
                        <li
                          key={campus.id}
                          className={`border-b border-[#ececec] transition-colors ${
                            isSelected ? "bg-[#e7faff]" : "hover:bg-[#f7f7f7]"
                          }`}
                        >
                          <div className="px-6 py-4 flex items-start justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setSelectedCampusId(campus.id)}
                              className="flex items-start gap-3.5 text-left min-w-0 flex-1 cursor-pointer"
                            >
                              <span className="w-7 h-7 rounded-full bg-[#2d2d2e] text-white text-[13px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {campus.letter}
                              </span>
                              <div className="min-w-0">
                                <p className="text-[16px] font-bold text-[#191a18] leading-snug">
                                  {campus.name}
                                </p>
                                <p className="text-[14px] text-[#666667] leading-snug mt-0.5">
                                  {campus.address}
                                </p>
                              </div>
                            </button>

                            <Link
                              href={`/locations/${campus.id}`}
                              aria-label={`View Life.Church ${campus.name} details`}
                              className="text-[13px] font-bold text-[#009ecc] hover:underline whitespace-nowrap shrink-0 mt-1"
                            >
                              Details ›
                            </Link>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            {/* Bottom Link -> /cities */}
            <div className="px-6 py-6 text-center">
              <Link
                href="/cities"
                className="text-[15px] font-semibold text-[#009ecc] hover:underline"
              >
                Bring Life.Church to Your City
              </Link>
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function LocationsPage() {
  return (
    <Suspense fallback={null}>
      <LocationsInner />
    </Suspense>
  );
}
