"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HERO_CAROUSEL_SLIDES } from "@/lib/jacobite-home";

export function HeroSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");
  const pendingTargetRef = useRef<number | null>(null);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);

  const slideCount = HERO_CAROUSEL_SLIDES.length;

  const scrollToSlide = useCallback(
    (targetIndex: number) => {
      const track = trackRef.current;
      if (!track) return;
      const wrapped = ((targetIndex % slideCount) + slideCount) % slideCount;
      const slideEl = track.children[wrapped] as HTMLElement | undefined;
      if (!slideEl) return;

      pendingTargetRef.current = wrapped;
      setActiveIndex(wrapped);
      track.scrollTo({
        left: slideEl.offsetLeft,
        behavior: window.matchMedia("(prefers-reduced-motion: no-preference)").matches
          ? "smooth"
          : "auto",
      });
    },
    [slideCount]
  );

  const syncFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    if (pendingTargetRef.current !== null) return;

    const width = track.clientWidth || 1;
    const nearest = Math.round(track.scrollLeft / width);
    const clamped = Math.max(0, Math.min(slideCount - 1, nearest));
    setActiveIndex((prev) => (prev === clamped ? prev : clamped));
  }, [slideCount]);

  const handleSettled = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const width = track.clientWidth || 1;
    const settled = Math.max(
      0,
      Math.min(slideCount - 1, Math.round(track.scrollLeft / width))
    );
    pendingTargetRef.current = null;
    setActiveIndex(settled);
    setStatusMessage(
      `Slide ${settled + 1} of ${slideCount}: ${HERO_CAROUSEL_SLIDES[settled]?.caption}`
    );
  }, [slideCount]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        syncFromScroll();
      });

      if (!("onscrollend" in window)) {
        if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
        settleTimerRef.current = setTimeout(handleSettled, 140);
      }
    };

    const onScrollEnd = () => {
      handleSettled();
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("scrollend", onScrollEnd);

    return () => {
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("scrollend", onScrollEnd);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    };
  }, [syncFromScroll, handleSettled]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Jacobite Syriac Orthodox Church highlights"
      className="relative w-full h-[clamp(480px,calc(100dvh-76px),640px)] bg-[#141312] overflow-hidden"
    >
      {/* Full-Bleed Edge-to-Edge Carousel Track */}
      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label="Church gallery slides"
        className="lc-carousel-track relative w-full h-full"
      >
        {HERO_CAROUSEL_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${slideCount}`}
            className="lc-carousel-slide shrink-0 w-full h-full relative bg-[#141312]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.src}
              alt={slide.alt}
              fetchPriority={idx === 0 ? "high" : "low"}
              loading={idx === 0 ? "eager" : "lazy"}
              className="w-full h-full object-cover object-[center_35%]"
            />
          </div>
        ))}
      </div>

      {/* Editorial Two-Stop Gradient Scrim for Crisp Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#121110]/95 via-[#121110]/45 to-[#121110]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-0 z-10 bg-gradient-to-r from-[#121110]/85 via-[#121110]/35 to-transparent"
      />

      {/* Unified Bottom Architectural Row: Editorial Headline (Left) + Docked Slide Controls (Right) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 pb-7 sm:pb-10 lg:pb-12 pt-10">
        <div className="jsc-container flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="pointer-events-auto max-w-[560px] text-white">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#dfc38e] mb-2.5">
              See of Antioch &amp; Malankara
            </p>
            <h1 className="text-[32px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.08] tracking-[-0.02em] text-white mb-3">
              Ancient Faith.
              <br />
              Living Tradition.
            </h1>
            <p className="text-[15px] sm:text-[16.5px] text-white/88 leading-[1.58] mb-5 max-w-[500px]">
              Planted in India by St. Thomas the Apostle in AD 52 under the Holy Apostolic See of Antioch (AD 37). Connected across generations and continents.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/organization"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-white hover:bg-[#f2ede4] text-[#181716] text-[14px] font-bold transition-colors"
              >
                Discover Our Church
              </Link>
              <Link
                href="/churches"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-white/45 hover:border-white bg-[#141312]/40 hover:bg-[#141312]/75 text-white text-[14px] font-semibold transition-colors"
              >
                Explore Churches
              </Link>
            </div>
          </div>

          {/* Bottom-Right Docked Carousel Controls — Zero Overlap Over Text or Faces */}
          <div className="pointer-events-auto flex flex-col md:items-end gap-2.5 shrink-0">
            <p className="text-[12.5px] font-medium text-white/85">
              {HERO_CAROUSEL_SLIDES[activeIndex]?.caption}
            </p>

            <div className="inline-flex items-center gap-2 bg-[#141312]/70 backdrop-blur-sm border border-white/15 rounded-full px-2 py-1">
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                aria-label="Previous slide"
                className="w-8 h-8 rounded-full hover:bg-white/15 text-white flex items-center justify-center transition-colors cursor-pointer touch-manipulation"
              >
                <span aria-hidden="true" className="text-[18px] leading-none">
                  &#8249;
                </span>
              </button>

              <nav
                aria-label="Choose a slide"
                className="flex items-center gap-0.5"
              >
                {HERO_CAROUSEL_SLIDES.map((slide, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}: ${slide.caption}`}
                      aria-current={isCurrent ? "true" : undefined}
                      className="p-2 cursor-pointer touch-manipulation flex items-center justify-center"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all ${
                          isCurrent
                            ? "w-6 bg-white outline outline-1 outline-white/75"
                            : "w-1.5 bg-white/45 hover:bg-white/80"
                        }`}
                      />
                    </button>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                aria-label="Next slide"
                className="w-8 h-8 rounded-full hover:bg-white/15 text-white flex items-center justify-center transition-colors cursor-pointer touch-manipulation"
              >
                <span aria-hidden="true" className="text-[18px] leading-none">
                  &#8250;
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </section>
  );
}
