"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MediaCardItem, MediaSectionData } from "@/lib/media";
import { usePreviewToast } from "./PreviewToastContext";

function SectionPattern({
  pattern,
}: {
  pattern?: MediaSectionData["pattern"];
}) {
  if (!pattern) return null;

  if (pattern === "loop-blobs") {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      >
        <svg
          viewBox="0 0 400 400"
          className="absolute -top-24 -left-24 w-72 h-72 opacity-90"
        >
          <path
            d="M40,120 C70,20 200,10 250,90 C300,170 210,270 120,250 C30,230 10,220 40,120 Z"
            fill="#00b3e5"
          />
        </svg>
        <svg
          viewBox="0 0 400 400"
          className="absolute -bottom-24 -left-12 w-64 h-64 opacity-90"
        >
          <path
            d="M60,80 C150,20 290,80 280,190 C270,300 130,330 60,250 C-10,170 -30,140 60,80 Z"
            fill="#ff6a00"
          />
        </svg>
        <svg
          viewBox="0 0 400 400"
          className="absolute -top-20 -right-20 w-72 h-72 opacity-90"
        >
          <path
            d="M90,50 C190,10 310,90 280,200 C250,310 110,290 60,210 C10,130 -10,90 90,50 Z"
            fill="#ffba0c"
          />
        </svg>
        <svg
          viewBox="0 0 400 400"
          className="absolute -bottom-24 -right-12 w-64 h-64 opacity-90"
        >
          <path
            d="M80,90 C160,30 300,90 270,210 C240,330 90,310 40,220 C-10,130 0,150 80,90 Z"
            fill="#e91e8c"
          />
        </svg>
      </div>
    );
  }

  if (pattern === "konnect-hex") {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none select-none opacity-35"
      >
        <svg
          viewBox="0 0 260 260"
          fill="none"
          stroke="#4ade80"
          strokeWidth="3"
          className="absolute -top-8 -left-10 w-60 h-60"
        >
          <polygon points="80,20 135,52 135,116 80,148 25,116 25,52" />
          <polygon points="150,70 205,102 205,166 150,198 95,166 95,102" />
        </svg>
        <svg
          viewBox="0 0 260 260"
          fill="none"
          stroke="#4ade80"
          strokeWidth="3"
          className="absolute -bottom-10 -right-8 w-64 h-64"
        >
          <polygon points="120,30 185,68 185,144 120,182 55,144 55,68" />
          <polygon points="180,100 235,132 235,196 180,228 125,196 125,132" />
        </svg>
      </div>
    );
  }

  if (pattern === "crosstown-geo") {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none select-none opacity-20"
      >
        <svg
          viewBox="0 0 800 320"
          fill="none"
          stroke="#064e78"
          strokeWidth="3"
          className="w-full h-full object-cover"
        >
          <circle cx="90" cy="60" r="24" />
          <polygon points="220,40 250,90 190,90" />
          <path d="M340,70 Q360,40 380,70 T420,70" />
          <circle cx="640" cy="240" r="28" />
          <polygon points="720,60 755,110 685,110" />
          <path d="M120,250 Q145,220 170,250 T220,250" />
        </svg>
      </div>
    );
  }

  if (pattern === "early-waves") {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      >
        <svg
          viewBox="0 0 300 300"
          className="absolute -top-20 -left-20 w-64 h-64 opacity-85"
        >
          <circle cx="110" cy="110" r="105" fill="#ffd60c" />
        </svg>
        <svg
          viewBox="0 0 300 300"
          className="absolute -bottom-24 -right-12 w-72 h-72 opacity-85"
        >
          <circle cx="180" cy="180" r="120" fill="#10b981" />
        </svg>
        <svg
          viewBox="0 0 300 300"
          className="absolute -top-20 right-16 w-48 h-48 opacity-75"
        >
          <circle cx="150" cy="90" r="75" fill="#4f46e5" />
        </svg>
      </div>
    );
  }

  return null;
}

function MediaCard({
  item,
  shape,
  onSelect,
  index,
  total,
  eager,
}: {
  item: MediaCardItem;
  shape: "landscape" | "square";
  onSelect: (item: MediaCardItem) => void;
  index: number;
  total: number;
  eager?: boolean;
}) {
  const sizeClass =
    shape === "square"
      ? "w-[132px] h-[132px] sm:w-[200px] sm:h-[200px]"
      : "w-[267px] h-[150px] sm:w-[381px] sm:h-[210px]";

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}: ${item.title}`}
      className={`lc-carousel-slide shrink-0 ${sizeClass}`}
    >
      <a
        href={`#${item.id}`}
        onClick={(e) => {
          e.preventDefault();
          onSelect(item);
        }}
        className="relative block w-full h-full rounded-[8px] overflow-hidden shadow-[0_3px_10px_rgba(0,0,0,0.18)] group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009ecc]"
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes={
            shape === "square"
              ? "(max-width: 640px) 132px, 200px"
              : "(max-width: 640px) 267px, 381px"
          }
          loading={eager && index < 4 ? "eager" : "lazy"}
          className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: item.overlayTint }}
        />

        {/* Graphic Card Art Overlay */}
        <div className="relative z-10 h-full w-full p-4 flex flex-col justify-between text-white">
          <div className="flex items-start justify-between gap-2">
            {item.badge ? (
              <span
                className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded ${
                  item.badge === "CGLP"
                    ? "bg-[#00a8d8] text-white"
                    : item.badge === "LC NOW"
                      ? "bg-white/90 text-[#191a18] rounded-full"
                      : item.badge === "Konnect"
                        ? "bg-white text-[#082553]"
                        : item.badge === "CROSSTOWN"
                          ? "bg-white text-[#0caee8] rounded-full"
                          : "bg-black/60 text-white border border-white/25"
                }`}
              >
                {item.badge}
              </span>
            ) : (
              <span />
            )}
          </div>

          <div
            className={
              item.accentStyle === "display" || item.accentStyle === "album"
                ? "my-auto text-center px-2"
                : "text-left"
            }
          >
            <p
              className={`font-black leading-[1.08] tracking-tight drop-shadow-sm ${
                shape === "square"
                  ? "text-[16px] sm:text-[21px]"
                  : item.accentStyle === "display"
                    ? "text-[22px] sm:text-[28px] uppercase tracking-wide"
                    : "text-[18px] sm:text-[22px]"
              }`}
            >
              {item.title}
            </p>
            {item.subtitle && (
              <p className="text-[11px] sm:text-[13px] font-semibold text-white/85 mt-1 tracking-wide uppercase">
                {item.subtitle}
              </p>
            )}
          </div>

          <div className="h-1" />
        </div>
      </a>
    </div>
  );
}

export function MediaCarouselSection({
  section,
  filteredItems,
  eager = false,
}: {
  section: MediaSectionData;
  filteredItems?: MediaCardItem[];
  eager?: boolean;
}) {
  const items = filteredItems ?? section.items;
  const trackRef = useRef<HTMLDivElement>(null);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(items.length > 1);
  const [statusMessage, setStatusMessage] = useState("");
  const userScrolledRef = useRef(false);
  const { notify } = usePreviewToast();

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const prevDisabled = track.scrollLeft <= 4;
    const nextDisabled =
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;

    if (prevDisabled && document.activeElement === prevBtnRef.current) {
      nextBtnRef.current?.focus();
    } else if (nextDisabled && document.activeElement === nextBtnRef.current) {
      prevBtnRef.current?.focus();
    }

    setCanPrev(!prevDisabled);
    setCanNext(!nextDisabled);

    if (userScrolledRef.current && track.children.length > 0) {
      const firstChild = track.children[0] as HTMLElement;
      const stepWidth = firstChild.offsetWidth + 16;
      const approxIndex = Math.min(
        items.length,
        Math.max(1, Math.round(track.scrollLeft / stepWidth) + 1)
      );
      setStatusMessage(
        `${section.title}: showing item ${approxIndex} of ${items.length}`
      );
    }
  }, [items.length, section.title]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateScrollState();

    const supportsScrollEnd = "onscrollend" in window;
    let debounceTimer: number | undefined;
    const onScroll = () => {
      if (supportsScrollEnd) {
        updateScrollState();
        return;
      }
      window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(updateScrollState, 120);
    };
    const onScrollEnd = () => updateScrollState();

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("resize", updateScrollState);
    return () => {
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("resize", updateScrollState);
      window.clearTimeout(debounceTimer);
    };
  }, [updateScrollState]);

  const scrollByStep = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    userScrolledRef.current = true;
    const card = track.children[0] as HTMLElement | undefined;
    const step = (card ? card.offsetWidth + 16 : 360) * direction;
    track.scrollBy({ left: step, behavior: "smooth" });
  };

  const handleCardSelect = (item: MediaCardItem) => {
    notify(
      `${section.title}: ${item.title}`,
      "Series & episode playback pages will connect in the next phase."
    );
  };

  const HeadingTag = section.headingTag;
  const isDark = section.theme === "dark";
  const textColor = isDark ? "text-white" : "text-[#191a18]";
  const bodyColor = isDark ? "text-white/90" : "text-[#404041]";

  const carouselBlock = (
    <div className="relative">
      {/* Desktop Prev/Next Buttons */}
      <div
        aria-hidden={!canPrev && !canNext}
        className="hidden sm:flex items-center justify-between pointer-events-none absolute inset-y-0 -inset-x-3 z-20"
      >
        <button
          ref={prevBtnRef}
          type="button"
          disabled={!canPrev}
          onClick={() => scrollByStep(-1)}
          aria-label={`Previous ${section.title}`}
          className={`pointer-events-auto w-11 h-11 rounded-full bg-white text-[#191a18] shadow-[0_2px_10px_rgba(0,0,0,0.22)] flex items-center justify-center transition-opacity cursor-pointer ${
            canPrev
              ? "opacity-100 hover:bg-[#f6f6f6]"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
            aria-hidden="true"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <button
          ref={nextBtnRef}
          type="button"
          disabled={!canNext}
          onClick={() => scrollByStep(1)}
          aria-label={`Next ${section.title}`}
          className={`pointer-events-auto w-11 h-11 rounded-full bg-white text-[#191a18] shadow-[0_2px_10px_rgba(0,0,0,0.22)] flex items-center justify-center transition-opacity cursor-pointer ${
            canNext
              ? "opacity-100 hover:bg-[#f6f6f6]"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
            aria-hidden="true"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Horizontally Scrollable Track */}
      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label={`${section.title} slides`}
        onPointerDown={() => {
          userScrolledRef.current = true;
        }}
        className="lc-carousel-track gap-4 pb-1"
      >
        {items.map((item, idx) => (
          <MediaCard
            key={item.id}
            item={item}
            shape={section.cardShape}
            onSelect={handleCardSelect}
            index={idx}
            total={items.length}
            eager={eager}
          />
        ))}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </div>
  );

  const viewAllButton = (
    <a
      href={section.viewAllHref}
      onClick={(e) => {
        e.preventDefault();
        notify(
          `${section.title} — View All`,
          "Category archive pages will be added in the next phase."
        );
      }}
      className="inline-flex items-center justify-center bg-[#ececec] hover:bg-[#dad8d6] text-[#2d2d2e] text-[12px] font-bold rounded-[4px] px-3 py-1.5 min-w-[72px] min-h-[31px] transition-colors whitespace-nowrap shrink-0"
    >
      View All
    </a>
  );

  return (
    <section
      id={section.id}
      aria-roledescription="carousel"
      aria-label={section.title}
      style={{ backgroundColor: section.backgroundColor }}
      className="relative overflow-hidden w-full py-10 sm:py-14"
    >
      <SectionPattern pattern={section.pattern} />

      <div className="relative z-10 lc-container">
        {section.layout === "full" ? (
          <div>
            <div className="flex items-center justify-between gap-4 mb-5">
              <HeadingTag
                className={`text-[24px] sm:text-[32px] font-bold leading-[1.2] ${textColor}`}
              >
                {section.title}
              </HeadingTag>
              {viewAllButton}
            </div>
            {carouselBlock}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="flex items-center justify-between gap-4 mb-2 lg:block">
                <div>
                  <HeadingTag
                    className={`text-[28px] sm:text-[36px] font-bold leading-[1.15] ${textColor}`}
                  >
                    {section.title}
                  </HeadingTag>
                  {section.subtitle && (
                    <p
                      className={`text-[15px] sm:text-[18px] font-semibold mt-1 ${textColor}`}
                    >
                      {section.subtitle}
                    </p>
                  )}
                </div>
                <div className="lg:hidden">{viewAllButton}</div>
              </div>

              {section.description && (
                <p
                  className={`text-[16px] sm:text-[18px] font-normal leading-[1.55] mt-3 ${bodyColor}`}
                >
                  {section.description}
                </p>
              )}
            </div>

            <div className="lg:col-span-7 min-w-0">
              <div className="hidden lg:flex justify-end mb-3">
                {viewAllButton}
              </div>
              {carouselBlock}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
