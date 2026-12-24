"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { HeroSlideDto } from "@/lib/interactive/server/queries";

interface InteractiveHeroCarouselProps {
  slides: HeroSlideDto[];
}

export function InteractiveHeroCarousel({
  slides,
}: InteractiveHeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const count = slides.length;

  useEffect(() => {
    if (count <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [count]);

  if (count === 0) return null;
  const active = slides[index % count];

  const prevSlide = () => setIndex((prev) => (prev - 1 + count) % count);
  const nextSlide = () => setIndex((prev) => (prev + 1) % count);

  return (
    <section aria-label="Interactive highlights" className="bg-[#f8f6f2] pt-6 pb-4 sm:pt-8">
      <div className="jsc-container">
        <div className="relative flex min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] flex-col justify-end overflow-hidden rounded-2xl bg-[#141312] shadow-[0_12px_32px_rgba(24,23,22,0.12)]">
          <Image
            key={active.id}
            src={active.imageUrl}
            alt={active.title}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-[50%_35%] transition-opacity duration-500"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100f]/92 via-[#12100f]/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#12100f]/75 via-[#12100f]/25 to-transparent md:block"
          />

          <div className="relative flex flex-col justify-end p-6 sm:p-10 lg:p-12">
            <h1 className="max-w-[660px] text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[46px]">
              {active.title}
            </h1>
            {active.subtitle && (
              <p className="mt-3 max-w-[560px] text-[15px] leading-[1.6] text-white/90 sm:text-[16.5px]">
                {active.subtitle}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {active.ctaLabel && active.ctaHref && (
                  <Link
                    href={active.ctaHref}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#7d1422] px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#5f0f19]"
                  >
                    {active.ctaLabel}
                  </Link>
                )}
                <Link
                  href="/interactive/challenges"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/45 bg-black/35 px-5 text-[14px] font-semibold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/60"
                >
                  All Challenges
                </Link>
              </div>

              {count > 1 && (
                <div className="flex items-center gap-3">
                  <div
                    className="flex items-center gap-1.5"
                    role="tablist"
                    aria-label="Choose slide"
                  >
                    {slides.map((slide, i) => {
                      const isSelected = i === index;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          aria-label={`Slide ${i + 1}: ${slide.title}`}
                          onClick={() => setIndex(i)}
                          className={`h-2 cursor-pointer rounded-full transition-all ${
                            isSelected
                              ? "w-7 bg-white"
                              : "w-2 bg-white/45 hover:bg-white/75"
                          }`}
                        />
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous slide"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-black/40 text-white transition-colors hover:border-white hover:bg-black/75"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="h-4 w-4 fill-none stroke-current stroke-2"
                      >
                        <path d="M10 3L5 8l5 5" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next slide"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-black/40 text-white transition-colors hover:border-white hover:bg-black/75"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="h-4 w-4 fill-none stroke-current stroke-2"
                      >
                        <path d="M6 3l5 5-5 5" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
