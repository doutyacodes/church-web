"use client";

import React, { useEffect, useRef, useState } from "react";
import { INTERACTIVE_TIMELINE } from "@/lib/jacobite-organization";

function isPortrait(src: string) {
  return (
    src.includes("peter-iv") ||
    src.includes("baselios-joseph") ||
    src.includes("saint-thomas")
  );
}

/* =========================================================================
   ROYAL BALANCED VERTICAL TREE TIMELINE
   - Deep liturgical burgundy & antique gold palette
   - Zero dead side space: alternates Photo ↔ Open Text across the spine
   - Traveling luminous gold beacon riding down the spine with scroll
   - Compact sizing so each milestone reads cleanly on laptop & mobile screens
   - Box-free editorial typography with expandable full details
   ========================================================================= */
function RoyalVerticalTreeTimeline() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [spineProgress, setSpineProgress] = useState(0);
  const [reachedIds, setReachedIds] = useState<Set<string>>(
    () => new Set([INTERACTIVE_TIMELINE[0].id])
  );
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let raf = 0;
    const updateSpine = () => {
      const rect = el.getBoundingClientRect();
      const focalY = window.innerHeight * 0.52;
      const total = Math.max(rect.height, 1);
      const passed = focalY - rect.top;
      const pct = Math.max(0, Math.min(1, passed / total));
      setSpineProgress(pct);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateSpine);
    };

    updateSpine();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const nodes = el.querySelectorAll<HTMLElement>("[data-tree-id]");
    const observer = new IntersectionObserver(
      (entries) => {
        setReachedIds((prev) => {
          const next = new Set(prev);
          entries.forEach((entry) => {
            const id = entry.target.getAttribute("data-tree-id");
            if (id && entry.isIntersecting) next.add(id);
          });
          return next;
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -12% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
    };
  }, []);

  const toggleExpanded = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="timeline-option-1"
      className="scroll-mt-24 relative bg-gradient-to-b from-[#2f080f] via-[#20060b] to-[#140a0c] text-white py-14 sm:py-20 overflow-clip"
    >
      {/* Subtle radial liturgical ambient light behind spine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(196,154,78,0.12),transparent_48%)]"
      />

      <div className="relative z-10 jsc-container space-y-10 sm:space-y-14">
        <div className="max-w-[680px] mx-auto text-left lg:text-center space-y-2.5">
          <h2 className="text-[28px] sm:text-[38px] lg:text-[42px] font-bold tracking-[-0.02em] text-white leading-tight">
            Our Apostolic &amp; Canonical Timeline
          </h2>
          <p className="text-[15px] sm:text-[16px] text-white/75 leading-relaxed">
            Follow nearly two millennia of unbroken communion from St. Thomas in 52 AD to the present day.
          </p>
        </div>

        {/* Central Traveling Spine + Balanced Alternating Image/Text Rows */}
        <div ref={trackRef} className="relative pt-2 pb-6">
          {/* Base dim vertical spine track */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[17px] lg:left-1/2 lg:-translate-x-1/2 w-[2px] bg-white/15 rounded-full"
          />

          {/* Glowing gold/crimson filled progress beam */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[17px] lg:left-1/2 lg:-translate-x-1/2 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#a81e30] via-[#d4af64] to-[#f7e3ab] shadow-[0_0_14px_rgba(230,200,138,0.55)]"
            style={{ transform: `scaleY(${spineProgress})` }}
          />

          {/* Traveling luminous beacon riding the exact scroll head */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[18px] lg:left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 transition-[top] duration-75"
            style={{ top: `${spineProgress * 100}%` }}
          >
            <span className="relative flex h-6 w-6 items-center justify-center">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#e6c88a]/40 blur-[4px]" />
              <span className="relative inline-flex h-3.5 w-3.5 rotate-45 rounded-[2px] bg-[#fff3cf] border border-[#c9a86a] shadow-[0_0_18px_rgba(247,227,171,0.95)]" />
            </span>
          </div>

          <ol className="list-none m-0 p-0 space-y-12 lg:space-y-16">
            {INTERACTIVE_TIMELINE.map((item, idx) => {
              const imageOnLeft = idx % 2 === 0;
              const isReached = reachedIds.has(item.id);
              const isExpanded = expandedId === item.id;
              const portrait = isPortrait(item.image);
              const hasMore =
                item.paragraphs.length > 1 ||
                Boolean(item.highlights?.length) ||
                Boolean(item.quote);

              return (
                <li
                  key={item.id}
                  data-tree-id={item.id}
                  className="jsc-tree-reveal relative pl-12 lg:pl-0 grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-16 items-center"
                >
                  {/* Milestone Medallion Node mathematically centered on spine */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[9px] lg:left-[calc(50%-9px)] top-4 lg:top-[calc(50%-9px)] w-[18px] h-[18px] rounded-full border-2 z-10 transition-colors duration-300 ${
                      isReached
                        ? "bg-[#7d1422] border-[#f4dc9e] shadow-[0_0_14px_rgba(230,200,138,0.65)]"
                        : "bg-[#22060b] border-white/35"
                    }`}
                  />

                  {/* Subtle gold branch connectors pointing to BOTH sides on desktop */}
                  <span
                    aria-hidden="true"
                    className={`hidden lg:block absolute top-1/2 -translate-y-1/2 right-1/2 mr-[9px] h-[1px] w-7 transition-colors duration-300 ${
                      isReached ? "bg-[#e6c88a]/55" : "bg-white/15"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`hidden lg:block absolute top-1/2 -translate-y-1/2 left-1/2 ml-[9px] h-[1px] w-7 transition-colors duration-300 ${
                      isReached ? "bg-[#e6c88a]/55" : "bg-white/15"
                    }`}
                  />

                  {/* IMAGE HALF (Alternates Left/Right; always fills its side gracefully) */}
                  <div
                    className={`${
                      imageOnLeft
                        ? "lg:col-start-1 lg:row-start-1"
                        : "lg:col-start-2 lg:row-start-1"
                    }`}
                  >
                    <div
                      className={`rounded-xl overflow-clip w-full aspect-[16/10] max-h-[250px] sm:max-h-[280px] lg:max-h-[300px] flex items-center justify-center shadow-[0_14px_40px_rgba(0,0,0,0.45)] ${
                        portrait
                          ? "bg-[#f4f0e8] p-4 sm:p-5"
                          : "bg-[#120507]"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className={`block w-full h-full ${
                          portrait
                            ? "object-contain"
                            : "object-cover object-center"
                        }`}
                      />
                    </div>
                  </div>

                  {/* OPEN EDITORIAL TEXT HALF (Zero Boxes — Sits Cleanly on Royal Burgundy) */}
                  <div
                    className={`space-y-2.5 sm:space-y-3 min-w-0 ${
                      imageOnLeft
                        ? "lg:col-start-2 lg:row-start-1 lg:text-left"
                        : "lg:col-start-1 lg:row-start-1 lg:text-right"
                    }`}
                  >
                    <div
                      className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 ${
                        imageOnLeft ? "lg:justify-start" : "lg:justify-end"
                      }`}
                    >
                      <span className="text-[28px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.03em] leading-none text-[#f4dc9e]">
                        {item.year}
                      </span>
                      <span className="text-[13px] font-medium text-white/60">
                        {item.shortLabel}
                      </span>
                    </div>

                    <h3 className="text-[20px] sm:text-[24px] font-bold text-white leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-[14.5px] sm:text-[15px] leading-[1.66] text-white/82 text-pretty">
                      {item.paragraphs[0]}
                    </p>

                    {hasMore && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => toggleExpanded(item.id)}
                          aria-expanded={isExpanded}
                          className={`inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#f4dc9e] hover:text-white underline-offset-4 hover:underline transition-colors cursor-pointer ${
                            imageOnLeft ? "" : "lg:flex-row-reverse"
                          }`}
                        >
                          <span>
                            {isExpanded ? "Hide details" : "Read full details"}
                          </span>
                          <span aria-hidden="true" className="text-[12px]">
                            {isExpanded ? "−" : "+"}
                          </span>
                        </button>

                        {isExpanded && (
                          <div
                            className={`jsc-era-fade mt-3.5 pt-3.5 border-t border-white/15 space-y-3 text-[14px] leading-[1.66] text-white/80 text-left ${
                              imageOnLeft ? "" : "lg:text-right"
                            }`}
                          >
                            {item.paragraphs.slice(1).map((p) => (
                              <p key={p.slice(0, 24)}>{p}</p>
                            ))}

                            {item.highlights && item.highlights.length > 0 && (
                              <dl className="space-y-2.5 pt-1">
                                {item.highlights.map((h) => (
                                  <div key={h.title} className="space-y-0.5">
                                    <dt className="text-[13.5px] font-bold text-[#f4dc9e]">
                                      {h.title}
                                    </dt>
                                    <dd className="text-[13.5px] text-white/78 leading-relaxed">
                                      {h.detail}
                                    </dd>
                                  </div>
                                ))}
                              </dl>
                            )}

                            {item.quote && (
                              <blockquote className="pt-2 italic text-[13.5px] text-white/90 leading-relaxed">
                                {item.quote.text}
                                <footer className="mt-1 not-italic text-[12.5px] text-white/60">
                                  {item.quote.citation}
                                </footer>
                              </blockquote>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   MAIN TIMELINE EXPORT (Options 2, 3 & 4 Hidden; Royal Vertical Tree Active)
   ========================================================================= */
export function TimelineShowcase() {
  return (
    <div id="heritage-timeline" className="scroll-mt-24">
      <RoyalVerticalTreeTimeline />
    </div>
  );
}
